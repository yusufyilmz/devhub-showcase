import { timingSafeEqual } from "node:crypto";

import { sql } from "drizzle-orm";
import { z } from "zod";

import { stableNotificationId } from "@mystudio/services/notifications";
import {
  createPushSender,
  deliverQueuedNotifications,
  validatePushSubscription,
} from "@mystudio/services/notifications/server";

import { database } from "../../db/client";
import {
  cleanNotifications,
  deviceEnabled,
  disableDevice,
  enqueueReminder,
  fitnessDeliveryQueue,
  notificationAccountIds,
  saveDevice,
} from "../../repositories/fitness-notifications/index";
import { WorkspaceRepository } from "../../repositories/workspace/index";
import { dueFitnessReminders } from "./reminders";

export type FitnessNotificationServiceDependencies = {
  /** Fixed by the application, never inferred from the request or the subscription. */
  application?: { id: string; url: string };
  configuration: () => {
    publicKey?: string;
    privateKey?: string;
    subject?: string;
    cronSecret?: string;
  };
  identify: (request: Request) => Promise<string | null>;
  sameOrigin: (request: Request) => boolean;
};

const headers = { "Cache-Control": "private, no-store" };
const device = z.strictObject({ endpoint: z.url().max(2048) });
const deviceStatus = device.extend({ action: z.literal("status") });
class AccessDenied extends Error {}

class FitnessNotificationService {
  constructor(private readonly dependencies: FitnessNotificationServiceDependencies) {}

  get appId() {
    return this.dependencies.application?.id ?? "fitness-os";
  }

  pushConfiguration() {
    const { publicKey, privateKey, subject } = this.dependencies.configuration();
    return publicKey && privateKey && subject ? { privateKey, publicKey, subject } : null;
  }

  async accountId(request: Request) {
    const id = await this.dependencies.identify(request);
    if (!id) throw new AccessDenied();
    return id;
  }

  async notificationRequest(request: Request) {
    if (request.method !== "GET" && !this.dependencies.sameOrigin(request))
      return new Response(null, { headers, status: 403 });
    try {
      const user = await this.accountId(request);
      const config = this.pushConfiguration();
      if (request.method === "GET") {
        if (this.dependencies.application)
          return Response.json(
            { configured: Boolean(config), publicKey: config?.publicKey ?? null },
            { headers },
          );
        const rows = await database().execute(
          sql`select revision from public.task_workspaces where user_id=${user}::uuid`,
        );
        return Response.json(
          {
            configured: Boolean(config),
            publicKey: config?.publicKey ?? null,
            revision: Number(rows[0]?.revision ?? -1),
          },
          { headers },
        );
      }
      const text = await request.text();
      if (text.length > 8192) return new Response(null, { headers, status: 413 });
      const value: unknown = JSON.parse(text);
      if (request.method === "DELETE") {
        const { endpoint } = device.parse(value);
        if (!(await disableDevice(this.appId, user, endpoint))) throw new AccessDenied();
      } else {
        const status = deviceStatus.safeParse(value);
        if (status.success) {
          const enabled = await deviceEnabled(this.appId, user, status.data.endpoint);
          return Response.json({ enabled }, { headers });
        }
        if (!config)
          return Response.json(
            { error: "Background reminders are not configured yet." },
            { headers, status: 503 },
          );
        const input = z.object({ subscription: z.unknown() }).strict().parse(value);
        await saveDevice(this.appId, user, validatePushSubscription(input.subscription));
      }
      return Response.json({ ok: true }, { headers });
    } catch (error) {
      return this.notificationFailure(error);
    }
  }

  notificationFailure(error: unknown) {
    const status =
      error instanceof AccessDenied
        ? 403
        : error instanceof z.ZodError || error instanceof SyntaxError
          ? 400
          : 503;
    return Response.json(
      {
        error:
          status === 403
            ? "Sign in with a confirmed account."
            : "Could not save this device's notification settings.",
      },
      { headers, status },
    );
  }

  async testNotification(request: Request) {
    if (!this.dependencies.sameOrigin(request)) return new Response(null, { headers, status: 403 });
    try {
      const user = await this.accountId(request);
      const config = this.pushConfiguration();
      if (!config) throw new Error("setup");
      const text = await request.text();
      if (text.length > 8192) return new Response(null, { headers, status: 413 });
      const input = device.parse(JSON.parse(text));
      if (!(await deviceEnabled(this.appId, user, input.endpoint))) throw new AccessDenied();
      // One logical test/device/minute; only this owner's registered device is targeted.
      const key = await stableNotificationId(
        `test:${user}:${input.endpoint}:${Math.floor(Date.now() / 60000)}`,
      );
      await enqueueReminder(
        this.appId,
        user,
        key,
        {
          body: "Notifications are working on this device.",
          id: key,
          title: "My Fitness Studio",
          url: this.dependencies.application?.url ?? "/?view=More",
        },
        input.endpoint,
      );
      const result = await deliverQueuedNotifications(
        fitnessDeliveryQueue(this.appId, user, key),
        createPushSender(config),
        10,
      );
      return Response.json(
        result.sent > 0
          ? result
          : {
              error:
                "No test was delivered. Wait a minute before retrying, and check this device's subscription.",
            },
        { headers, status: result.sent > 0 ? 200 : 503 },
      );
    } catch (error) {
      return Response.json(
        { error: "Could not send the test notification." },
        { headers, status: error instanceof AccessDenied ? 403 : 503 },
      );
    }
  }

  authorizedWorker(request: Request) {
    const secret = this.dependencies.configuration().cronSecret;
    if (!secret || secret.length < 32) return false;
    const expected = Buffer.from(`Bearer ${secret}`);
    const received = Buffer.from(request.headers.get("authorization") ?? "");
    return expected.length === received.length && timingSafeEqual(expected, received);
  }

  async dispatchReminders(request: Request) {
    if (!this.authorizedWorker(request)) return new Response(null, { headers, status: 403 });
    try {
      const config = this.pushConfiguration();
      if (!config) throw new Error("setup");
      const accounts = await notificationAccountIds(this.appId);
      const repository = new WorkspaceRepository(database());
      const sender = createPushSender(config);
      const totals = { expired: 0, failed: 0, processed: 0, retry: 0, sent: 0 };
      let failedAccounts = 0;
      for (let offset = 0; offset < accounts.length; offset += 4) {
        const results = await Promise.allSettled(
          accounts
            .slice(offset, offset + 4)
            .map((user) => this.dispatchAccount(user, repository, sender)),
        );
        for (const result of results) {
          if (result.status === "rejected") {
            failedAccounts++;
            continue;
          }
          for (const key of Object.keys(totals) as (keyof typeof totals)[])
            totals[key] += result.value[key];
        }
      }
      return Response.json(
        { ...totals, failedAccounts },
        { headers, status: failedAccounts ? 503 : 200 },
      );
    } catch {
      return Response.json(
        { error: "Reminder delivery is unavailable." },
        { headers, status: 503 },
      );
    }
  }

  async dispatchAccount(
    user: string,
    repository: WorkspaceRepository,
    sender: ReturnType<typeof createPushSender>,
  ) {
    const snapshot = await repository.find(user);
    if (snapshot) {
      for (const reminder of dueFitnessReminders(snapshot.state)) {
        const key = await stableNotificationId(`${this.appId}:${reminder.key}`);
        await enqueueReminder(
          this.appId,
          user,
          key,
          {
            body: "You have a task due. Open the app to see it.",
            id: key,
            title: "My Fitness Studio reminder",
            url: this.dependencies.application?.url ?? reminder.url,
          },
          undefined,
          snapshot.revision,
        );
      }
    }
    await cleanNotifications(this.appId, user);
    return deliverQueuedNotifications(fitnessDeliveryQueue(this.appId, user), sender, 10);
  }
}

/** Subscriptions, test delivery and reminder dispatch */
export function createFitnessNotificationHandlers(
  dependencies: FitnessNotificationServiceDependencies,
) {
  const service = new FitnessNotificationService(dependencies);
  return {
    dispatchReminders: service.dispatchReminders.bind(service),
    notificationRequest: service.notificationRequest.bind(service),
    pushConfiguration: service.pushConfiguration.bind(service),
    testNotification: service.testNotification.bind(service),
  };
}

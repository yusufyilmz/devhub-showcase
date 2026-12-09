"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useActionState, useEffect, useRef, useState } from "react";

import type { SupabaseBrowserConfig } from "@shared/mezatonline-lib/db/browser";
import type { Auction, OfferKind } from "@shared/mezatonline-lib/services/auction";
import { Input as SharedInput } from "@shared/ui/input";
import { formatMoney, formatTime } from "@shared/utils/format";
import { cn } from "cn";
import { CircleAlert, CircleCheck, Clock3, Gavel, LogIn, ShoppingBag } from "lucide-react";

import type { Messages } from "@mezatonline/i18n";
import type { Locale } from "@mezatonline/i18n/locale";

import { Badge } from "../../components/badge";
import { Button } from "../../components/button";
import { Card } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../../components/dialog";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { auctionStatusTone, StatusIndicator } from "../../components/status-indicator";
import type { PlaceOfferAction } from "../types/form-actions";
import { useAuctionRefresh } from "./use-auction-refresh";

type Confirmation = { kind: OfferKind; amount: number; request: string };

const actionButtonClassName = "min-h-[46px] w-full gap-2.5 px-3.5 py-2.5 text-[0.89rem] font-[660]";
const outlineActionButtonClassName = cn(
  actionButtonClassName,
  "border-input bg-transparent shadow-none hover:bg-secondary hover:text-foreground dark:bg-transparent dark:hover:bg-secondary",
);
const ruleNoteClassName = "mt-3 text-[0.79rem] text-muted-foreground";
const offerFeedbackClassName = {
  error: "mt-1 text-[0.85rem] text-destructive",
  idle: undefined,
  success: "mt-3 text-[0.9rem] text-success-foreground",
};

function savedOffer(key: string): Confirmation | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(key) ?? "null") as Confirmation | null;
    if (
      !value ||
      (value.kind !== "bid" && value.kind !== "buy_now") ||
      !Number.isSafeInteger(value.amount) ||
      value.amount < 1 ||
      value.amount > 999999999999 ||
      typeof value.request !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(value.request)
    )
      return null;
    return value;
  } catch {
    return null;
  }
}

function storeOffer(key: string, value: Confirmation | null) {
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value));
    else sessionStorage.removeItem(key);
  } catch {
    // The current dialog can still retry when browser storage is unavailable.
  }
}

function offerSubmitter(event: FormEvent<HTMLFormElement>): HTMLElement | null {
  const active = document.activeElement;
  const submitter = (event.nativeEvent as SubmitEvent).submitter;
  if (active instanceof HTMLElement && event.currentTarget.contains(active)) return active;
  return submitter instanceof HTMLElement ? submitter : null;
}

function parseBidKurus(
  input: string,
  minimumKurus: number,
  locale: Locale,
  copy: Messages["auction"],
): { amount: number } | { error: string } {
  if (!/^\d{1,10}(?:[.,]\d{1,2})?$/.test(input)) {
    return { error: copy.enterAmountInvalid };
  }
  const [lira, fraction = ""] = input.replace(",", ".").split(".");
  const amount = Number(lira) * 100 + Number(fraction.padEnd(2, "0"));
  if (amount < minimumKurus || amount > 999999999999) {
    return {
      error: copy.minimumBidError.replace("{amount}", formatMoney(minimumKurus, locale)),
    };
  }
  return { amount };
}

function remainingTime(deadline: string, now: number, timeMessages: Messages["time"]) {
  const seconds = Math.max(0, Math.ceil((Date.parse(deadline) - now) / 1000));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds / 3600) % 24;
  const minutes = Math.floor(seconds / 60) % 60;
  if (days)
    return timeMessages.daysHours.replace("{days}", String(days)).replace("{hours}", String(hours));
  if (hours)
    return timeMessages.hoursMinutes
      .replace("{hours}", String(hours))
      .replace("{minutes}", String(minutes));
  return timeMessages.minutesSeconds
    .replace("{minutes}", String(minutes))
    .replace("{seconds}", String(seconds % 60));
}

function AuctionStatusBadge({
  copy,
  state,
}: {
  copy: Messages["auction"];
  state: Auction["state"] | "closing";
}) {
  const labels = {
    closing: copy.closing,
    open: copy.openForBids,
    scheduled: copy.scheduled,
    sold: copy.sold,
    unsold: copy.unsold,
  };
  return (
    <Badge
      className={cn(
        "gap-[7px] px-[11px] py-1.5 text-[length:inherit] font-[650]",
        state === "sold"
          ? "bg-success text-success-foreground"
          : state === "unsold"
            ? "bg-destructive/15 text-destructive"
            : state === "open"
              ? "bg-secondary text-secondary-foreground"
              : "bg-warning text-warning-foreground",
      )}
      data-state={state}
    >
      <StatusIndicator size="sm" tone={auctionStatusTone(state)} />
      {labels[state]}
    </Badge>
  );
}

function ConfirmOffer({
  confirmation,
  auctionId,
  storageKey,
  locale,
  messages,
  onClose,
  placeOffer,
  returnFocus,
}: {
  confirmation: Confirmation;
  auctionId: string;
  storageKey: string;
  locale: Locale;
  messages: Messages;
  onClose: () => void;
  placeOffer: PlaceOfferAction;
  returnFocus: () => void;
}) {
  const [state, submit, pending] = useActionState(placeOffer, {
    message: "",
    status: "idle",
  });
  const isBid = confirmation.kind === "bid";
  const auction = messages.auction;
  const common = messages.common;

  useEffect(() => {
    if (state.status !== "idle" && !state.retryable) storeOffer(storageKey, null);
  }, [state, storageKey]);

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      open
    >
      <DialogContent
        className="block max-h-[calc(100%-2rem)] w-[min(420px,calc(100%-2rem))] max-w-none overflow-y-auto rounded-2xl bg-surface p-[26px] text-foreground shadow-xl sm:max-w-none"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus();
        }}
        onEscapeKeyDown={(event) => {
          if (pending) event.preventDefault();
        }}
        onPointerDownOutside={(event) => event.preventDefault()}
        showCloseButton={false}
      >
        <DialogTitle className="font-display text-[1.65rem] leading-tight font-normal tracking-[-0.028em]">
          {isBid ? auction.bidConfirmTitle : auction.buyNowConfirmTitle}
        </DialogTitle>
        <p className="mt-3 rounded-xl border bg-secondary/55 p-3 font-display text-[2.2rem] leading-tight wrap-anywhere text-foreground tabular-nums">
          {formatMoney(confirmation.amount, locale)}
        </p>
        <DialogDescription className="mt-2">{auction.confirmDialogNote}</DialogDescription>
        <div className={offerFeedbackClassName[state.status]} role="status">
          {state.message}
        </div>
        <form
          action={submit}
          className="mt-[19px] flex gap-2 [&>*]:min-w-0 [&>button]:flex-1"
          onSubmit={() => storeOffer(storageKey, confirmation)}
        >
          <SharedInput name="target" type="hidden" unstyled value={auctionId} />
          <SharedInput name="kind" type="hidden" unstyled value={confirmation.kind} />
          <SharedInput name="amount" type="hidden" unstyled value={confirmation.amount} />
          <SharedInput name="request" type="hidden" unstyled value={confirmation.request} />
          <SharedInput name="locale" type="hidden" unstyled value={locale} />
          <DialogClose asChild>
            <Button
              className={outlineActionButtonClassName}
              disabled={pending}
              type="button"
              variant="outline"
            >
              {state.status === "idle" ? common.cancel : common.close}
            </Button>
          </DialogClose>
          {(state.status === "idle" || state.retryable) && (
            <Button
              aria-busy={pending}
              className={actionButtonClassName}
              disabled={pending}
              type="submit"
            >
              {pending ? common.processing : state.retryable ? common.tryAgain : common.confirm}
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AuctionPanelSchedule({
  auction,
  closed,
  copy,
  locale,
  messages,
  now,
}: {
  auction: Auction;
  closed: boolean;
  copy: Messages["auction"];
  locale: Locale;
  messages: Messages;
  now: number;
}) {
  if (closed) return null;
  const deadline = auction.state === "scheduled" ? auction.startsAt : auction.endsAt;
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border bg-card/80 px-3.5 py-3 text-sm">
      <div className="grid gap-0.5">
        <span className="flex items-center gap-1.5 text-[0.74rem] text-muted-foreground">
          <DecorativeIcon icon={Clock3} />
          {auction.state === "scheduled" ? copy.starts : copy.ends}
        </span>
        <time dateTime={deadline}>{formatTime(deadline, locale)}</time>
      </div>
      <strong
        className="rounded-md bg-secondary px-2 py-1 text-right text-brand-accent tabular-nums"
        data-slot="auction-countdown"
      >
        {remainingTime(deadline, now, messages.time)}
      </strong>
    </div>
  );
}

function AuctionPanelOfferSection({
  auction,
  buyerId,
  canOffer,
  copy,
  formError,
  locale,
  offer,
  onBuyNow,
  onConfirmBid,
  onOfferChange,
  slug,
  unresolved,
  onRetryUnresolved,
}: {
  auction: Auction;
  buyerId?: string;
  canOffer: boolean;
  copy: Messages["auction"];
  formError: string;
  locale: Locale;
  offer: string;
  onBuyNow: (amount: number, origin: HTMLElement | null) => void;
  onConfirmBid: (event: FormEvent<HTMLFormElement>) => void;
  onOfferChange: (value: string) => void;
  slug: string;
  unresolved: Confirmation | null;
  onRetryUnresolved: (origin: HTMLElement | null) => void;
}) {
  if (!canOffer && !unresolved) return null;

  return (
    <>
      {unresolved && (
        <div className="mt-[23px]">
          <p className={ruleNoteClassName}>{copy.lastActionUnverified}</p>
          <Button
            className={outlineActionButtonClassName}
            onClick={(event) => onRetryUnresolved(event.currentTarget)}
            type="button"
            variant="outline"
          >
            {copy.retryLastAction}
          </Button>
        </div>
      )}
      {canOffer &&
        !unresolved &&
        (buyerId ? (
          <>
            <form className="mt-[21px] grid gap-[9px]" onSubmit={onConfirmBid}>
              <Label
                className="flex-wrap justify-between gap-x-2.5 gap-y-1 text-[0.84rem] font-[650]"
                htmlFor="bid"
              >
                {copy.yourBid}{" "}
                <span className="font-normal text-muted-foreground">
                  {copy.minBid.replace("{amount}", formatMoney(auction.minimumKurus, locale))}
                </span>
              </Label>
              <div className="flex items-center gap-2 rounded-lg border border-input bg-background transition-colors duration-theme ease-theme focus-within:border-ring focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ring">
                <Input
                  aria-describedby={formError ? "bid-error" : undefined}
                  aria-invalid={Boolean(formError)}
                  className="h-auto rounded-none border-0 px-[13px] py-[11px] shadow-none focus-visible:ring-0 dark:bg-transparent"
                  id="bid"
                  inputMode="decimal"
                  onChange={(event) => onOfferChange(event.target.value)}
                  placeholder={String(auction.minimumKurus / 100)}
                  value={offer}
                />
                <span className="pe-[13px] text-[0.78rem] text-muted-foreground">TL</span>
              </div>
              {formError && (
                <p
                  className={cn(offerFeedbackClassName.error, "flex items-center gap-2")}
                  id="bid-error"
                  role="alert"
                >
                  <DecorativeIcon icon={CircleAlert} />
                  {formError}
                </p>
              )}
              <Button className={actionButtonClassName} type="submit">
                <DecorativeIcon icon={Gavel} />
                {copy.placeBid}
              </Button>
            </form>
            {auction.buyNowKurus !== null && (
              <Button
                className={cn(outlineActionButtonClassName, "mt-[9px] justify-between")}
                onClick={(event) => onBuyNow(auction.buyNowKurus as number, event.currentTarget)}
                type="button"
                variant="outline"
              >
                <span className="flex items-center gap-2">
                  <DecorativeIcon icon={ShoppingBag} />
                  {copy.buyNow}
                </span>
                <span>{formatMoney(auction.buyNowKurus, locale)}</span>
              </Button>
            )}
          </>
        ) : (
          <div className="mt-[23px]">
            <Button asChild className={actionButtonClassName}>
              <Link href={{ pathname: `/${locale}/sign-in`, query: { lot: slug } }}>
                <DecorativeIcon className="rtl:-scale-x-100" icon={LogIn} />
                {copy.guestSignInToBid}
              </Link>
            </Button>
            {auction.buyNowKurus && (
              <p className={ruleNoteClassName}>
                {copy.buyNowGuestNote.replace("{amount}", formatMoney(auction.buyNowKurus, locale))}
              </p>
            )}
          </div>
        ))}
      {canOffer && auction.buyNowKurus && (
        <p className={ruleNoteClassName}>{copy.buyNowAfterBidRule}</p>
      )}
    </>
  );
}

export function AuctionPanel({
  auction,
  buyerId,
  locale,
  messages,
  placeOffer,
  realtimeConfig,
  slug,
}: {
  auction: Auction;
  buyerId?: string;
  locale: Locale;
  messages: Messages;
  placeOffer: PlaceOfferAction;
  realtimeConfig?: SupabaseBrowserConfig | null;
  slug: string;
}) {
  const router = useRouter();
  const clock = useRef(0);
  const offerOrigin = useRef<HTMLElement | null>(null);
  const auctionCard = useRef<HTMLDivElement>(null);
  const [clockTick, setClockTick] = useState({
    elapsed: 0,
    serverTime: auction.serverTime,
  });
  const [offer, setOffer] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [unresolved, setUnresolved] = useState<Confirmation | null>(null);
  const [formError, setFormError] = useState("");
  const closed = auction.state === "sold" || auction.state === "unsold";
  const storageKey = buyerId ? `mezatonline:offer:${buyerId}:${auction.id}` : "";
  const copy = messages.auction;
  useAuctionRefresh(slug, realtimeConfig, closed);

  useEffect(() => {
    if (storageKey) setUnresolved(savedOffer(storageKey));
  }, [storageKey]);

  useEffect(() => {
    if (closed) return;
    clock.current = performance.now();
    const ticker = window.setInterval(
      () =>
        setClockTick({
          elapsed: performance.now() - clock.current,
          serverTime: auction.serverTime,
        }),
      1000,
    );
    return () => window.clearInterval(ticker);
  }, [auction.serverTime, closed]);

  const elapsed = clockTick.serverTime === auction.serverTime ? clockTick.elapsed : 0;
  const now = Date.parse(auction.serverTime) + elapsed;
  const canOffer = auction.state === "open" && now < Date.parse(auction.endsAt);
  const displayedState = auction.state === "open" && !canOffer ? "closing" : auction.state;

  function openConfirmation(value: Confirmation, origin: HTMLElement | null) {
    offerOrigin.current = origin;
    setConfirmation(value);
  }

  function confirmBid(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = offer || (auction.minimumKurus / 100).toFixed(2);
    const parsed = parseBidKurus(input, auction.minimumKurus, locale, copy);
    if ("error" in parsed) {
      setFormError(parsed.error);
      return;
    }
    setFormError("");
    openConfirmation(
      { amount: parsed.amount, kind: "bid", request: crypto.randomUUID() },
      offerSubmitter(event),
    );
  }

  const price = auction.saleKurus ?? auction.topKurus ?? auction.openingKurus;
  const priceLabel = auction.saleKurus
    ? copy.salePrice
    : auction.topKurus
      ? copy.highBid
      : copy.openingPrice;
  const bidLabel =
    auction.bidCount === 1
      ? copy.bidCountOne
      : copy.bidCount.replace("{count}", String(auction.bidCount));

  return (
    <Card
      aria-label={copy.ariaPanel}
      className="block min-w-0 bg-linear-to-br from-secondary/60 via-card to-card p-[clamp(20px,3vw,32px)] shadow-md"
      ref={auctionCard}
      role="region"
      tabIndex={-1}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 text-[0.8rem] text-muted-foreground">
        <AuctionStatusBadge copy={copy} state={displayedState} />
        <span>{bidLabel}</span>
      </div>
      <p className="mt-6 text-sm font-medium text-muted-foreground">{priceLabel}</p>
      <strong className="block font-display text-[clamp(2.55rem,4.3vw,3.85rem)] leading-[1.1] font-normal tracking-[-0.045em] wrap-anywhere tabular-nums">
        {formatMoney(price, locale)}
      </strong>
      <AuctionPanelSchedule
        auction={auction}
        closed={closed}
        copy={copy}
        locale={locale}
        messages={messages}
        now={now}
      />
      {auction.order && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-success p-3 font-[650] text-success-foreground">
          <p className="flex items-center gap-2">
            <DecorativeIcon icon={CircleCheck} />
            {copy.orderReady.replace("{amount}", formatMoney(auction.order.amountKurus, locale))}
          </p>
          <Link
            className="inline-flex min-h-11 items-center rounded-sm px-2 underline underline-offset-4 focus-visible:outline-2"
            href={`/${locale}/account/orders/${slug}`}
          >
            {messages.orderCheckout.open}
          </Link>
        </div>
      )}
      {auction.state === "unsold" && <p className={ruleNoteClassName}>{copy.closedUnsold}</p>}
      <AuctionPanelOfferSection
        auction={auction}
        buyerId={buyerId}
        canOffer={canOffer}
        copy={copy}
        formError={formError}
        locale={locale}
        offer={offer}
        onBuyNow={(amount, origin) =>
          openConfirmation({ amount, kind: "buy_now", request: crypto.randomUUID() }, origin)
        }
        onConfirmBid={confirmBid}
        onOfferChange={(value) => {
          setOffer(value);
          setFormError("");
        }}
        onRetryUnresolved={(origin) => {
          if (unresolved) openConfirmation(unresolved, origin);
        }}
        slug={slug}
        unresolved={unresolved}
      />
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {copy.rulesNotice}{" "}
        <Link
          className="rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
          href={`/${locale}/listing-policy`}
        >
          {messages.listingPolicy.title}
        </Link>
      </p>
      {confirmation && (
        <ConfirmOffer
          auctionId={auction.id}
          confirmation={confirmation}
          key={confirmation.request}
          locale={locale}
          messages={messages}
          onClose={() => {
            setConfirmation(null);
            setUnresolved(savedOffer(storageKey));
            router.refresh();
          }}
          placeOffer={placeOffer}
          returnFocus={() =>
            (offerOrigin.current?.isConnected ? offerOrigin.current : auctionCard.current)?.focus()
          }
          storageKey={storageKey}
        />
      )}
    </Card>
  );
}

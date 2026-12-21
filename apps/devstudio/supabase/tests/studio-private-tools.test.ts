import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

const owner = "10000000-0000-4000-8000-000000000001";
const other = "10000000-0000-4000-8000-000000000002";
const migrations = [
  "20261101120000_fitness_task_workspaces",
  "20261105120000_reusable_notifications",
  "20261117090000_studio_calendar_tasks",
];
describe("Studio private tools on Supabase", () => {
  it("limits the default table grants, isolates owners and keeps delivery records server-only", async () => {
    const db = new PGlite();
    try {
      await db.exec(`
 create role anon;
 create role authenticated;
 create role service_role;
 alter default privileges in schema public grant all on tables to authenticated,anon;
 create schema auth;
 create table auth.users(id uuid primary key);
 insert into auth.users values ('${owner}'),('${other}');
 create function auth.uid() returns uuid language sql stable as $$ select current_setting('fixture.uid')::uuid $$;
 create function auth.jwt() returns jsonb language sql stable as $$ select '{"is_anonymous":false}'::jsonb $$;
 grant usage on schema auth to authenticated;
 create publication supabase_realtime;
 `);
      for (const name of migrations)
        await db.exec(
          await readFile(new URL(`../migrations/${name}.sql`, import.meta.url), "utf8"),
        );
      const excess = await db.query(
        `select table_name,privilege_type from information_schema.role_table_grants where table_schema='public' and (grantee='anon' or (grantee='authenticated' and privilege_type not in ('SELECT','INSERT','UPDATE','DELETE')))`,
      );
      expect(excess.rows).toEqual([]);
      await db.exec(`
 set role authenticated;
 set fixture.uid='${owner}';
 insert into public.task_workspaces(user_id,name,timezone,rotation_start,water_target,protein_target) values ('${owner}','Fixture','UTC',current_date,2000,100);
 insert into public.studio_calendar_tasks(user_id,title,day) values ('${owner}','Fixture',current_date);
 update public.task_workspaces set revision=1;
 `);
      expect((await db.query("select message from public.notification_events")).rows).toEqual([
        { message: { revision: 1 } },
      ]);
      for (const name of ["notification_devices", "notification_deliveries"])
        await expect(db.query(`select * from public.${name}`)).rejects.toThrow(/permission denied/);
      await db.exec(`set fixture.uid='${other}'`);
      for (const name of ["notification_events", "task_workspaces", "studio_calendar_tasks"])
        expect((await db.query(`select * from public.${name}`)).rows).toHaveLength(0);
      await expect(
        db.exec(
          `insert into public.studio_calendar_tasks(user_id,title,day) values ('${owner}','Wrong owner',current_date)`,
        ),
      ).rejects.toThrow(/row-level security/);
    } finally {
      await db.close();
    }
  }, 30000);
});

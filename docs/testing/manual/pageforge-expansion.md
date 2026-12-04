# PageForge platform expansion decisions

The first integration decision is deferred. The linked DevHub Showcase Supabase project did not contain the PageForge site, release-event or conversion tables when checked on December 3, 2026. The project observability request did not return usable route measurements. Local fixture results cover behavior and cannot establish demand, production latency, provider costs or willingness to pay.

| Candidate | Evidence needed | Owner and dependencies | Independently testable scope |
| --- | --- | --- | --- |
| Collaboration | Owners repeatedly try to share editing work, with examples of the roles they need | Studio ownership and access control, invitations and audit events | Invite a second editor to one site, change their role, revoke it and verify that public releases remain unaffected |
| Localization | Pilot owners request a second locale and publish variants often enough to maintain them | Studio builder and public routing, translated content and metadata | Publish two authored locales for a site, then test hreflang, fallbacks and locale withdrawal |
| Scheduled releases | Pilot owners miss launches or repeatedly time releases manually | Studio release service, trusted scheduling and retry logging | Schedule one release, replay a job and verify only one activation at the requested time |
| Analytics | Owners use existing traffic signals to make specific site changes | Site publishing and observability, consent requirements and a scoped analytics provider | Show aggregate page views for one site without exposing other tenants or visitor identities |
| Forms | Hosts report losing inquiries through existing external contact links | Studio privacy and abuse controls, delivery provider, retention and deletion | Deliver and delete a fictional inquiry, and confirm owner-only viewing, rate limits and replay behavior |
| Hosted rendering isolation | Public request volume, rendering cost or incidents affect Studio availability | Platform deployment, public release and asset projections, rollback and caches | Route a disposable site through the isolated renderer, roll it back and measure both paths on the same traffic sample |

## Evidence collection

Use one 28-day pilot window. Capture cohort size, date and environment for every metric. Compare repeat publication against the count of sites that published. Count failed and canceled generations separately, and associate costs with the provider model and version used that day. Keep raw hostnames, prompts, contact data and owner IDs out of the scorecard.

Run these read-only aggregates as an operator after the pilot starts.

```sql
select action, count(*) as events, count(distinct site_id) as sites
from private.pageforge_events
where occurred_at >= now() - interval '28 days'
group by action
order by action;

select coalesce(sum(conversions), 0) as conversions
from private.pageforge_daily_conversions
where day >= current_date - 27;

select count(*) as sites_with_media,
       percentile_cont(0.5) within group (order by bytes) as median_bytes,
       percentile_cont(0.95) within group (order by bytes) as p95_bytes
from (
  select asset.site_id, sum(octet_length(asset.rendition)) as bytes
  from private.pageforge_assets asset
  join public.sites site on site.id = asset.site_id
  where site.active_release_id is not null and site.archived_at is null
  group by asset.site_id
) retained;
```

Record request count, p50 and p95 latency, 5xx errors and outgoing bytes for hosted site pages and the media route. Supabase storage size measures retained renditions, and Vercel request data measures response transfer. Record input and output tokens from the PageForge proposal metrics and verify the associated provider billing. At the same time, tally owner requests and examples for each candidate in the table.

## Capacity and rollout

Use the recorded median and p95 to model routine and heavier usage per active site. Apply actual provider invoice rates to rendering, media storage, transfer and AI tokens. Include support time and the cost of the named dependency where relevant. Compare cost per site with realized subscription revenue and record the observation window, source, rate date and missing inputs. Existing plan capacity and pricing remain provisional until then.

When a candidate has evidence, record its decision, accountable owner, data retention, dependencies, one pilot acceptance test and rollback criteria. Enable it separately from the other candidates.

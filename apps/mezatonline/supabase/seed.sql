-- Local pilot fixtures. Passwords for pilot1/pilot2 match `.env.pilot-accounts`.
-- Never run raw auth.users inserts against hosted Supabase.

-- Legacy verified seller + mantel clock (browser visual baseline).
insert into auth.users (id, aud, role, email, email_confirmed_at, created_at, updated_at)
values ('41acd393-b72a-4d15-9f94-dce624a7ce61', 'authenticated', 'authenticated', 'satici@shared.test', now(), now(), now())
on conflict (id) do nothing;

insert into public.seller_applications (applicant_id, display_name, city, seller_type, status)
values ('41acd393-b72a-4d15-9f94-dce624a7ce61', 'Mezatonline Pilot', 'Istanbul', 'individual', 'verified')
on conflict (applicant_id) do nothing;

insert into public.catalog_items (id, seller_id, title, description, category, status)
values (
  '6bdcfdf7-fd6a-4444-ade6-f1aa22153b57', '41acd393-b72a-4d15-9f94-dce624a7ce61',
  'French mantel clock', 'Gilt-bronze case and white enamel dial.', 'clocks-and-watches', 'approved'
) on conflict (id) do nothing;

insert into auction_private.auctions (
  id, slug, title, description, seller_id, published, starts_at, ends_at,
  opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus, catalog_item_id
) values (
  'dde26451-ff88-4670-9863-5757dd1e7103', 'clock', 'French mantel clock',
  'Gilt-bronze case and white enamel dial. Sample lot prepared for the Mezatonline pilot.',
  '41acd393-b72a-4d15-9f94-dce624a7ce61', true, now() - interval '1 hour', now() + interval '7 days',
  4000000, 100000, 4500000, 7500000, '6bdcfdf7-fd6a-4444-ade6-f1aa22153b57'
) on conflict (id) do nothing;

-- Pilot members from `.env.pilot-accounts` (ALICI_1, ALICI_2).
with pilot1 as (
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    confirmation_token, email_change, email_change_token_new, recovery_token,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at
  ) values (
    '00000000-0000-0000-0000-000000000000',
    'a1111111-1111-4111-8111-111111111101',
    'authenticated', 'authenticated',
    'pilot1-c5a5ab@mezatonline.test',
    crypt('eWSbkUS0iZWPDqXRHGk', gen_salt('bf')),
    now(), '', '', '', '',
    '{"provider":"email","providers":["email"],"mezatonline_pilot":true}'::jsonb,
    '{}'::jsonb, now(), now()
  ) on conflict (id) do update set
    encrypted_password = excluded.encrypted_password,
    email_confirmed_at = excluded.email_confirmed_at,
    raw_app_meta_data = excluded.raw_app_meta_data
  returning id, email
), pilot1_identity as (
  insert into auth.identities (id, user_id, provider, provider_id, identity_data, last_sign_in_at, created_at, updated_at)
  select
    gen_random_uuid(), id, 'email', id::text,
    jsonb_build_object('sub', id::text, 'email', email), now(), now(), now()
  from pilot1
  on conflict do nothing
)
select 1;

with pilot2 as (
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    confirmation_token, email_change, email_change_token_new, recovery_token,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at
  ) values (
    '00000000-0000-0000-0000-000000000000',
    'a2222222-2222-4222-8222-222222222202',
    'authenticated', 'authenticated',
    'pilot2-c5a5ab@mezatonline.test',
    crypt('eGflZiD77bUTsrAR4jw', gen_salt('bf')),
    now(), '', '', '', '',
    '{"provider":"email","providers":["email"],"mezatonline_pilot":true}'::jsonb,
    '{}'::jsonb, now(), now()
  ) on conflict (id) do update set
    encrypted_password = excluded.encrypted_password,
    email_confirmed_at = excluded.email_confirmed_at,
    raw_app_meta_data = excluded.raw_app_meta_data
  returning id, email
), pilot2_identity as (
  insert into auth.identities (id, user_id, provider, provider_id, identity_data, last_sign_in_at, created_at, updated_at)
  select
    gen_random_uuid(), id, 'email', id::text,
    jsonb_build_object('sub', id::text, 'email', email), now(), now(), now()
  from pilot2
  on conflict do nothing
)
select 1;

update public.profiles as profile
set username = mapping.username
from (values
  ('a1111111-1111-4111-8111-111111111101'::uuid, 'pilot1_c5a5ab'),
  ('a2222222-2222-4222-8222-222222222202'::uuid, 'pilot2_c5a5ab')
) as mapping(user_id, username)
where profile.user_id = mapping.user_id;

update public.personal_stores as store
set is_public = true
where store.user_id in (
  'a1111111-1111-4111-8111-111111111101',
  'a2222222-2222-4222-8222-222222222202'
);

insert into public.catalog_items (
  id, seller_id, title, description, category, status, inventory_visibility
) values
  (
    'b1000001-0001-4001-8001-000000000001', 'a1111111-1111-4111-8111-111111111101',
    'Victorian pocket watch', 'Silver case, key-wind movement, serviced in 2024.',
    'clocks-and-watches', 'approved', 'public'
  ),
  (
    'b1000001-0001-4001-8001-000000000002', 'a1111111-1111-4111-8111-111111111101',
    'Iznik ceramic charger', 'Late Ottoman floral motif, hairline on reverse only.',
    'decorative-arts', 'approved', 'public'
  ),
  (
    'b1000001-0001-4001-8001-000000000003', 'a1111111-1111-4111-8111-111111111101',
    'Ottoman cityscape lithograph', 'Hand-colored print, late 19th century.',
    'art-and-prints', 'approved', 'public'
  ),
  (
    'b1000001-0001-4001-8001-000000000004', 'a1111111-1111-4111-8111-111111111101',
    'Republic postage sheet', 'MNH corner block from the 1963 transport series.',
    'collectibles', 'approved', 'public'
  ),
  (
    'b1000001-0001-4001-8001-000000000005', 'a1111111-1111-4111-8111-111111111101',
    'iPhone 13 Pro', '256 GB, battery health 88%, factory-unlocked.',
    'phones', 'approved', 'public'
  ),
  (
    'b1000001-0001-4001-8001-000000000006', 'a1111111-1111-4111-8111-111111111101',
    'Walnut side table', 'Mid-century Turkish workshop, original brass pulls.',
    'furniture', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000001', 'a2222222-2222-4222-8222-222222222202',
    'Art deco wall clock', 'Chrome bezel, electric movement, working light.',
    'clocks-and-watches', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000002', 'a2222222-2222-4222-8222-222222222202',
    'Brass candelabra pair', 'Eight-branch hall lights, lightly polished.',
    'decorative-arts', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000003', 'a2222222-2222-4222-8222-222222222202',
    'Anatolian kilim runner', 'Handwoven wool, circa 1970, vegetal dyes.',
    'home-decor', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000004', 'a2222222-2222-4222-8222-222222222202',
    'Silver lira set', 'Five-coin lot, 1970s specimens in capsules.',
    'coins-and-medals', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000005', 'a2222222-2222-4222-8222-222222222202',
    'MacBook Air M1', '8 GB RAM, 512 GB SSD, cycle count under 200.',
    'computers-and-tablets', 'approved', 'public'
  ),
  (
    'b2000002-0002-4002-8002-000000000006', 'a2222222-2222-4222-8222-222222222202',
    'Leather messenger bag', 'Vegetable-tanned leather, adjustable shoulder strap.',
    'bags-and-accessories', 'approved', 'public'
  )
on conflict (id) do nothing;

insert into auction_private.auction_submissions (
  id, item_id, seller_id, status, starts_at, ends_at,
  opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus
) values
  (
    'c1000001-0001-4001-8001-000000000001', 'b1000001-0001-4001-8001-000000000001',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '2 hours', now() + interval '6 days',
    8500000, 250000, 9000000, 14000000
  ),
  (
    'c1000001-0001-4001-8001-000000000002', 'b1000001-0001-4001-8001-000000000002',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '90 minutes', now() + interval '5 days',
    12000000, 300000, null, 18000000
  ),
  (
    'c1000001-0001-4001-8001-000000000003', 'b1000001-0001-4001-8001-000000000003',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '45 minutes', now() + interval '9 days',
    3200000, 100000, 3500000, 6000000
  ),
  (
    'c1000001-0001-4001-8001-000000000004', 'b1000001-0001-4001-8001-000000000004',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '30 minutes', now() + interval '4 days',
    1500000, 50000, null, 2800000
  ),
  (
    'c1000001-0001-4001-8001-000000000005', 'b1000001-0001-4001-8001-000000000005',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '20 minutes', now() + interval '3 days',
    28000000, 500000, 30000000, 42000000
  ),
  (
    'c1000001-0001-4001-8001-000000000006', 'b1000001-0001-4001-8001-000000000006',
    'a1111111-1111-4111-8111-111111111101', 'approved',
    now() - interval '10 minutes', now() + interval '8 days',
    5500000, 150000, 6000000, 9500000
  ),
  (
    'c2000002-0002-4002-8002-000000000001', 'b2000002-0002-4002-8002-000000000001',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '2 hours', now() + interval '7 days',
    4200000, 100000, 4800000, 7800000
  ),
  (
    'c2000002-0002-4002-8002-000000000002', 'b2000002-0002-4002-8002-000000000002',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '80 minutes', now() + interval '6 days',
    6800000, 200000, null, 11000000
  ),
  (
    'c2000002-0002-4002-8002-000000000003', 'b2000002-0002-4002-8002-000000000003',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '1 hour', now() + interval '10 days',
    3900000, 100000, 4200000, 6500000
  ),
  (
    'c2000002-0002-4002-8002-000000000004', 'b2000002-0002-4002-8002-000000000004',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '50 minutes', now() + interval '5 days',
    2400000, 75000, 2600000, 4200000
  ),
  (
    'c2000002-0002-4002-8002-000000000005', 'b2000002-0002-4002-8002-000000000005',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '35 minutes', now() + interval '4 days',
    22000000, 400000, 23500000, 34000000
  ),
  (
    'c2000002-0002-4002-8002-000000000006', 'b2000002-0002-4002-8002-000000000006',
    'a2222222-2222-4222-8222-222222222202', 'approved',
    now() - interval '15 minutes', now() + interval '7 days',
    1800000, 50000, null, 3200000
  )
on conflict (id) do nothing;

insert into auction_private.auctions (
  id, slug, title, description, seller_id, published, starts_at, ends_at,
  opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus, catalog_item_id
) values
  (
    'c1000001-0001-4001-8001-000000000001', 'pilot1-pocket-watch', 'Victorian pocket watch',
  'Silver case, key-wind movement, serviced in 2024.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '2 hours', now() + interval '6 days',
    8500000, 250000, 9000000, 14000000, 'b1000001-0001-4001-8001-000000000001'
  ),
  (
    'c1000001-0001-4001-8001-000000000002', 'pilot1-iznik-charger', 'Iznik ceramic charger',
    'Late Ottoman floral motif, hairline on reverse only.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '90 minutes', now() + interval '5 days',
    12000000, 300000, null, 18000000, 'b1000001-0001-4001-8001-000000000002'
  ),
  (
    'c1000001-0001-4001-8001-000000000003', 'pilot1-cityscape-print', 'Ottoman cityscape lithograph',
    'Hand-colored print, late 19th century.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '45 minutes', now() + interval '9 days',
    3200000, 100000, 3500000, 6000000, 'b1000001-0001-4001-8001-000000000003'
  ),
  (
    'c1000001-0001-4001-8001-000000000004', 'pilot1-stamp-sheet', 'Republic postage sheet',
    'MNH corner block from the 1963 transport series.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '30 minutes', now() + interval '4 days',
    1500000, 50000, null, 2800000, 'b1000001-0001-4001-8001-000000000004'
  ),
  (
    'c1000001-0001-4001-8001-000000000005', 'pilot1-iphone-13', 'iPhone 13 Pro',
    '256 GB, battery health 88%, factory-unlocked.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '20 minutes', now() + interval '3 days',
    28000000, 500000, 30000000, 42000000, 'b1000001-0001-4001-8001-000000000005'
  ),
  (
    'c1000001-0001-4001-8001-000000000006', 'pilot1-walnut-table', 'Walnut side table',
    'Mid-century Turkish workshop, original brass pulls.',
    'a1111111-1111-4111-8111-111111111101', true, now() - interval '10 minutes', now() + interval '8 days',
    5500000, 150000, 6000000, 9500000, 'b1000001-0001-4001-8001-000000000006'
  ),
  (
    'c2000002-0002-4002-8002-000000000001', 'pilot2-art-deco-clock', 'Art deco wall clock',
    'Chrome bezel, electric movement, working light.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '2 hours', now() + interval '7 days',
    4200000, 100000, 4800000, 7800000, 'b2000002-0002-4002-8002-000000000001'
  ),
  (
    'c2000002-0002-4002-8002-000000000002', 'pilot2-brass-candelabra', 'Brass candelabra pair',
    'Eight-branch hall lights, lightly polished.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '80 minutes', now() + interval '6 days',
    6800000, 200000, null, 11000000, 'b2000002-0002-4002-8002-000000000002'
  ),
  (
    'c2000002-0002-4002-8002-000000000003', 'pilot2-kilim-runner', 'Anatolian kilim runner',
    'Handwoven wool, circa 1970, vegetal dyes.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '1 hour', now() + interval '10 days',
    3900000, 100000, 4200000, 6500000, 'b2000002-0002-4002-8002-000000000003'
  ),
  (
    'c2000002-0002-4002-8002-000000000004', 'pilot2-silver-lira', 'Silver lira set',
    'Five-coin lot, 1970s specimens in capsules.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '50 minutes', now() + interval '5 days',
    2400000, 75000, 2600000, 4200000, 'b2000002-0002-4002-8002-000000000004'
  ),
  (
    'c2000002-0002-4002-8002-000000000005', 'pilot2-macbook-air', 'MacBook Air M1',
    '8 GB RAM, 512 GB SSD, cycle count under 200.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '35 minutes', now() + interval '4 days',
    22000000, 400000, 23500000, 34000000, 'b2000002-0002-4002-8002-000000000005'
  ),
  (
    'c2000002-0002-4002-8002-000000000006', 'pilot2-messenger-bag', 'Leather messenger bag',
    'Vegetable-tanned leather, adjustable shoulder strap.',
    'a2222222-2222-4222-8222-222222222202', true, now() - interval '15 minutes', now() + interval '7 days',
    1800000, 50000, null, 3200000, 'b2000002-0002-4002-8002-000000000006'
  )
on conflict (id) do nothing;
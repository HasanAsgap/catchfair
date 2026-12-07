-- CatchFair — Amplify Gen 3 (PostgreSQL 17) migration
-- Created with: aws amplifygen3 local migration create --description "create catchfair tables"
-- Apply with: aws amplifygen3 local migration apply  (local stack running)
--             aws amplifygen3 deploy                 (applies to the environment)
-- Never edit this file after it is applied (checksum_mismatch). Revert with
-- a new migration. Follows the Amplify skill templates:
--   backend-migrations-create.md (template) + backend-auth-policies.md
--   (public read, owner write).
--
-- Access model (deliberate, public by design):
-- * fishers + catches are PUBLIC listings: anyone (anon, signed out) can read
--   them — that is the product (public board + public price reference).
-- * A fisher's phone number is NOT stored here: a public-read policy hands
--   out every granted column through the Data API, so contact details live
--   only in reservations, visible to the buyer and the catch owner.
-- * reservations are private: only the buyer and the catch owner can read
--   them. No anon grant.
-- * owner_id is text with default auth.uid() (never uuid — it must match
--   the user's text id).

create table public.fishers (
  id           uuid primary key default gen_random_uuid(),
  owner_id     text not null default auth.uid(),
  name         text not null,
  village      text not null default 'Lekok',
  landing_site text not null default 'Lekok, Pasuruan',
  created_at   timestamptz not null default now()
);

create index fishers_owner_idx on public.fishers (owner_id);

alter table public.fishers enable row level security;

create policy "fishers_public_read" on public.fishers for select
  to anon, authenticated using (true);
create policy "fishers_owner_insert" on public.fishers for insert
  to authenticated with check ((select auth.uid()) = owner_id);
create policy "fishers_owner_update" on public.fishers for update
  to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "fishers_owner_delete" on public.fishers for delete
  to authenticated using ((select auth.uid()) = owner_id);

grant select on public.fishers to anon, authenticated;
grant insert, update, delete on public.fishers to authenticated;

create table public.catches (
  id               uuid primary key default gen_random_uuid(),
  fisher_id        uuid not null references public.fishers (id),
  owner_id         text not null default auth.uid(),
  species_id       text not null,
  kg               numeric(8,2) not null check (kg > 0),
  price_per_kg_idr integer not null check (price_per_kg_idr > 0),
  landing_site     text not null default 'Lekok, Pasuruan',
  caught_at        timestamptz not null default now(),
  status           text not null default 'available'
                   check (status in ('available', 'reserved', 'sold')),
  notes            text not null default '',
  is_public        boolean not null default true,
  created_at       timestamptz not null default now()
);

create index catches_species_status_idx on public.catches (species_id, status);
create index catches_caught_at_idx on public.catches (caught_at desc);
create index catches_owner_idx on public.catches (owner_id);

alter table public.catches enable row level security;

-- Public board: anyone reads public listings; the owner also sees their own
-- non-public ones. (Skill pattern: read_public_or_own.)
create policy "catches_read_public_or_own" on public.catches for select
  to anon, authenticated
  using (is_public or owner_id = (select auth.uid()));
create policy "catches_owner_insert" on public.catches for insert
  to authenticated with check ((select auth.uid()) = owner_id);
create policy "catches_owner_update" on public.catches for update
  to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "catches_owner_delete" on public.catches for delete
  to authenticated using ((select auth.uid()) = owner_id);

grant select on public.catches to anon, authenticated;
grant insert, update, delete on public.catches to authenticated;

create table public.reservations (
  id           uuid primary key default gen_random_uuid(),
  catch_id     uuid not null references public.catches (id),
  buyer_id     text not null default auth.uid(),
  buyer_name   text not null,
  buyer_contact text,
  kg_reserved  numeric(8,2) not null check (kg_reserved > 0),
  status       text not null default 'reserved'
               check (status in ('reserved', 'picked_up', 'cancelled')),
  created_at   timestamptz not null default now()
);

create index reservations_catch_idx on public.reservations (catch_id);
create index reservations_buyer_idx on public.reservations (buyer_id);

alter table public.reservations enable row level security;

-- Private: the buyer and the catch owner can read a reservation; no anon.
create policy "reservations_buyer_or_owner_read" on public.reservations for select
  to authenticated using (
    buyer_id = (select auth.uid())
    or exists (select 1 from public.catches c
               where c.id = reservations.catch_id
               and c.owner_id = (select auth.uid()))
  );
create policy "reservations_buyer_insert" on public.reservations for insert
  to authenticated with check (buyer_id = (select auth.uid()));
create policy "reservations_buyer_or_owner_update" on public.reservations for update
  to authenticated using (
    buyer_id = (select auth.uid())
    or exists (select 1 from public.catches c
               where c.id = reservations.catch_id
               and c.owner_id = (select auth.uid()))
  )
  with check (
    buyer_id = (select auth.uid())
    or exists (select 1 from public.catches c
               where c.id = reservations.catch_id
               and c.owner_id = (select auth.uid()))
  );
create policy "reservations_buyer_delete" on public.reservations for delete
  to authenticated using (buyer_id = (select auth.uid()));

grant select, insert, update, delete on public.reservations to authenticated;

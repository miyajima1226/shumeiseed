-- Security hardening after first deployment to Supabase.
-- Addresses Security Advisor findings and adds missing FK indexes.

revoke all on function public.rls_auto_enable() from public, anon, authenticated;

create or replace function app_private.current_user_is_admin()
returns boolean
language sql stable security definer set search_path=''
as $$ select app_private.is_admin(auth.uid()); $$;

create or replace function app_private.current_user_is_farmer_or_admin()
returns boolean
language sql stable security definer set search_path=''
as $$ select app_private.is_farmer_or_admin(auth.uid()); $$;

revoke all on function app_private.current_user_is_admin() from public;
revoke all on function app_private.current_user_is_farmer_or_admin() from public;
grant execute on function app_private.current_user_is_admin() to anon, authenticated;
grant execute on function app_private.current_user_is_farmer_or_admin() to authenticated;

drop policy if exists profiles_self_update on public.profiles;
drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_self_or_admin_update on public.profiles for update to authenticated
using(id=(select auth.uid()) or (select app_private.current_user_is_admin()))
with check(id=(select auth.uid()) or (select app_private.current_user_is_admin()));

drop policy if exists private_self_update on public.private_profiles;
drop policy if exists private_admin_update on public.private_profiles;
create policy private_self_or_admin_update on public.private_profiles for update to authenticated
using(user_id=(select auth.uid()) or (select app_private.current_user_is_admin()))
with check(user_id=(select auth.uid()) or (select app_private.current_user_is_admin()));

drop policy if exists farmer_app_admin_update on public.farmer_applications;
create policy farmer_app_admin_update on public.farmer_applications for update to authenticated
using((select app_private.current_user_is_admin()))
with check((select app_private.current_user_is_admin()));

drop policy if exists taxonomy_public_read on public.taxonomy_codes;
create policy taxonomy_public_read on public.taxonomy_codes for select to anon, authenticated
using(is_active or (select app_private.current_user_is_admin()));

drop policy if exists varieties_public_read on public.variety_codes;
create policy varieties_public_read on public.variety_codes for select to anon, authenticated
using(is_active or (select app_private.current_user_is_admin()));

drop policy if exists methods_public_read on public.farming_method_codes;
create policy methods_public_read on public.farming_method_codes for select to anon, authenticated
using(is_active or (select app_private.current_user_is_admin()));

drop policy if exists regions_public_read on public.region_codes;
create policy regions_public_read on public.region_codes for select to anon, authenticated
using(is_active or (select app_private.current_user_is_admin()));

drop policy if exists events_author_update_pending on public.events;
drop policy if exists events_admin_update on public.events;
create policy events_author_or_admin_update on public.events for update to authenticated
using((author_id=(select auth.uid()) and review_status='pending') or (select app_private.current_user_is_admin()))
with check((author_id=(select auth.uid()) and review_status='pending') or (select app_private.current_user_is_admin()));

drop policy if exists audit_admin_read on public.audit_logs;
create policy audit_admin_read on public.audit_logs for select to authenticated
using((select app_private.current_user_is_admin()));

create index if not exists idx_audit_actor on public.audit_logs(actor_id);
create index if not exists idx_events_author on public.events(author_id);
create index if not exists idx_events_reviewer on public.events(reviewer_id);
create index if not exists idx_farmer_app_reviewer on public.farmer_applications(reviewer_id);
create index if not exists idx_farmer_app_user on public.farmer_applications(user_id);
create index if not exists idx_follows_following on public.follows(following_id);
create index if not exists idx_post_likes_user on public.post_likes(user_id);
create index if not exists idx_public_locations_owner on public.public_locations(owner_user_id);
create index if not exists idx_status_history_seed on public.seed_status_history(seed_id);
create index if not exists idx_transfer_codes_from on public.seed_transfer_codes(from_user_id);
create index if not exists idx_transfer_codes_seed on public.seed_transfer_codes(seed_id);
create index if not exists idx_transfers_from on public.seed_transfers(from_user_id);
create index if not exists idx_transfers_to on public.seed_transfers(to_user_id);
create index if not exists idx_seeds_cancelled_by on public.seeds(cancelled_by);
create index if not exists idx_seeds_method on public.seeds(farming_method_code);
create index if not exists idx_seeds_region on public.seeds(region_code);
create index if not exists idx_seeds_taxonomy on public.seeds(taxonomy_code);
create index if not exists idx_seeds_variety on public.seeds(variety_code);
create index if not exists idx_variety_taxonomy on public.variety_codes(taxonomy_code);

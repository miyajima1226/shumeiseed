create or replace function app_private.set_seed_photo_internal(p_actor uuid,p_seed_id uuid,p_path text)
returns void
language plpgsql
security definer
set search_path=''
as $$
begin
  if p_actor is null or p_actor <> auth.uid() then raise exception 'Authentication required'; end if;
  if not exists (
    select 1 from public.seeds s
    where s.id=p_seed_id
      and (s.issuer_user_id=p_actor or app_private.is_admin(p_actor))
      and s.record_status='active'
  ) then raise exception 'Only the issuing farmer or admin may update the seed photo'; end if;
  if p_path is null or p_path='' or split_part(p_path,'/',1) <> p_actor::text then
    raise exception 'Invalid seed photo path';
  end if;
  update public.seeds set photo_url=p_path,updated_at=now() where id=p_seed_id;
  insert into public.audit_logs(actor_id,action,entity_type,entity_id,metadata)
  values(p_actor,'seed.photo.update','seed',p_seed_id::text,jsonb_build_object('storage_path',p_path));
end;
$$;

revoke all on function app_private.set_seed_photo_internal(uuid,uuid,text) from public;
grant execute on function app_private.set_seed_photo_internal(uuid,uuid,text) to authenticated;

create or replace function public.set_seed_photo(p_seed_id uuid,p_path text)
returns void
language sql
security invoker
set search_path=''
as $$ select app_private.set_seed_photo_internal(auth.uid(),p_seed_id,p_path); $$;

revoke all on function public.set_seed_photo(uuid,text) from public;
grant execute on function public.set_seed_photo(uuid,text) to authenticated;

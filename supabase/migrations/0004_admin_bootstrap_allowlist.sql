create table if not exists app_private.admin_bootstrap_emails (
  email text primary key,
  created_at timestamptz not null default now()
);

revoke all on table app_private.admin_bootstrap_emails from public, anon, authenticated;

insert into app_private.admin_bootstrap_emails(email)
values('austinkuo1226@gmail.com')
on conflict(email) do nothing;

create or replace function app_private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id,display_name,role)
  values(
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name',''),
    case
      when exists(
        select 1 from app_private.admin_bootstrap_emails a
        where lower(a.email)=lower(coalesce(new.email,''))
      ) then 'admin'::public.user_role
      else 'user'::public.user_role
    end
  );
  insert into public.private_profiles(user_id) values(new.id);
  return new;
end;
$$;

revoke all on function app_private.handle_new_user() from public;

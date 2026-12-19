-- Initial public map data. No private registration address is used.
insert into public.public_locations (
  owner_user_id, location_type, name, address, latitude, longitude,
  description, opening_hours, contact_text, is_published
)
select
  null,
  'farm',
  '淡水幸福農莊',
  '新北市淡水區屯山里番社前11號',
  null,
  null,
  '以秀明自然農法為核心，長期實踐無農藥、無肥料與自家留種，並推動食農教育、農事體驗與在地種子保存。',
  '參訪前請先聯繫農莊確認',
  '02-2876-2882',
  true
where not exists (
  select 1 from public.public_locations where name='淡水幸福農莊'
);


-- Non-login system test issuer and one test Seed Passport.
-- TEST code rows are inactive, so they do not appear in the real issuance picker.
do $$
declare
  v_user uuid;
  v_seed uuid;
begin
  select id into v_user from auth.users where email='system-seed-test@invalid.local' limit 1;

  if v_user is null then
    v_user := gen_random_uuid();
    insert into auth.users(
      id,aud,role,email,encrypted_password,email_confirmed_at,
      raw_app_meta_data,raw_user_meta_data,is_super_admin,created_at,updated_at,is_sso_user,is_anonymous
    ) values (
      v_user,'authenticated','authenticated','system-seed-test@invalid.local','',now(),
      '{"provider":"email","providers":["email"],"system_test":true}'::jsonb,
      '{"display_name":"系統測試資料"}'::jsonb,
      false,now(),now(),false,false
    );
  end if;

  insert into public.taxonomy_codes(code,label_zh,label_ja,label_en,is_active)
  values('TEST','測試分類','テスト分類','Test category',false)
  on conflict(code) do nothing;

  insert into public.variety_codes(code,taxonomy_code,crop_name,variety_name,is_active)
  values('DEMO','TEST','測試番茄','測試紅色小番茄',false)
  on conflict(code) do nothing;

  insert into public.farming_method_codes(code,label,is_active)
  values('TST','測試農法',false)
  on conflict(code) do nothing;

  insert into public.region_codes(code,country_code,country_name,region_name,is_active)
  values('TWNT','TW','台灣','新北市・淡水',false)
  on conflict(code) do nothing;

  select id into v_seed from public.seeds where seed_code='TEST-DEMO-TST-TWNT-2612-000001';

  if v_seed is null then
    v_seed := gen_random_uuid();
    insert into public.seeds(
      id,seed_code,taxonomy_code,variety_code,farming_method_code,region_code,harvest_month,batch_serial,
      seed_name,crop_name,variety_name,description,cultivation_notes,recommended_sowing_season,
      native_local_tag,notes,issuer_user_id,current_status,record_status,last_growth_report_at
    ) values (
      v_seed,'TEST-DEMO-TST-TWNT-2612-000001','TEST','DEMO','TST','TWNT','2026-12-01','000001',
      '系統測試種子','測試番茄','測試紅色小番茄',
      '此為系統測試用種子，用於驗證 Seed ID、QR、履歷與流通功能，不代表正式品種資料。',
      '測試資料：保持介質濕潤並觀察發芽狀況。','測試用',
      false,'TEST DATA — 可於正式上線前刪除。',v_user,'unplanted','active',null
    );
    insert into public.seed_holdings(seed_id,user_id) values(v_seed,v_user);
    insert into public.seed_status_history(seed_id,status) values(v_seed,'unplanted');
  end if;
end $$;

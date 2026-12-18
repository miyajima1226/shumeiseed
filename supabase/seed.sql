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

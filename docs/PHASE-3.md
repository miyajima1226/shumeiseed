# Phase 3 — native map, public farm, permanent QR, issuance handoff

Completed:

- Replaced the conceptual map with `react-native-maps`.
- Public map data now comes from Supabase `public_locations`.
- Added runtime geocoding fallback for public locations whose coordinates have not yet been stored.
- Seeded exactly one public farm: 淡水幸福農莊.
- Added a public farm/location detail route.
- Added permanent seed QR rendering with `react-native-qrcode-svg`.
- Added native QR scanning with Expo Camera; QR opens the public seed passport and never transfers ownership.
- Deployed public Supabase Edge Function `seed-passport` with `verify_jwt = false`.
- The Edge Function reads only RLS-public seed/profile/history/footprint/post data.
- Canonical QR pattern:
  `https://xrksbjyxnhycfushtsrf.supabase.co/functions/v1/seed-passport/<Seed ID>`
- Added seed photo upload to `seed-photos` plus audited `set_seed_photo` RPC.
- Farmer issuance now hands off directly to the permanent QR screen after a successful issuance.
- Seed profile now displays seed photo, cultivation notes and permanent QR access.
- Supabase Security / Performance / Health Advisor remains at 0 warnings after this change.
- Refreshed generated TypeScript database types.

Current intentional blockers:

- Master code tables are empty because official taxonomy / variety / farming-method / region code mappings have not yet been supplied. No placeholder codes are fabricated.
- No fake farmer Auth user is created. The existing public farm point is not bound to a user account until the actual farm account exists.
- 淡水幸福農莊 coordinates remain null in the database rather than being guessed; the app geocodes the verified public address when needed.

Next:

1. Import official master code tables.
2. Register / approve the first real farmer account and bind the public farm location.
3. Run an end-to-end real seed issuance test.
4. Create EAS development build and test camera, QR, Storage and native maps on physical iPhone.

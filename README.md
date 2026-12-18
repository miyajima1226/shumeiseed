# 種子履歷 / Seed Passport

React Native + Expo + Supabase app intended for TestFlight and App Store distribution.

## Architecture

- `apps/mobile` — React Native + Expo SDK 58 + Expo Router
- `supabase` — Postgres schema, RLS, RPC, Storage policies and audit model
- `apps/web` — reserved for public seed passport pages + admin dashboard

## Product model

A Seed ID represents one indivisible physical seed packet. The permanent Seed ID and QR identity never change. Ownership transfers only through one-time verification codes. Growth records are public social posts and also update the seed lifecycle timeline.

## Design system

- Primary brand: `#404040`
- Mobile-first six-tab navigation: 首頁 / 活動 / 交易 / 新增紀錄 / 地圖 / 我的資料
- Natural photography + warm off-white surfaces; no conventional “all green” eco UI

## Local development

Expo SDK 58 requires Node.js 22.13+.

```bash
cd apps/mobile
npm install
cp .env.example .env
# EXPO_PUBLIC_SUPABASE_URL=...
# EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
npx expo install --fix
npx expo-doctor
npx expo start
```

Current Supabase React Native guidance uses a publishable key in `EXPO_PUBLIC_` variables and persistent local session storage. Never expose secret/service-role keys in the mobile client.

## Database security

The core migration deliberately separates public seed identity from private ownership:

- `seeds` — public seed identity and lifecycle data; no current-holder column
- `seed_holdings` — current owner, RLS protected
- `seed_transfers` — identifiable transfer chain, participants/admin only
- `seed_transfer_footprints` — public anonymized region-to-region history
- `private_profiles` — legal name / phone / full address, self/admin only
- `app_private` — privileged database internals, not exposed through the Data API

All exposed tables receive explicit Postgres grants and RLS policies.

See `docs/PHASE-2.md` for current implementation status.


## Production backend

The active production-development Supabase project is:

- Project: `shumeiseed_jp`
- Project ref: `xrksbjyxnhycfushtsrf`
- Region: `ap-northeast-1` (Tokyo)
- API URL: `https://xrksbjyxnhycfushtsrf.supabase.co`

The earlier Europe project is inactive and must not be used by the mobile app.

Security verification after deployment:

- 21 core public tables with RLS enabled
- 3 Storage buckets with access policies
- 7 public RPC entry points
- Auth signup trigger installed
- Supabase Security / Performance / Health Advisor: 0 warnings

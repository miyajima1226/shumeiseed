# Phase 2 — core flows wired

Implemented in the working tree:

- Auth provider for Supabase sessions
- Login / registration screen
- Required registration fields: legal name, phone, full address, display name, public region, bio
- Sensitive registration fields are never written to user-editable auth metadata
- Pending private registration data is temporarily held in Expo SecureStore until an authenticated session is available
- Public browsing remains available without login
- Real-data service layer with mock fallback before Supabase credentials exist
- My Inventory route
- One-time transfer code generation / acceptance UI
- Native image picker for 1–5 growth photos
- Growth post workflow wired to Storage + RPC
- Notification Center route
- Public seed database search route
- Public seed passport detail route
- Reworked database model: public seed identity separated from private seed ownership
- Public anonymized transfer footprint separated from private transfer identities
- Explicit Data API grants + RLS for current Supabase behavior
- Privileged implementation functions moved to a non-exposed `app_private` schema
- Public RPC wrappers are SECURITY INVOKER
- Storage buckets and ownership policies defined
- Daily 15-day reminder target function prepared for future Cron scheduling

## Next build slice

1. Create dedicated Supabase project and apply the core migration.
2. Run Supabase security advisors and fix every reported issue before committing schema.
3. Generate TypeScript database types.
4. Configure Storage and verify upload policies with real users.
5. Add farmer seed issuance UI driven by master-code tables.
6. Add permanent QR rendering + scanner deep links.
7. Replace conceptual map with native map provider and database-backed public locations.
8. Add farmer application/review UI and admin web dashboard.
9. Add scheduled reminder execution and optional push notifications.

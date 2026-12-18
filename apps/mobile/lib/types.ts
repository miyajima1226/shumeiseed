import type { SeedStatus } from '@/lib/status';

export type PublicProfile = { id:string; display_name:string; avatar_url:string|null; bio:string; public_region:string; role:'user'|'farmer'|'admin' };
export type FeedItem = { id:string; userId?:string; user:string; location:string; time:string; title:string; body:string; seedId:string; seedUuid?:string; status:SeedStatus; likes:number; image:string };
export type InventorySeed = { id:string; seed_code:string; seed_name:string; crop_name:string; variety_name:string; current_status:SeedStatus; acquired_at:string; last_growth_report_at:string|null };
export type NotificationItem = { id:string; kind:string; title:string; body:string; created_at:string; read_at:string|null; entity_type:string|null; entity_id:string|null };
export type RegisterPayload = { email:string; password:string; displayName:string; legalName:string; phone:string; fullAddress:string; publicRegion:string; bio:string };

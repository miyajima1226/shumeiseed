import { supabase } from '@/lib/supabase';
import { feed as mockFeed, activities as mockActivities } from '@/lib/mock';
import type { FeedItem, InventorySeed, NotificationItem } from '@/lib/types';
import type { SeedStatus } from '@/lib/status';

export function publicUrl(bucket:string,path:string|null|undefined){ if(!supabase||!path) return ''; return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl; }
function relativeTime(iso:string){ const ms=Date.now()-new Date(iso).getTime(); const h=Math.floor(ms/3600000); if(h<1) return `剛剛`; if(h<24) return `${h} 小時前`; return `${Math.floor(h/24)} 天前`; }

export async function getPublicFeed():Promise<FeedItem[]>{
  if(!supabase) return mockFeed as FeedItem[];
  const {data,error}=await supabase.from('growth_posts').select(`id,title,body,status,created_at,author_id,seed_id,profiles!growth_posts_author_id_fkey(display_name,public_region),seeds!growth_posts_seed_id_fkey(seed_code),growth_post_images(storage_path,sort_order),post_likes(count)`).eq('is_deleted',false).order('created_at',{ascending:false}).limit(30);
  if(error) throw error;
  return (data??[]).map((p:any)=>({id:p.id,userId:p.author_id,user:p.profiles?.display_name||'種植者',location:p.profiles?.public_region||'',time:relativeTime(p.created_at),title:p.title,body:p.body,seedId:p.seeds?.seed_code||'',seedUuid:p.seed_id,status:p.status as SeedStatus,likes:Number(p.post_likes?.[0]?.count??0),image:publicUrl('growth-posts',[...(p.growth_post_images??[])].sort((a:any,b:any)=>a.sort_order-b.sort_order)[0]?.storage_path)}));
}

export async function getActivities(){
  if(!supabase) return mockActivities;
  const {data,error}=await supabase.from('events').select('id,kind,title,summary,location_name,starts_at,external_url').eq('review_status','approved').order('starts_at',{ascending:true}).limit(30);
  if(error) throw error;
  return (data??[]).map((x:any)=>({id:x.id,kind:x.kind==='event'?'活動':x.kind==='announcement'?'平台公告':'相關新聞',title:x.title,date:x.starts_at?new Date(x.starts_at).toLocaleDateString('zh-TW'):'',place:x.location_name||'',text:x.summary||'',external_url:x.external_url}));
}

export async function getMyInventory(userId:string):Promise<InventorySeed[]>{
  if(!supabase) return [];
  const {data,error}=await supabase.from('seed_holdings').select(`acquired_at,seeds!seed_holdings_seed_id_fkey(id,seed_code,seed_name,crop_name,variety_name,current_status,last_growth_report_at)`).eq('user_id',userId).order('acquired_at',{ascending:false});
  if(error) throw error;
  return (data??[]).map((r:any)=>({...r.seeds,acquired_at:r.acquired_at})) as InventorySeed[];
}

export async function createTransferCode(seedId:string){ if(!supabase) throw new Error('尚未設定 Supabase'); const {data,error}=await supabase.rpc('create_seed_transfer_code',{p_seed_id:seedId,p_valid_minutes:60}); if(error) throw error; return data?.[0] as {code:string;expires_at:string}|undefined; }
export async function acceptTransfer(code:string){ if(!supabase) throw new Error('尚未設定 Supabase'); const {data,error}=await supabase.rpc('accept_seed_transfer',{p_code:code.trim()}); if(error) throw error; return data; }
export async function getNotifications(userId:string):Promise<NotificationItem[]>{ if(!supabase) return []; const {data,error}=await supabase.from('notifications').select('*').eq('user_id',userId).order('created_at',{ascending:false}).limit(50); if(error) throw error; return (data??[]) as NotificationItem[]; }
export async function markNotificationRead(id:string){ if(!supabase) return; const {error}=await supabase.from('notifications').update({read_at:new Date().toISOString()}).eq('id',id); if(error) throw error; }

export async function uploadGrowthPhoto(userId:string,uri:string){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const response=await fetch(uri); const blob=await response.blob(); const ext=(blob.type.split('/')[1]||'jpg').replace('jpeg','jpg'); const path=`${userId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const {error}=await supabase.storage.from('growth-posts').upload(path,blob,{contentType:blob.type||'image/jpeg',upsert:false}); if(error) throw error; return path;
}
export async function createGrowthPost(input:{seedId:string;title:string;body:string;status:SeedStatus;imagePaths:string[]}){ if(!supabase) throw new Error('尚未設定 Supabase'); const {data,error}=await supabase.rpc('create_growth_post',{p_seed_id:input.seedId,p_title:input.title,p_body:input.body,p_status:input.status,p_image_paths:input.imagePaths}); if(error) throw error; return data; }

export async function getMyProfile(userId:string){ if(!supabase) return null; const {data,error}=await supabase.from('profiles').select('id,display_name,avatar_url,bio,public_region,role').eq('id',userId).single(); if(error) throw error; return data as any; }
export async function searchSeeds(query:string){ if(!supabase) return []; let q=supabase.from('seeds').select('id,seed_code,seed_name,crop_name,variety_name,current_status,farming_method_code,region_code,native_local_tag,issuer_user_id').eq('record_status','active').limit(50); const trimmed=query.trim(); if(trimmed) q=q.or(`seed_code.ilike.%${trimmed}%,seed_name.ilike.%${trimmed}%,crop_name.ilike.%${trimmed}%,variety_name.ilike.%${trimmed}%`); const {data,error}=await q.order('created_at',{ascending:false}); if(error) throw error; return data??[]; }
export async function getSeedPassport(seedCode:string){ if(!supabase) return null; const {data:seed,error}=await supabase.from('seeds').select('*,profiles!seeds_issuer_user_id_fkey(display_name,public_region)').eq('seed_code',seedCode).single(); if(error) throw error; const [{data:footprints},{data:history}]=await Promise.all([supabase.from('seed_transfer_footprints').select('from_region,to_region,created_at').eq('seed_id',seed.id).order('created_at',{ascending:true}),supabase.from('seed_status_history').select('status,created_at').eq('seed_id',seed.id).order('created_at',{ascending:false})]); return {seed,footprints:footprints??[],history:history??[]}; }


export async function getMyFarmerApplication(userId:string){
  if(!supabase) return null;
  const {data,error}=await supabase.from('farmer_applications').select('id,farm_name,description,status,reviewed_at,created_at').eq('user_id',userId).order('created_at',{ascending:false}).limit(1).maybeSingle();
  if(error) throw error;
  return data;
}
export async function applyAsFarmer(userId:string,farmName:string,description:string){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const {data,error}=await supabase.from('farmer_applications').insert({user_id:userId,farm_name:farmName.trim(),description:description.trim()}).select().single();
  if(error) throw error;
  return data;
}
export async function getSeedCodeMasters(){
  if(!supabase) return {taxonomies:[],varieties:[],methods:[],regions:[]};
  const [taxonomies,varieties,methods,regions]=await Promise.all([
    supabase.from('taxonomy_codes').select('*').eq('is_active',true).order('code'),
    supabase.from('variety_codes').select('*').eq('is_active',true).order('code'),
    supabase.from('farming_method_codes').select('*').eq('is_active',true).order('code'),
    supabase.from('region_codes').select('*').eq('is_active',true).order('country_name').order('region_name')
  ]);
  for(const r of [taxonomies,varieties,methods,regions]) if(r.error) throw r.error;
  return {taxonomies:taxonomies.data??[],varieties:varieties.data??[],methods:methods.data??[],regions:regions.data??[]};
}
export async function issueSeed(input:{
  taxonomyCode:string; varietyCode:string; farmingMethodCode:string; regionCode:string; harvestMonth:string;
  seedName:string; cropName:string; varietyName:string; bestBefore?:string|null; nativeLocalTag:boolean;
  description:string; cultivationNotes:string; recommendedSowingSeason:string; notes:string;
}){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const {data,error}=await supabase.rpc('issue_seed',{
    p_taxonomy_code:input.taxonomyCode,p_variety_code:input.varietyCode,p_farming_method_code:input.farmingMethodCode,
    p_region_code:input.regionCode,p_harvest_month:input.harvestMonth,p_seed_name:input.seedName,p_crop_name:input.cropName,
    p_variety_name:input.varietyName,p_best_before:input.bestBefore||undefined,p_native_local_tag:input.nativeLocalTag,
    p_description:input.description,p_cultivation_notes:input.cultivationNotes,
    p_recommended_sowing_season:input.recommendedSowingSeason,p_notes:input.notes
  });
  if(error) throw error;
  return data;
}


export async function getPendingFarmerApplications(){
  if(!supabase) return [];
  const {data,error}=await supabase.from('farmer_applications')
    .select('id,user_id,farm_name,description,status,created_at,profiles!farmer_applications_user_id_fkey(display_name,public_region)')
    .eq('status','pending').order('created_at',{ascending:true});
  if(error) throw error;
  return data??[];
}
export async function reviewFarmerApplication(applicationId:string,approve:boolean){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const {error}=await supabase.rpc('review_farmer_application',{p_application_id:applicationId,p_approve:approve});
  if(error) throw error;
}


export type PublicLocation = {
  id:string;
  owner_user_id:string|null;
  location_type:'farm'|'seed_bank';
  name:string;
  address:string;
  latitude:number|null;
  longitude:number|null;
  description:string;
  opening_hours:string;
  contact_text:string;
  is_published:boolean;
};

export async function getPublicLocations():Promise<PublicLocation[]>{
  if(!supabase) return [];
  const {data,error}=await supabase.from('public_locations')
    .select('id,owner_user_id,location_type,name,address,latitude,longitude,description,opening_hours,contact_text,is_published')
    .eq('is_published',true)
    .order('name');
  if(error) throw error;
  return (data??[]) as PublicLocation[];
}

export async function getPublicLocation(id:string):Promise<PublicLocation|null>{
  if(!supabase) return null;
  const {data,error}=await supabase.from('public_locations')
    .select('id,owner_user_id,location_type,name,address,latitude,longitude,description,opening_hours,contact_text,is_published')
    .eq('id',id).eq('is_published',true).maybeSingle();
  if(error) throw error;
  return data as PublicLocation|null;
}

export function getSeedPublicTarget(seedCode:string){
  const base=(process.env.EXPO_PUBLIC_SEED_PUBLIC_BASE_URL||'').replace(/\/$/,'');
  if(base) return base+'/seed/'+encodeURIComponent(seedCode);
  return 'seedpassport://seed/'+encodeURIComponent(seedCode);
}

export function usingTemporarySeedQrTarget(){
  return !process.env.EXPO_PUBLIC_SEED_PUBLIC_BASE_URL;
}

export async function uploadSeedPhoto(userId:string,uri:string){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const response=await fetch(uri);
  const blob=await response.blob();
  const ext=(blob.type.split('/')[1]||'jpg').replace('jpeg','jpg');
  const path=userId+'/'+Date.now()+'-'+Math.random().toString(36).slice(2)+'.'+ext;
  const {error}=await supabase.storage.from('seed-photos').upload(path,blob,{contentType:blob.type||'image/jpeg',upsert:false});
  if(error) throw error;
  return path;
}

export async function setSeedPhoto(seedId:string,path:string){
  if(!supabase) throw new Error('尚未設定 Supabase');
  const {error}=await supabase.rpc('set_seed_photo',{p_seed_id:seedId,p_path:path});
  if(error) throw error;
}

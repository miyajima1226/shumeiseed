import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { getMyProfile, getPendingFarmerApplications, reviewFarmerApplication } from '@/lib/api';
import { colors } from '@/lib/theme';

export default function AdminFarmers(){
 const {user}=useAuth(); const [profile,setProfile]=useState<any>(null); const [items,setItems]=useState<any[]>([]); const [busy,setBusy]=useState<string|null>(null);
 async function load(){ if(!user)return; const p=await getMyProfile(user.id); setProfile(p); if(p?.role==='admin') setItems(await getPendingFarmerApplications()); }
 useEffect(()=>{ load().catch(e=>Alert.alert('讀取失敗',e.message)); },[user]);
 async function review(id:string,approve:boolean){ try{setBusy(id); await reviewFarmerApplication(id,approve); await load();}catch(e:any){Alert.alert('審核失敗',e.message);}finally{setBusy(null);} }
 return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>合作農家審核</H1><Sub>只有管理員可查看與處理。通過後，該帳號立即取得合作農家角色與自行發行種子的權限。</Sub><RequireAuth>{profile?.role!=='admin'?<Card><Sub>此頁僅限管理員。</Sub></Card>:items.length===0?<Card><Sub>目前沒有待審申請。</Sub></Card>:items.map(x=><Card key={x.id}><View style={s.row}><View style={{flex:1}}><Text style={s.title}>{x.farm_name}</Text><Text style={s.meta}>{x.profiles?.display_name||'使用者'} ・ {x.profiles?.public_region||'未設定地區'}</Text></View><Pill>待審核</Pill></View><Text style={s.body}>{x.description||'未填寫說明'}</Text><Text style={s.meta}>申請時間：{new Date(x.created_at).toLocaleString('zh-TW')}</Text><View style={s.actions}><View style={{flex:1}}><Button title="駁回" secondary disabled={busy===x.id} onPress={()=>review(x.id,false)}/></View><View style={{flex:1}}><Button title="通過認證" disabled={busy===x.id} onPress={()=>review(x.id,true)}/></View></View></Card>)}</RequireAuth></Screen>
}
const s=StyleSheet.create({row:{flexDirection:'row',gap:10,alignItems:'center'},title:{fontSize:20,fontWeight:'900',color:colors.ink},meta:{fontSize:12,color:colors.muted,marginTop:4},body:{color:colors.ink,lineHeight:20},actions:{flexDirection:'row',gap:8}});

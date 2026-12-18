import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { createTransferCode, getMyInventory } from '@/lib/api';
import type { InventorySeed } from '@/lib/types';
import { seedStatuses } from '@/lib/status';
import { colors } from '@/lib/theme';

export default function Inventory(){ const {user}=useAuth(); const [items,setItems]=useState<InventorySeed[]>([]); const [loading,setLoading]=useState(false);
 useEffect(()=>{ if(!user)return; setLoading(true); getMyInventory(user.id).then(setItems).catch(e=>Alert.alert('讀取失敗',e.message)).finally(()=>setLoading(false)); },[user]);
 async function transfer(seed:InventorySeed){ try{ const r=await createTransferCode(seed.id); if(r) Alert.alert('一次性驗證碼',`${r.code}\n有效至 ${new Date(r.expires_at).toLocaleString('zh-TW')}`); }catch(e:any){ Alert.alert('無法產生驗證碼',e.message); } }
 return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>我的庫存</H1><Sub>一個編號代表一包不可拆分的實體種子；只有「未播種」可以轉讓。</Sub><RequireAuth>{loading?<Sub>讀取中…</Sub>:items.length===0?<Card><Sub>目前沒有持有中的種子。</Sub></Card>:items.map(x=><Card key={x.id}><View style={s.row}><View style={{flex:1}}><Text style={s.title}>{x.seed_name||x.variety_name}</Text><Text style={s.code}>{x.seed_code}</Text></View><Pill>{seedStatuses[x.current_status].label}</Pill></View><Text style={s.meta}>取得：{new Date(x.acquired_at).toLocaleDateString('zh-TW')}</Text>{x.current_status==='unplanted'?<Button title="轉讓這包種子" onPress={()=>transfer(x)}/>:<Sub>已開始種植，不可再轉讓。</Sub>}</Card>)}</RequireAuth></Screen> }
const s=StyleSheet.create({row:{flexDirection:'row',justifyContent:'space-between',gap:10,alignItems:'center'},title:{fontSize:19,fontWeight:'900',color:colors.ink},code:{fontSize:11,color:colors.muted,marginTop:3},meta:{fontSize:12,color:colors.muted}});

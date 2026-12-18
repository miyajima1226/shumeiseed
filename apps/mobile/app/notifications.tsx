import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { getNotifications, markNotificationRead } from '@/lib/api';
import type { NotificationItem } from '@/lib/types';
import { colors } from '@/lib/theme';
export default function Notifications(){ const {user}=useAuth(); const [items,setItems]=useState<NotificationItem[]>([]); useEffect(()=>{ if(user)getNotifications(user.id).then(setItems).catch(e=>Alert.alert('讀取失敗',e.message)); },[user]); async function open(n:NotificationItem){ if(!n.read_at){ await markNotificationRead(n.id); setItems(v=>v.map(x=>x.id===n.id?{...x,read_at:new Date().toISOString()}:x)); } }
 return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>通知中心</H1><Sub>種子超過 15 天未更新時，提醒會出現在這裡。</Sub><RequireAuth>{items.length===0?<Card><Sub>目前沒有通知。</Sub></Card>:items.map(n=><Pressable key={n.id} onPress={()=>open(n)}><Card><View style={s.row}><Text style={s.title}>{n.title}</Text>{!n.read_at?<View style={s.dot}/>:null}</View><Text style={s.body}>{n.body}</Text><Text style={s.time}>{new Date(n.created_at).toLocaleString('zh-TW')}</Text></Card></Pressable>)}</RequireAuth></Screen> }
const s=StyleSheet.create({row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},title:{fontWeight:'900',fontSize:17,color:colors.ink},body:{color:colors.ink},time:{fontSize:11,color:colors.muted},dot:{width:9,height:9,borderRadius:5,backgroundColor:colors.red}});

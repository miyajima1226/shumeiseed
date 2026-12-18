import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, Field, H1, Pill, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { applyAsFarmer, getMyFarmerApplication } from '@/lib/api';
import { colors } from '@/lib/theme';

export default function FarmerApplication(){ const {user}=useAuth(); const [current,setCurrent]=useState<any>(null); const [farmName,setFarmName]=useState(''); const [description,setDescription]=useState(''); const [busy,setBusy]=useState(false);
 useEffect(()=>{ if(user)getMyFarmerApplication(user.id).then(setCurrent).catch(e=>Alert.alert('讀取失敗',e.message)); },[user]);
 async function submit(){ if(!user||!farmName.trim()) return; try{setBusy(true); const r=await applyAsFarmer(user.id,farmName,description); setCurrent(r); Alert.alert('已送出','合作農家申請已送交管理員審核。');}catch(e:any){Alert.alert('送出失敗',e.message);}finally{setBusy(false);} }
 return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>合作農家申請</H1><Sub>合作農家需要先經平台認證；通過後即可自行正式發行種子，不必逐包送審。</Sub><RequireAuth>{current?<Card><Text style={s.title}>{current.farm_name}</Text><Pill>{current.status==='pending'?'審核中':current.status==='approved'?'已通過':'未通過'}</Pill><Text style={s.body}>{current.description||'未填寫補充說明'}</Text><Text style={s.meta}>申請時間：{new Date(current.created_at).toLocaleString('zh-TW')}</Text></Card>:<Card><Text style={s.label}>農場／組織名稱 *</Text><Field placeholder="例如：淡水幸福農莊" value={farmName} onChangeText={setFarmName}/><Text style={s.label}>申請說明</Text><Field placeholder="介紹農場、自家採種、農法與合作背景" value={description} onChangeText={setDescription} multiline/><Button title={busy?'送出中…':'送出申請'} onPress={busy?undefined:submit}/></Card>}</RequireAuth></Screen> }
const s=StyleSheet.create({title:{fontSize:20,fontWeight:'900',color:colors.ink},label:{fontWeight:'800',color:colors.ink},body:{color:colors.ink,lineHeight:20},meta:{color:colors.muted,fontSize:12}});

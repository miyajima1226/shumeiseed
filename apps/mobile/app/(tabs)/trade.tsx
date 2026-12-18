import { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, Field, H1, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { acceptTransfer } from '@/lib/api';
import { colors } from '@/lib/theme';
export default function Trade(){ const [code,setCode]=useState(''); const [busy,setBusy]=useState(false); async function receive(){ if(!code.trim()) return; try{ setBusy(true); const r:any=await acceptTransfer(code); Alert.alert('接收完成','種子 '+(r?.seed_code??'')+' 已加入你的庫存。'); setCode(''); }catch(e:any){ Alert.alert('無法接收',e.message); }finally{ setBusy(false); } }
 return <Screen><H1>交易</H1><Sub>平台不做公開媒合；只記錄已談妥的種子所有權轉移。每一次轉讓都使用一次性驗證碼。</Sub><RequireAuth><Card><Text style={s.section}>我要轉讓</Text><Text style={s.body}>從「我的庫存」選擇一包仍為未播種狀態的種子，產生一次性驗證碼。</Text><Button title="開啟我的庫存" icon="file-tray-full-outline" onPress={()=>router.push('/inventory')}/></Card><Card><Text style={s.section}>接收種子</Text><Field placeholder="輸入一次性驗證碼" value={code} onChangeText={t=>setCode(t.toUpperCase())} autoCapitalize="characters"/><Button title={busy?'處理中…':'確認接收'} icon="checkmark-circle-outline" onPress={busy?undefined:receive}/></Card></RequireAuth></Screen> }
const s=StyleSheet.create({section:{fontSize:21,fontWeight:'800',color:colors.ink},body:{color:colors.muted,lineHeight:20}});

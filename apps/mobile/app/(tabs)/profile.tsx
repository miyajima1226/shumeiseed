import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { colors } from '@/lib/theme';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { getMyProfile } from '@/lib/api';

export default function Profile(){
 const {user,signOut}=useAuth();
 const [profile,setProfile]=useState<any>(null);
 useEffect(()=>{ if(user)getMyProfile(user.id).then(setProfile).catch(e=>Alert.alert('讀取失敗',e.message)); },[user]);
 async function logout(){ await signOut(); }
 const isFarmer=profile?.role==='farmer'||profile?.role==='admin';
 return <Screen><H1>我的資料</H1><Sub>公開個人頁與私人身分資料分開管理。</Sub><RequireAuth>
 <Card><View style={s.avatar}><Ionicons name="person" size={34} color={colors.white}/></View><Text style={s.name}>{profile?.display_name||user?.email||'種植者'}</Text><Text style={s.location}>{profile?.public_region||'尚未設定公開地區'}</Text>{isFarmer?<View style={{alignSelf:'center'}}><Pill>合作農家</Pill></View>:null}<Text style={s.bio}>{profile?.bio||'開始記錄你的種子與植物故事。'}</Text><Button title="編輯個人資料" secondary/></Card>
 <Card><Text style={s.section}>我的功能</Text>
 <Menu label="我的庫存" onPress={()=>router.push('/inventory')}/>
 <Menu label="通知中心" onPress={()=>router.push('/notifications')}/>
 <Menu label="種子資料庫" onPress={()=>router.push('/database')}/>
 {isFarmer?<Menu label="發行新種子" onPress={()=>router.push('/issue-seed')}/>:<Menu label="合作農家申請" onPress={()=>router.push('/farmer-application')}/>}
 {profile?.role==='admin'?<Menu label="合作農家審核" onPress={()=>router.push('/admin-farmers')}/>:null}
 <Menu label="隱私與帳號設定"/>
 </Card><Button title="登出" secondary onPress={logout}/></RequireAuth></Screen>
}
function Menu({label,onPress}:{label:string;onPress?:()=>void}){ return <Pressable style={s.item} onPress={onPress}><Text>{label}</Text><Ionicons name="chevron-forward" size={17} color={colors.muted}/></Pressable> }
const s=StyleSheet.create({avatar:{width:72,height:72,borderRadius:36,backgroundColor:colors.brand,alignItems:'center',justifyContent:'center',alignSelf:'center'},name:{fontSize:22,fontWeight:'900',textAlign:'center'},location:{textAlign:'center',color:colors.muted},bio:{textAlign:'center',lineHeight:20},section:{fontSize:18,fontWeight:'900'},item:{paddingVertical:13,borderBottomWidth:1,borderBottomColor:colors.line,flexDirection:'row',justifyContent:'space-between'}});

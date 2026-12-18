import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Card, H1, Pill, Sub } from '@/components/UI';
import { colors, radius } from '@/lib/theme';
import { getPublicFeed } from '@/lib/api';
import type { FeedItem } from '@/lib/types';
import { seedStatuses } from '@/lib/status';

export default function Home(){
 const [items,setItems]=useState<FeedItem[]>([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{ getPublicFeed().then(setItems).catch(e=>Alert.alert('讀取失敗',e.message)).finally(()=>setLoading(false)); },[]);
 return <Screen>
  <View style={s.brand}><View><Text style={s.eyebrow}>SEED PASSPORT</Text><H1>種子履歷</H1></View><Pressable onPress={()=>router.push('/notifications')}><Ionicons name="notifications-outline" size={24} color={colors.brand}/></Pressable></View>
  <Pressable style={s.search} onPress={()=>router.push('/database')}><Ionicons name="search" size={18} color={colors.muted}/><Text style={s.searchText}>搜尋種子、品種、農家或使用者</Text></Pressable>
  <Pressable style={s.scan} onPress={()=>router.push('/scan-qr')}><Ionicons name="qr-code-outline" size={20} color={colors.white}/><Text style={s.scanText}>掃描種子永久 QR</Text></Pressable>
  <View style={s.tabs}><Pill active>探索</Pill><Pill>追蹤中</Pill></View>
  <Sub>{loading?'正在載入…':'公開種植紀錄'}</Sub>
  {items.map(p=>{ const st=seedStatuses[p.status]; return <Card key={p.id}><View style={s.row}><View><Text style={s.user}>{p.user}</Text><Text style={s.meta}>{p.location} ・ {p.time}</Text></View><Pill>追蹤</Pill></View>{p.image?<Image source={{uri:p.image}} style={s.photo}/>:<View style={[s.photo,s.placeholder]}><Ionicons name="leaf-outline" size={44} color={colors.muted}/></View>}<View style={s.row}><Text style={s.title}>{p.title}</Text><View style={[s.status,{borderColor:st.color}]}><View style={[s.dot,{backgroundColor:st.color}]}/><Text style={s.statusText}>{st.label}</Text></View></View><Text style={s.body}>{p.body}</Text><Pressable style={s.seed} onPress={()=>router.push({pathname:'/seed/[id]',params:{id:p.seedId}})}><Ionicons name="leaf-outline" size={17} color={colors.brand}/><View style={{flex:1}}><Text style={s.seedLabel}>種子履歷編號</Text><Text style={s.seedId}>{p.seedId}</Text></View><Ionicons name="chevron-forward" size={18} color={colors.muted}/></Pressable><View style={s.like}><Ionicons name="heart-outline" size={20} color={colors.red}/><Text>{p.likes}</Text></View></Card>})}
 </Screen>
}
const s=StyleSheet.create({brand:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},eyebrow:{fontSize:10,letterSpacing:2,color:colors.muted,fontWeight:'800'},search:{height:48,borderRadius:radius.md,borderWidth:1,borderColor:colors.line,backgroundColor:colors.card,flexDirection:'row',alignItems:'center',gap:9,paddingHorizontal:14},searchText:{color:colors.muted},scan:{height:48,borderRadius:radius.md,backgroundColor:colors.brand,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:9,paddingHorizontal:14},scanText:{color:colors.white,fontWeight:'800'},tabs:{flexDirection:'row',gap:8},row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10},user:{fontWeight:'800',fontSize:15,color:colors.ink},meta:{fontSize:12,color:colors.muted,marginTop:3},photo:{height:240,width:'100%',borderRadius:radius.md,backgroundColor:'#DDD'},placeholder:{alignItems:'center',justifyContent:'center'},title:{fontSize:19,fontWeight:'800',color:colors.ink,flex:1},body:{color:colors.ink,lineHeight:21},seed:{backgroundColor:'#F0ECE5',borderRadius:radius.md,padding:12,flexDirection:'row',alignItems:'center',gap:10},seedLabel:{fontSize:10,color:colors.muted},seedId:{fontSize:12,color:colors.ink,fontWeight:'700'},like:{flexDirection:'row',alignItems:'center',gap:6},status:{flexDirection:'row',alignItems:'center',gap:6,borderWidth:1,borderRadius:999,paddingHorizontal:10,paddingVertical:6},dot:{width:8,height:8,borderRadius:4},statusText:{fontSize:12,fontWeight:'800',color:colors.ink}});

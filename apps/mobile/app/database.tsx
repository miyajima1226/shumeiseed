import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, Field, H1, Pill, Sub } from '@/components/UI';
import { searchSeeds } from '@/lib/api';
import { seedStatuses } from '@/lib/status';
import { colors } from '@/lib/theme';

export default function Database(){ const [query,setQuery]=useState(''); const [items,setItems]=useState<any[]>([]); const [loading,setLoading]=useState(false); useEffect(()=>{ const t=setTimeout(()=>{ setLoading(true); searchSeeds(query).then(setItems).catch(e=>Alert.alert('搜尋失敗',e.message)).finally(()=>setLoading(false)); },250); return()=>clearTimeout(t); },[query]); return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>種子資料庫</H1><Sub>搜尋完整種子編號、品種、作物與公開種子資料。完整 Seed ID 優先以精準識別呈現。</Sub><Field placeholder="搜尋種子履歷編號或關鍵字" value={query} onChangeText={setQuery}/><View style={s.row}><Pill active>種子</Pill><Pill>使用者</Pill><Pill>合作農家</Pill><Pill>貼文</Pill></View>{loading?<Sub>搜尋中…</Sub>:items.length===0?<Card><Sub>尚無符合的正式資料；未連線資料庫時此頁不會顯示 Demo 種子。</Sub></Card>:items.map(x=><Pressable key={x.id} onPress={()=>router.push({pathname:'/seed/[id]',params:{id:x.seed_code}})}><Card><View style={s.between}><View style={{flex:1}}><Text style={s.title}>{x.seed_name||(x.crop_name+'・'+x.variety_name)}</Text><Text style={s.id}>{x.seed_code}</Text></View><Pill>{seedStatuses[x.current_status]?.label||x.current_status}</Pill></View><Text style={s.meta}>{x.native_local_tag?'地方／原生品種 ・ ':''}{x.farming_method_code} ・ {x.region_code}</Text></Card></Pressable>)}</Screen> }
const s=StyleSheet.create({row:{flexDirection:'row',gap:8,flexWrap:'wrap'},between:{flexDirection:'row',gap:10,justifyContent:'space-between',alignItems:'center'},title:{fontSize:20,fontWeight:'900',color:colors.ink},id:{fontSize:12,fontWeight:'700'},meta:{color:colors.muted}});

import { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { getSeedPassport, publicUrl } from '@/lib/api';
import { seedStatuses } from '@/lib/status';
import { colors, radius } from '@/lib/theme';

export default function SeedDetail(){
 const {id}=useLocalSearchParams<{id:string}>();
 const [data,setData]=useState<any>(null);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{ if(!id)return; getSeedPassport(id).then(setData).catch(e=>{ if(!String(e.message).includes('尚未')) Alert.alert('讀取失敗',e.message); }).finally(()=>setLoading(false)); },[id]);
 const seed=data?.seed;
 const photo=seed?.photo_url?publicUrl('seed-photos',seed.photo_url):'';
 return <Screen>
  <Button title="返回" secondary onPress={()=>router.back()}/>
  <H1>種子履歷</H1>
  <Sub>{id}</Sub>
  {loading?<Sub>讀取中…</Sub>:!seed?<Card><Sub>正式資料庫尚未連線，或找不到這組 Seed ID。</Sub></Card>:<>
   <Card>
    {photo?<Image source={{uri:photo}} style={s.photo}/>:null}
    <View style={s.row}><Text style={s.title}>{seed.seed_name||seed.crop_name+'・'+seed.variety_name}</Text><Pill>{seedStatuses[seed.current_status]?.label||seed.current_status}</Pill></View>
    <Text>{seed.taxonomy_code} ・ {seed.farming_method_code}</Text>
    <Text style={s.meta}>採種：{String(seed.harvest_month).slice(0,7)}　｜　保存期限：{seed.best_before||'未設定'}</Text>
    <Text style={s.meta}>發行農家：{seed.profiles?.display_name||'合作農家'}</Text>
    {seed.native_local_tag?<View style={{alignSelf:'flex-start'}}><Pill>原生／地方品種</Pill></View>:null}
    <Text style={s.desc}>{seed.description}</Text>
    {seed.cultivation_notes?<><Text style={s.section}>栽培注意事項</Text><Text style={s.desc}>{seed.cultivation_notes}</Text></>:null}
    {seed.recommended_sowing_season?<Text style={s.meta}>建議播種季節：{seed.recommended_sowing_season}</Text>:null}
    <Button title="顯示永久 QR" secondary onPress={()=>router.push({pathname:'/seed-qr',params:{code:seed.seed_code}})}/>
   </Card>
   <Card><Text style={s.section}>匿名化流通足跡</Text>{data.footprints.length===0?<Sub>尚無轉讓紀錄。</Sub>:data.footprints.map((x:any,i:number)=><Text key={i} style={s.timeline}>{new Date(x.created_at).toLocaleDateString('zh-TW')}　{x.from_region||'未公開地區'} → {x.to_region||'未公開地區'}</Text>)}</Card>
   <Card><Text style={s.section}>生長階段歷史</Text>{data.history.map((x:any,i:number)=><Text key={i} style={s.timeline}>{new Date(x.created_at).toLocaleDateString('zh-TW')}　{seedStatuses[x.status]?.label||x.status}</Text>)}</Card>
  </>}
 </Screen>
}
const s=StyleSheet.create({
 row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:10},
 title:{fontSize:22,fontWeight:'900',flex:1,color:colors.ink},
 meta:{color:colors.muted},
 desc:{lineHeight:20,color:colors.ink},
 section:{fontSize:18,fontWeight:'900',color:colors.ink},
 timeline:{paddingVertical:10,borderBottomWidth:1,borderBottomColor:colors.line},
 photo:{width:'100%',height:230,borderRadius:radius.md,backgroundColor:'#DDD'}
});

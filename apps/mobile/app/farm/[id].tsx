import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { getPublicLocation, type PublicLocation } from '@/lib/api';
import { colors } from '@/lib/theme';

export default function FarmDetail(){
  const {id}=useLocalSearchParams<{id:string}>();
  const [item,setItem]=useState<PublicLocation|null>(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{ if(!id)return; getPublicLocation(id).then(setItem).catch(e=>Alert.alert('讀取失敗',e.message)).finally(()=>setLoading(false)); },[id]);
  async function navigate(){
    if(!item)return;
    const query=encodeURIComponent(item.address);
    const url=Platform.OS==='ios'?'https://maps.apple.com/?q='+query:'https://www.google.com/maps/search/?api=1&query='+query;
    await Linking.openURL(url);
  }
  return <Screen>
    <Button title="返回" secondary onPress={()=>router.back()}/>
    <H1>{item?.name||'合作農家'}</H1>
    {loading?<Sub>讀取中…</Sub>:!item?<Card><Sub>找不到這個公開據點。</Sub></Card>:<>
      <Card>
        <View style={s.top}><Pill>{item.location_type==='farm'?'合作農家':'公用種子庫'}</Pill></View>
        <Text style={s.address}>{item.address}</Text>
        <Text style={s.description}>{item.description}</Text>
        {item.opening_hours?<Text style={s.meta}>{item.opening_hours}</Text>:null}
        {item.contact_text?<Text style={s.meta}>聯絡：{item.contact_text}</Text>:null}
        <Button title="開啟地圖導航" icon="navigate-outline" onPress={navigate}/>
      </Card>
      <Card>
        <Text style={s.section}>公開據點與會員資料分離</Text>
        <Sub>這筆資料是農家主動公開的地圖據點，不會使用或顯示註冊時填寫的私人住址。</Sub>
      </Card>
    </>}
  </Screen>
}
const s=StyleSheet.create({top:{alignSelf:'flex-start'},address:{fontSize:15,fontWeight:'800',color:colors.ink},description:{fontSize:15,lineHeight:22,color:colors.ink},meta:{fontSize:13,color:colors.muted},section:{fontSize:18,fontWeight:'900',color:colors.ink}});

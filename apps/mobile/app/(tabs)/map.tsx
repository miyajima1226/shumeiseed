import { useEffect, useMemo, useState } from 'react';
import { Alert, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { colors, radius } from '@/lib/theme';
import { getPublicLocations, type PublicLocation } from '@/lib/api';

type MappedLocation=PublicLocation & { resolvedLatitude:number|null; resolvedLongitude:number|null };
const DEFAULT_REGION:Region={latitude:25.1676,longitude:121.4450,latitudeDelta:0.12,longitudeDelta:0.12};

export default function MapPage(){
  const [items,setItems]=useState<MappedLocation[]>([]);
  const [filter,setFilter]=useState<'all'|'farm'|'seed_bank'>('all');
  const [selectedId,setSelectedId]=useState<string|null>(null);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{ load().catch(e=>Alert.alert('地圖讀取失敗',e.message)); },[]);

  async function load(){
    setLoading(true);
    const rows=await getPublicLocations();
    let canGeocode=true;
    if(Platform.OS==='android' && rows.some(x=>x.latitude==null||x.longitude==null)){
      const perm=await Location.requestForegroundPermissionsAsync();
      canGeocode=perm.granted;
    }
    const mapped:MappedLocation[]=[];
    for(const row of rows){
      let lat=row.latitude;
      let lng=row.longitude;
      if((lat==null||lng==null) && canGeocode){
        try{
          const result=await Location.geocodeAsync(row.address);
          lat=result[0]?.latitude??null;
          lng=result[0]?.longitude??null;
        }catch{}
      }
      mapped.push({...row,resolvedLatitude:lat,resolvedLongitude:lng});
    }
    setItems(mapped);
    setSelectedId(mapped[0]?.id??null);
    setLoading(false);
  }

  const filtered=useMemo(()=>items.filter(x=>filter==='all'||x.location_type===filter),[items,filter]);
  const selected=filtered.find(x=>x.id===selectedId)??filtered[0]??null;
  const region=selected?.resolvedLatitude!=null&&selected?.resolvedLongitude!=null
    ? {latitude:selected.resolvedLatitude,longitude:selected.resolvedLongitude,latitudeDelta:0.035,longitudeDelta:0.035}
    : DEFAULT_REGION;

  async function navigate(item:MappedLocation){
    const query=encodeURIComponent(item.address);
    const url=Platform.OS==='ios'
      ? 'https://maps.apple.com/?q='+query
      : 'https://www.google.com/maps/search/?api=1&query='+query;
    await Linking.openURL(url);
  }

  return <Screen>
    <H1>地圖</H1>
    <Sub>探索合作農家與公用種子庫。只有農家主動公開的據點才會出現在這裡。</Sub>
    <View style={s.row}>
      <Pressable onPress={()=>setFilter('all')}><Pill active={filter==='all'}>全部</Pill></Pressable>
      <Pressable onPress={()=>setFilter('farm')}><Pill active={filter==='farm'}>合作農家</Pill></Pressable>
      <Pressable onPress={()=>setFilter('seed_bank')}><Pill active={filter==='seed_bank'}>公用種子庫</Pill></Pressable>
    </View>
    {loading?<Card><Sub>正在載入公開據點…</Sub></Card>:
      <MapView style={s.map} initialRegion={region} region={region}>
        {filtered.filter(x=>x.resolvedLatitude!=null&&x.resolvedLongitude!=null).map(item=>
          <Marker
            key={item.id}
            coordinate={{latitude:item.resolvedLatitude!,longitude:item.resolvedLongitude!}}
            title={item.name}
            description={item.address}
            pinColor={colors.brand}
            onPress={()=>setSelectedId(item.id)}
          />
        )}
      </MapView>
    }
    {!loading&&filtered.length===0?<Card><Sub>目前沒有這個類型的公開據點。</Sub></Card>:null}
    {selected?<Card>
      <View style={s.rowBetween}>
        <View style={{flex:1}}>
          <Text style={s.farm}>{selected.name}</Text>
          <Text style={s.addr}>{selected.address}</Text>
        </View>
        <Pill>{selected.location_type==='farm'?'合作農家':'公用種子庫'}</Pill>
      </View>
      <Text style={s.desc}>{selected.description}</Text>
      {selected.opening_hours?<Text style={s.meta}>{selected.opening_hours}</Text>:null}
      {selected.contact_text?<Text style={s.meta}>聯絡：{selected.contact_text}</Text>:null}
      {selected.resolvedLatitude==null?<Sub>目前無法自動解析地圖座標，但仍可使用地址開啟外部導航。</Sub>:null}
      <View style={s.actions}>
        <View style={{flex:1}}><Button title="查看農家頁面" secondary onPress={()=>router.push({pathname:'/farm/[id]',params:{id:selected.id}})}/></View>
        <View style={{flex:1}}><Button title="開啟地圖導航" icon="navigate-outline" onPress={()=>navigate(selected)}/></View>
      </View>
    </Card>:null}
  </Screen>
}
const s=StyleSheet.create({
  row:{flexDirection:'row',gap:8,flexWrap:'wrap'},
  map:{height:420,borderRadius:radius.lg,overflow:'hidden',borderWidth:1,borderColor:colors.line},
  rowBetween:{flexDirection:'row',justifyContent:'space-between',gap:8,alignItems:'flex-start'},
  farm:{fontSize:20,fontWeight:'800',color:colors.ink},
  addr:{fontSize:12,color:colors.muted,marginTop:5},
  desc:{color:colors.ink,lineHeight:20},
  meta:{fontSize:12,color:colors.muted},
  actions:{flexDirection:'row',gap:8}
});

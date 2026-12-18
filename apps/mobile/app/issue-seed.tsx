import { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, Field, H1, Pill, Sub } from '@/components/UI';
import { RequireAuth } from '@/components/RequireAuth';
import { useAuth } from '@/providers/AuthProvider';
import { getMyProfile, getSeedCodeMasters, issueSeed, setSeedPhoto, uploadSeedPhoto } from '@/lib/api';
import { colors, radius } from '@/lib/theme';

export default function IssueSeed(){
 const {user}=useAuth();
 const [profile,setProfile]=useState<any>(null);
 const [masters,setMasters]=useState<any>({taxonomies:[],varieties:[],methods:[],regions:[]});
 const [busy,setBusy]=useState(false);
 const [photoUri,setPhotoUri]=useState<string|null>(null);
 const [taxonomy,setTaxonomy]=useState('');
 const [variety,setVariety]=useState('');
 const [method,setMethod]=useState('');
 const [region,setRegion]=useState('');
 const [harvestMonth,setHarvestMonth]=useState('');
 const [seedName,setSeedName]=useState('');
 const [cropName,setCropName]=useState('');
 const [varietyName,setVarietyName]=useState('');
 const [bestBefore,setBestBefore]=useState('');
 const [description,setDescription]=useState('');
 const [cultivationNotes,setCultivationNotes]=useState('');
 const [recommendedSowingSeason,setRecommendedSowingSeason]=useState('');
 const [notes,setNotes]=useState('');
 const [nativeLocal,setNativeLocal]=useState(false);

 useEffect(()=>{ if(!user)return; Promise.all([getMyProfile(user.id),getSeedCodeMasters()]).then(([p,m])=>{setProfile(p);setMasters(m);}).catch(e=>Alert.alert('讀取失敗',e.message)); },[user]);
 const allowedVarieties=useMemo(()=>masters.varieties.filter((v:any)=>!taxonomy||v.taxonomy_code===taxonomy),[masters,taxonomy]);

 async function choosePhoto(){
   const r=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],allowsEditing:true,quality:.9});
   if(!r.canceled&&r.assets[0]?.uri) setPhotoUri(r.assets[0].uri);
 }

 async function submit(){
  if(!user)return;
  if(!taxonomy||!variety||!method||!region||!harvestMonth||!seedName.trim()||!cropName.trim()||!varietyName.trim()){
    Alert.alert('資料不足','請完成所有種子編碼核心欄位。'); return;
  }
  try{
    setBusy(true);
    const result:any=await issueSeed({
      taxonomyCode:taxonomy,varietyCode:variety,farmingMethodCode:method,regionCode:region,harvestMonth,
      seedName:seedName.trim(),cropName:cropName.trim(),varietyName:varietyName.trim(),bestBefore:bestBefore||null,
      nativeLocalTag:nativeLocal,description,cultivationNotes,recommendedSowingSeason,notes
    });
    const seed=Array.isArray(result)?result[0]:result;
    if(!seed?.id||!seed?.seed_code) throw new Error('Seed ID 建立失敗');
    if(photoUri){
      const path=await uploadSeedPhoto(user.id,photoUri);
      await setSeedPhoto(seed.id,path);
    }
    router.replace({pathname:'/seed-qr',params:{code:seed.seed_code}});
  }catch(e:any){
    Alert.alert('發行失敗',e.message);
  }finally{setBusy(false);}
 }

 const authorized=profile?.role==='farmer'||profile?.role==='admin';

 return <Screen>
  <Button title="返回" secondary onPress={()=>router.back()}/>
  <H1>發行新種子</H1>
  <Sub>正式發行後，所有會構成 Seed ID 的核心欄位永久鎖定。若資料錯誤，只能註銷並重新建立。</Sub>
  <RequireAuth>
   {!authorized?<Card><Sub>此功能僅限已通過認證的合作農家與管理員。</Sub><Button title="申請成為合作農家" onPress={()=>router.push('/farmer-application')}/></Card>:
   <Card>
    <Text style={s.section}>種子基本資料</Text>
    <Pressable style={s.photoBox} onPress={choosePhoto}>
      {photoUri?<Image source={{uri:photoUri}} style={s.photo}/>:<><Ionicons name="camera-outline" size={30} color={colors.brand}/><Text style={s.photoText}>新增種子照片</Text></>}
    </Pressable>
    <Field placeholder="種子名稱 *" value={seedName} onChangeText={setSeedName}/>
    <Field placeholder="作物品項 *" value={cropName} onChangeText={setCropName}/>
    <Field placeholder="品種名稱 *" value={varietyName} onChangeText={setVarietyName}/>
    <Text style={s.label}>大類／科碼 *</Text>
    <Choice items={masters.taxonomies} value={taxonomy} setValue={(v)=>{setTaxonomy(v);setVariety('')}} label={(x:any)=>x.label_zh+' ('+x.code+')'}/>
    <Text style={s.label}>品種簡碼 *</Text>
    <Choice items={allowedVarieties} value={variety} setValue={setVariety} label={(x:any)=>x.variety_name+' ('+x.code+')'}/>
    <Text style={s.label}>農法碼 *</Text>
    <Choice items={masters.methods} value={method} setValue={setMethod} label={(x:any)=>x.label+' ('+x.code+')'}/>
    <Text style={s.label}>國家與地區碼 *</Text>
    <Choice items={masters.regions} value={region} setValue={setRegion} label={(x:any)=>x.country_name+'・'+x.region_name+' ('+x.code+')'}/>
    {masters.taxonomies.length===0?<Sub>代碼主檔目前尚未建立。等正式分類／品種／地區碼表匯入後，這裡會自動出現選項，不需要修改 App。</Sub>:null}
    <Text style={s.label}>採種年月 *</Text>
    <Field placeholder="YYYY-MM-01，例如 2026-12-01" value={harvestMonth} onChangeText={setHarvestMonth}/>
    <Text style={s.label}>保存期限</Text>
    <Field placeholder="YYYY-MM-DD" value={bestBefore} onChangeText={setBestBefore}/>
    <Pressable onPress={()=>setNativeLocal(v=>!v)} style={s.toggle}><Pill active={nativeLocal}>{nativeLocal?'✓ 原生／地方品種':'原生／地方品種'}</Pill></Pressable>
    <Text style={s.label}>品種介紹</Text>
    <Field placeholder="種子與品種介紹" value={description} onChangeText={setDescription} multiline/>
    <Text style={s.label}>栽培注意事項</Text>
    <Field placeholder="例如土壤、水分、日照等注意事項" value={cultivationNotes} onChangeText={setCultivationNotes} multiline/>
    <Text style={s.label}>建議播種季節</Text>
    <Field placeholder="例如：春季、秋季" value={recommendedSowingSeason} onChangeText={setRecommendedSowingSeason}/>
    <Text style={s.label}>備註</Text>
    <Field placeholder="其他備註" value={notes} onChangeText={setNotes} multiline/>
    <Button title={busy?'發行中…':'正式發行 → 產生 Seed ID 與 QR'} disabled={busy||masters.taxonomies.length===0} onPress={submit}/>
   </Card>}
  </RequireAuth>
 </Screen>
}
function Choice({items,value,setValue,label}:{items:any[];value:string;setValue:(v:string)=>void;label:(x:any)=>string}){
 return <View style={s.choices}>{items.map(x=><Pressable key={x.code} onPress={()=>setValue(x.code)}><Pill active={value===x.code}>{label(x)}</Pill></Pressable>)}</View>
}
const s=StyleSheet.create({
 section:{fontSize:20,fontWeight:'900',color:colors.ink},
 label:{fontWeight:'800',color:colors.ink,marginTop:4},
 choices:{flexDirection:'row',flexWrap:'wrap',gap:7},
 toggle:{alignSelf:'flex-start'},
 photoBox:{height:190,borderWidth:1,borderStyle:'dashed',borderColor:colors.brand,borderRadius:radius.lg,alignItems:'center',justifyContent:'center',overflow:'hidden',backgroundColor:'#F7F3EC'},
 photo:{width:'100%',height:'100%'},
 photoText:{fontWeight:'800',color:colors.brand,marginTop:8}
});

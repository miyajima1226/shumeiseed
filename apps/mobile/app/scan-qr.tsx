import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Sub } from '@/components/UI';
import { colors, radius } from '@/lib/theme';

function seedCodeFromQr(data:string){
  const raw=data.trim();
  const passportMatch=raw.match(/\/seed-passport\/([^?#/]+)/i);
  if(passportMatch?.[1]) return decodeURIComponent(passportMatch[1]);
  const urlMatch=raw.match(/\/seed\/([^?#/]+)/i);
  if(urlMatch?.[1]) return decodeURIComponent(urlMatch[1]);
  const schemeMatch=raw.match(/^seedpassport:\/\/seed\/([^?#/]+)/i);
  if(schemeMatch?.[1]) return decodeURIComponent(schemeMatch[1]);
  if(raw.includes('-') && raw.length<160 && !raw.includes(' ')) return raw;
  return null;
}

export default function ScanQr(){
  const [permission,requestPermission]=useCameraPermissions();
  const [locked,setLocked]=useState(false);
  function scanned({data}:{data:string}){
    if(locked)return;
    setLocked(true);
    const code=seedCodeFromQr(data);
    if(!code){
      Alert.alert('不是種子履歷 QR','請掃描本平台產生的種子永久 QR。',[{text:'再試一次',onPress:()=>setLocked(false)}]);
      return;
    }
    router.replace({pathname:'/seed/[id]',params:{id:code}});
  }
  if(!permission) return <Screen><Sub>正在檢查相機權限…</Sub></Screen>;
  if(!permission.granted) return <Screen><Button title="返回" secondary onPress={()=>router.back()}/><H1>掃描種子 QR</H1><Card><Sub>需要相機權限才能掃描種子永久 QR。</Sub><Button title="允許使用相機" onPress={requestPermission}/></Card></Screen>;
  return <View style={s.root}>
    <CameraView style={StyleSheet.absoluteFill} facing="back" barcodeScannerSettings={{barcodeTypes:['qr']}} onBarcodeScanned={locked?undefined:scanned}/>
    <View style={s.overlay}>
      <View style={s.header}><Button title="關閉" secondary onPress={()=>router.back()}/><Text style={s.title}>掃描種子 QR</Text></View>
      <View style={s.frame}/>
      <Text style={s.hint}>將種子包裝上的永久 QR 放進框內。QR 只開啟履歷，不會轉移所有權。</Text>
    </View>
  </View>
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#000'},overlay:{flex:1,padding:24,justifyContent:'space-between',alignItems:'center',paddingTop:70,paddingBottom:70},header:{alignSelf:'stretch',gap:14},title:{fontSize:26,fontWeight:'900',color:'#fff',textAlign:'center'},frame:{width:270,height:270,borderRadius:radius.lg,borderWidth:4,borderColor:'#fff',backgroundColor:'transparent'},hint:{color:'#fff',fontSize:14,lineHeight:20,textAlign:'center',backgroundColor:'#000A',padding:14,borderRadius:radius.md}});

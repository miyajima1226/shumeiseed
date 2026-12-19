import { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import * as Print from 'expo-print';
import QRCode from 'react-native-qrcode-svg';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { getSeedPublicTarget } from '@/lib/api';
import { colors } from '@/lib/theme';

export default function SeedQr(){
  const {code}=useLocalSearchParams<{code:string}>();
  const seedCode=code||'';
  const target=getSeedPublicTarget(seedCode);
  const qrRef=useRef<any>(null);
  const [printing,setPrinting]=useState(false);

  async function printLabel(){
    if(!qrRef.current?.toDataURL) return;
    try{
      setPrinting(true);
      const base64=await new Promise<string>((resolve,reject)=>{
        try{ qrRef.current.toDataURL((data:string)=>resolve(data)); }
        catch(e){ reject(e); }
      });
      const html=`<!doctype html>
      <html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <style>
      @page{margin:12mm}body{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;color:#202020;text-align:center}
      .label{max-width:90mm;margin:0 auto;border:1px solid #d9d4cc;border-radius:18px;padding:12mm}
      .eyebrow{font-size:10px;letter-spacing:.22em;color:#77736d;margin-bottom:5mm}
      img{width:56mm;height:56mm}.code{font-size:12px;font-weight:800;word-break:break-all;margin-top:5mm}
      .url{font-size:8px;color:#77736d;word-break:break-all;margin-top:4mm}.note{font-size:9px;line-height:1.5;color:#77736d;margin-top:5mm}
      </style></head><body><div class="label">
      <div class="eyebrow">SEED PASSPORT</div>
      <img src="data:image/png;base64,${base64}" />
      <div class="code">${seedCode.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</div>
      <div class="url">${target.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</div>
      <div class="note">掃描此 QR 可查看種子永久身分與公開履歷。所有權轉讓必須另外使用一次性驗證碼。</div>
      </div></body></html>`;
      await Print.printAsync({html});
    }catch(e:any){
      Alert.alert('無法列印',e?.message||'請確認裝置與印表機設定。');
    }finally{
      setPrinting(false);
    }
  }

  return <Screen>
    <Button title="返回" secondary onPress={()=>router.back()}/>
    <H1>種子永久 QR</H1>
    <Sub>這個 QR 代表種子的永久身分，只用來開啟公開履歷；所有權轉讓仍必須使用一次性驗證碼。</Sub>
    <Card>
      <View style={s.center}>
        <QRCode
          value={target}
          size={250}
          color={colors.brand}
          backgroundColor="#FFFDF9"
          quietZone={14}
          ecl="M"
          getRef={(ref)=>{qrRef.current=ref}}
        />
        <Text style={s.code}>{seedCode}</Text>
        <Pill>公開履歷 QR</Pill>
      </View>
      <Text style={s.target}>{target}</Text>
      <Button title={printing?'準備列印中…':'一鍵列印 QR 標籤'} icon="print-outline" disabled={printing} onPress={printLabel}/>
      <Button title="開啟這顆種子的履歷" secondary onPress={()=>router.push({pathname:'/seed/[id]',params:{id:seedCode}})}/>
    </Card>
  </Screen>
}
const s=StyleSheet.create({
  center:{alignItems:'center',gap:14},
  code:{fontSize:13,fontWeight:'900',color:colors.ink,textAlign:'center'},
  target:{fontSize:11,color:colors.muted}
});

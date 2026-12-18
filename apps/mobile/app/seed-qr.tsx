import { StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, H1, Pill, Sub } from '@/components/UI';
import { getSeedPublicTarget, usingTemporarySeedQrTarget } from '@/lib/api';
import { colors } from '@/lib/theme';

export default function SeedQr(){
  const {code}=useLocalSearchParams<{code:string}>();
  const seedCode=code||'';
  const target=getSeedPublicTarget(seedCode);
  const temporary=usingTemporarySeedQrTarget();
  return <Screen>
    <Button title="返回" secondary onPress={()=>router.back()}/>
    <H1>種子永久 QR</H1>
    <Sub>這個 QR 代表種子的永久身分，只用來開啟公開履歷；所有權轉讓仍必須使用一次性驗證碼。</Sub>
    <Card>
      <View style={s.center}>
        <QRCode value={target} size={250} color={colors.brand} backgroundColor="#FFFDF9" quietZone={14} ecl="M"/>
        <Text style={s.code}>{seedCode}</Text>
        <Pill>{temporary?'測試 QR':'公開履歷 QR'}</Pill>
      </View>
      {temporary?<Text style={s.warning}>目前尚未設定公開 Web 網址，因此這張 QR 暫時使用 App deep link。可以實機測試，但不要印成永久實體標籤；公開網站上線後會切換成正式 HTTPS 永久網址。</Text>:null}
      <Text style={s.target}>{target}</Text>
      <Button title="開啟這顆種子的履歷" onPress={()=>router.push({pathname:'/seed/[id]',params:{id:seedCode}})}/>
    </Card>
  </Screen>
}
const s=StyleSheet.create({center:{alignItems:'center',gap:14},code:{fontSize:13,fontWeight:'900',color:colors.ink,textAlign:'center'},warning:{fontSize:13,lineHeight:20,color:colors.red,fontWeight:'700'},target:{fontSize:11,color:colors.muted}});

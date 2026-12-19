import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Button, Card, Field, H1, Pill, Sub } from '@/components/UI';
import { colors } from '@/lib/theme';
import { useAuth } from '@/providers/AuthProvider';

export default function AuthScreen(){
  const {signIn,register,resendSignupEmail,configured}=useAuth();
  const [mode,setMode]=useState<'login'|'register'>('login');
  const [busy,setBusy]=useState(false);
  const [verificationEmail,setVerificationEmail]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [displayName,setDisplayName]=useState('');
  const [legalName,setLegalName]=useState('');
  const [phone,setPhone]=useState('');
  const [fullAddress,setFullAddress]=useState('');
  const [publicRegion,setPublicRegion]=useState('');
  const [bio,setBio]=useState('');

  async function submit(){
    if(!configured){ Alert.alert('尚未連接資料庫','Supabase 專案建立後即可啟用正式登入。'); return; }
    if(!email.trim()||password.length<8){ Alert.alert('請檢查資料','請輸入 Email，密碼至少 8 碼。'); return; }
    if(mode==='register'&&(!displayName.trim()||!legalName.trim()||!phone.trim()||!fullAddress.trim()||!publicRegion.trim())){
      Alert.alert('請完成註冊資料','真實姓名、電話、完整住址、公開名稱與公開地區皆為必填。'); return;
    }
    try{
      setBusy(true);
      if(mode==='login'){
        await signIn(email.trim(),password);
        router.back();
      }else{
        const normalized=email.trim().toLowerCase();
        const r=await register({
          email:normalized,password,displayName:displayName.trim(),legalName:legalName.trim(),
          phone:phone.trim(),fullAddress:fullAddress.trim(),publicRegion:publicRegion.trim(),bio:bio.trim()
        });
        if(r.needsEmailVerification){
          setVerificationEmail(normalized);
          setMode('login');
          Alert.alert('驗證信已寄出','請打開 Email 並點擊驗證連結。驗證完成後，回到 App 使用相同 Email 與密碼登入即可完成註冊。');
        }else{
          router.back();
        }
      }
    }catch(e:any){
      Alert.alert('無法完成',e?.message||'請稍後再試');
    }finally{
      setBusy(false);
    }
  }

  async function resend(){
    if(!verificationEmail) return;
    try{
      setBusy(true);
      await resendSignupEmail(verificationEmail);
      Alert.alert('已重新寄送','新的 Email 驗證信已寄出。');
    }catch(e:any){
      Alert.alert('無法重新寄送',e?.message||'請稍後再試');
    }finally{
      setBusy(false);
    }
  }

  return <Screen>
    <Button title="返回" secondary onPress={()=>router.back()}/>
    <H1>帳號</H1>
    <Sub>公開個人頁與真實身分資料分開保存；完整地址、電話與真實姓名不會公開。</Sub>
    {verificationEmail?<Card>
      <Text style={s.section}>等待 Email 驗證</Text>
      <Text style={s.private}>驗證信已寄到 {verificationEmail}。點擊信件中的驗證連結後，再回到 App 登入。</Text>
      <Button title={busy?'寄送中…':'重寄驗證信'} secondary disabled={busy} onPress={resend}/>
    </Card>:null}
    <View style={s.tabs}>
      <Pill active={mode==='login'}><Text onPress={()=>setMode('login')} style={mode==='login'?s.activeText:undefined}>登入</Text></Pill>
      <Pill active={mode==='register'}><Text onPress={()=>setMode('register')} style={mode==='register'?s.activeText:undefined}>註冊</Text></Pill>
    </View>
    <Card>
      <Text style={s.label}>Email</Text>
      <Field placeholder="name@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"/>
      <Text style={s.label}>密碼</Text>
      <Field placeholder="至少 8 碼" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none"/>
      {mode==='register'?<>
        <Text style={s.verify}>建立帳號後，系統會寄送 Email 驗證信；點擊驗證連結前不會建立登入 session。</Text>
        <Text style={s.section}>公開資料</Text>
        <Text style={s.label}>顯示名稱／暱稱 *</Text>
        <Field placeholder="公開顯示名稱" value={displayName} onChangeText={setDisplayName}/>
        <Text style={s.label}>公開所在地區 *</Text>
        <Field placeholder="例如：新北市淡水區" value={publicRegion} onChangeText={setPublicRegion}/>
        <Text style={s.label}>個人簡介</Text>
        <Field placeholder="介紹你的種植生活" value={bio} onChangeText={setBio} multiline/>
        <Text style={s.section}>私人資料</Text>
        <Text style={s.private}>以下僅本人與管理員可查看。</Text>
        <Text style={s.label}>真實姓名 *</Text>
        <Field placeholder="真實姓名" value={legalName} onChangeText={setLegalName}/>
        <Text style={s.label}>電話 *</Text>
        <Field placeholder="聯絡電話" value={phone} onChangeText={setPhone}/>
        <Text style={s.label}>完整住址 *</Text>
        <Field placeholder="完整住址" value={fullAddress} onChangeText={setFullAddress} multiline/>
      </>:null}
      <Button title={busy?'處理中…':mode==='login'?'登入':'建立帳號並寄送驗證信'} disabled={busy} onPress={submit}/>
    </Card>
  </Screen>
}
const s=StyleSheet.create({
  tabs:{flexDirection:'row',gap:8},
  activeText:{color:'#fff'},
  label:{fontWeight:'800',color:colors.ink},
  section:{fontSize:18,fontWeight:'900',marginTop:8,color:colors.ink},
  private:{fontSize:12,lineHeight:18,color:colors.muted},
  verify:{fontSize:12,lineHeight:18,color:colors.brand,fontWeight:'700'}
});

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/lib/theme';

const tabs = [
  ['index','首頁','home'],['activity','活動','calendar'],['trade','交易','swap-horizontal'],['create','新增紀錄','add-circle'],['map','地圖','location'],['profile','我的資料','person']
] as const;
export default function TabLayout(){
 return <Tabs screenOptions={{headerShown:false,tabBarStyle:{height:78,paddingTop:9,paddingBottom:12,backgroundColor:colors.brand,borderTopWidth:0},tabBarActiveTintColor:'#111',tabBarInactiveTintColor:'#FFF',tabBarLabelStyle:{fontSize:10,fontWeight:'700'}}}>
  {tabs.map(([name,title,icon])=><Tabs.Screen key={name} name={name} options={{title,tabBarIcon:({focused})=> <Ionicons name={icon as any} size={22} color={focused?'#111':'#FFF'} style={focused?{backgroundColor:'#F4EFE7',padding:8,borderRadius:999,marginTop:-8}:undefined}/>}}/>)}
 </Tabs>
}

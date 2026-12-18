import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card, H1, Pill, Sub, Button } from '@/components/UI';
import { getActivities } from '@/lib/api';
import { colors } from '@/lib/theme';
export default function Activity(){ const [items,setItems]=useState<any[]>([]); useEffect(()=>{ getActivities().then(setItems).catch(e=>Alert.alert('讀取失敗',e.message)); },[]); return <Screen><H1>活動</H1><Sub>近期活動、平台公告與相關新聞。合作農家的投稿需由管理員審核後公開。</Sub><View style={s.row}><Pill active>即將舉辦</Pill><Pill>進行中</Pill><Pill>已結束</Pill></View>{items.map(a=><Card key={a.id}><View style={s.rowBetween}><Pill>{a.kind}</Pill><Text style={s.date}>{a.date}</Text></View><Text style={s.title}>{a.title}</Text>{a.place?<Text style={s.place}>{a.place}</Text>:null}<Text style={s.body}>{a.text}</Text><Button title="查看詳情" secondary/></Card>)}</Screen> }
const s=StyleSheet.create({row:{flexDirection:'row',gap:8,flexWrap:'wrap'},rowBetween:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},date:{color:colors.muted,fontSize:12},title:{fontSize:21,fontWeight:'800',color:colors.ink},place:{fontWeight:'700',color:colors.brand},body:{color:colors.muted,lineHeight:20}});

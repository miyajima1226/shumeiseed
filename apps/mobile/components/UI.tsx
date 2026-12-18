import { PropsWithChildren, ReactNode } from 'react';
import { KeyboardTypeOptions, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '@/lib/theme';

export function H1({children}:PropsWithChildren){ return <Text style={s.h1}>{children}</Text> }
export function Sub({children}:PropsWithChildren){ return <Text style={s.sub}>{children}</Text> }
export function Card({children}:PropsWithChildren){ return <View style={s.card}>{children}</View> }
export function Pill({children, active=false}:{children:ReactNode;active?:boolean}){ return <View style={[s.pill,active&&s.pillActive]}><Text style={[s.pillText,active&&s.pillTextActive]}>{children}</Text></View> }
export function Button({title,icon,onPress,secondary=false,disabled=false}:{title:string;icon?:keyof typeof Ionicons.glyphMap;onPress?:()=>void;secondary?:boolean;disabled?:boolean}){ return <Pressable disabled={disabled} onPress={onPress} style={[s.button,secondary&&s.secondary,disabled&&s.disabled]}>{icon&&<Ionicons name={icon} size={18} color={secondary?colors.brand:colors.white}/>}<Text style={[s.buttonText,secondary&&{color:colors.brand}]}>{title}</Text></Pressable> }
export function Field({placeholder,value,onChangeText,multiline=false,secureTextEntry=false,keyboardType='default',autoCapitalize='sentences'}:{placeholder:string;value?:string;onChangeText?:(t:string)=>void;multiline?:boolean;secureTextEntry?:boolean;keyboardType?:KeyboardTypeOptions;autoCapitalize?:'none'|'sentences'|'words'|'characters'}){ return <TextInput placeholder={placeholder} value={value} onChangeText={onChangeText} multiline={multiline} secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize={autoCapitalize} style={[s.field,multiline&&{minHeight:110,textAlignVertical:'top'}]} placeholderTextColor="#9A958D"/> }

const s=StyleSheet.create({
 h1:{fontSize:30,fontWeight:'800',color:colors.ink}, sub:{fontSize:14,lineHeight:20,color:colors.muted},
 card:{backgroundColor:colors.card,borderRadius:radius.lg,padding:16,borderWidth:1,borderColor:colors.line,gap:10},
 pill:{paddingHorizontal:12,paddingVertical:8,borderRadius:radius.pill,backgroundColor:'#ECE7DF'}, pillActive:{backgroundColor:colors.brand}, pillText:{fontSize:13,color:colors.ink,fontWeight:'700'}, pillTextActive:{color:colors.white},
 button:{minHeight:50,borderRadius:radius.md,backgroundColor:colors.brand,alignItems:'center',justifyContent:'center',flexDirection:'row',gap:8,paddingHorizontal:16}, secondary:{backgroundColor:'#EEE9E2'}, disabled:{opacity:.45}, buttonText:{color:colors.white,fontWeight:'800',fontSize:15},
 field:{borderWidth:1,borderColor:colors.line,backgroundColor:'#FAF8F4',borderRadius:radius.md,paddingHorizontal:14,paddingVertical:13,fontSize:15,color:colors.ink}
});

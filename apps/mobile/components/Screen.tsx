import { PropsWithChildren } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/lib/theme';

export function Screen({ children, contentStyle }: PropsWithChildren<{contentStyle?: ViewStyle}>) {
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={[styles.content, contentStyle]}>{children}</ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe:{flex:1,backgroundColor:colors.bg}, content:{padding:18,paddingBottom:120,gap:14} });

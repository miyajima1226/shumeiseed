import { PropsWithChildren } from 'react';
import { router } from 'expo-router';
import { Card, Button, Sub } from '@/components/UI';
import { useAuth } from '@/providers/AuthProvider';

export function RequireAuth({children,message='登入後即可使用此功能。'}:PropsWithChildren<{message?:string}>){
  const {user,configured}=useAuth();
  if(user) return <>{children}</>;
  return <Card><Sub>{configured?message:'目前尚未連接正式資料庫；公開內容可先瀏覽。'}</Sub><Button title="登入／註冊" onPress={()=>router.push('/auth')}/></Card>;
}

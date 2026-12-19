import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import type { RegisterPayload } from '@/lib/types';
import { clearPendingRegistration, readPendingRegistration, savePendingRegistration } from '@/lib/pending-registration';

type AuthContextValue={
  session:Session|null; user:User|null; loading:boolean; configured:boolean;
  signIn:(email:string,password:string)=>Promise<void>;
  register:(payload:RegisterPayload)=>Promise<{needsEmailVerification:boolean}>;
  resendSignupEmail:(email:string)=>Promise<void>;
  signOut:()=>Promise<void>;
};
const AuthContext=createContext<AuthContextValue|null>(null);

async function completePendingProfile(userId:string){
  if(!supabase) return;
  const pending=await readPendingRegistration();
  if(!pending) return;
  const { error:profileError }=await supabase.from('profiles').update({display_name:pending.displayName,bio:pending.bio,public_region:pending.publicRegion,updated_at:new Date().toISOString()}).eq('id',userId);
  if(profileError) throw profileError;
  const { error:privateError }=await supabase.from('private_profiles').update({legal_name:pending.legalName,phone:pending.phone,full_address:pending.fullAddress,updated_at:new Date().toISOString()}).eq('user_id',userId);
  if(privateError) throw privateError;
  await clearPendingRegistration();
}

export function AuthProvider({children}:PropsWithChildren){
  const [session,setSession]=useState<Session|null>(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    if(!supabase){ setLoading(false); return; }
    supabase.auth.getSession().then(async ({data})=>{ setSession(data.session); if(data.session) await completePendingProfile(data.session.user.id).catch(()=>{}); setLoading(false); });
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>{ setSession(next); if(next) setTimeout(()=>completePendingProfile(next.user.id).catch(()=>{}),0); });
    return ()=>subscription.unsubscribe();
  },[]);
  const signIn=useCallback(async(email:string,password:string)=>{ if(!supabase) throw new Error('尚未設定 Supabase'); const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) throw error; },[]);
  const register=useCallback(async(payload:RegisterPayload)=>{ if(!supabase) throw new Error('尚未設定 Supabase'); await savePendingRegistration(payload); const {data,error}=await supabase.auth.signUp({email:payload.email,password:payload.password,options:{data:{display_name:payload.displayName}}}); if(error) throw error; if(data.session) await completePendingProfile(data.user!.id); return {needsEmailVerification:!data.session}; },[]);
  const resendSignupEmail=useCallback(async(email:string)=>{ if(!supabase) throw new Error('尚未設定 Supabase'); const {error}=await supabase.auth.resend({type:'signup',email:email.trim()}); if(error) throw error; },[]);
  const signOut=useCallback(async()=>{ if(!supabase) return; const {error}=await supabase.auth.signOut(); if(error) throw error; },[]);
  const value=useMemo(()=>({session,user:session?.user??null,loading,configured:Boolean(supabase),signIn,register,resendSignupEmail,signOut}),[session,loading,signIn,register,resendSignupEmail,signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){ const v=useContext(AuthContext); if(!v) throw new Error('useAuth must be used within AuthProvider'); return v; }

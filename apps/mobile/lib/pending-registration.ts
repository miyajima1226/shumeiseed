import * as SecureStore from 'expo-secure-store';
import type { RegisterPayload } from '@/lib/types';

const KEY='seed-passport.pending-registration.v1';
export async function savePendingRegistration(payload:RegisterPayload){
  const safe={displayName:payload.displayName,legalName:payload.legalName,phone:payload.phone,fullAddress:payload.fullAddress,publicRegion:payload.publicRegion,bio:payload.bio};
  await SecureStore.setItemAsync(KEY,JSON.stringify(safe));
}
export async function readPendingRegistration(){
  const raw=await SecureStore.getItemAsync(KEY);
  return raw?JSON.parse(raw) as Omit<RegisterPayload,'email'|'password'>:null;
}
export async function clearPendingRegistration(){ await SecureStore.deleteItemAsync(KEY); }

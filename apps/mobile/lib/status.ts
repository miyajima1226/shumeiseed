import { colors } from '@/lib/theme';

export type SeedStatus = 'unplanted'|'sown'|'germinated'|'growing'|'flowering_fruiting'|'harvested'|'failed'|'tracking_ended';

export const seedStatuses: Record<SeedStatus,{label:string;color:string;icon:string}> = {
  unplanted:{label:'未播種',color:'#9C9488',icon:'ellipse-outline'},
  sown:{label:'已播種',color:'#7C7368',icon:'water-outline'},
  germinated:{label:'發芽',color:'#7A8F73',icon:'leaf-outline'},
  growing:{label:'生長中',color:'#68836F',icon:'leaf'},
  flowering_fruiting:{label:'開花／結果',color:'#C79A49',icon:'flower-outline'},
  harvested:{label:'收成完成',color:'#8B6E4B',icon:'basket-outline'},
  failed:{label:'種植失敗',color:colors.red,icon:'close-circle-outline'},
  tracking_ended:{label:'追蹤結束',color:'#6E8598',icon:'checkmark-done-outline'}
};

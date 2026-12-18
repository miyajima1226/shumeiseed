export const feed = [
  {
    id: '1', user: '山間小農', location: '苗栗・三灣', time: '3 小時前',
    title: '番茄發芽第12天', body: '今天終於看到第一批嫩芽，準備下週移盆。',
    seedId: '茄科-TM01-ORG-JP-KY-2609-0412', status: 'germinated', likes: 128,
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '2', user: '都市陽台農夫', location: '台北・中山區', time: '1 天前',
    title: '羅勒生長中', body: '天氣變暖後長好快，葉子越來越大了！',
    seedId: '唇形科-BS02-ORG-IT-TW-2503-0321', status: 'growing', likes: 96,
    image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=1200&q=80'
  }
] as const;

export const activities = [
  { id:'1', kind:'即將舉辦', title:'秋季種子交換日', date:'2026/10/18', place:'台中・合作農園', text:'帶上家中珍藏的種子，交換彼此的故事與希望。' },
  { id:'2', kind:'平台公告', title:'合作農家招募說明會', date:'2026/10/05', place:'台北・市民農園教室', text:'邀請有志於友善耕作的農友加入。' },
  { id:'3', kind:'相關新聞', title:'一顆種子的旅程：從農地到餐桌', date:'2026/09/20', place:'', text:'記錄在地小農如何透過種子保存延續作物多樣性。' }
];

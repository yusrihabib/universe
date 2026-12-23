export interface FurnitureItem {
  id: string;
  name: string;
  emoji: string;
  coinCost: number; // Koin Cinta ONLY (keeps money economy balanced!)
  desc: string;
  partnerComment: string;
  roomSpot: 'ruang_tamu' | 'ruang_makan' | 'kamar' | 'dapur';
  pos3d: [number, number, number];
  color: string;
  bonusText: string;
}

export const FURNITURE_CATALOG: FurnitureItem[] = [
  {
    id: 'sofa_awan',
    name: 'Sofa Awan Krem',
    emoji: '🛋️',
    coinCost: 25,
    desc: 'Sofa empuk untuk ngobrol sore sepulang kerja.',
    partnerComment: 'Lucu banget warnanya! Pas banget di pojok ruang tamu, ayo ambil!',
    roomSpot: 'ruang_tamu',
    pos3d: [-1.7, 0, 1.3],
    color: '#F4DFC8',
    bonusText: 'Obrolan sore terasa lebih nyaman (LELAH -2/hari)',
  },
  {
    id: 'meja_makan',
    name: 'Meja Makan Jati',
    emoji: '🪑',
    coinCost: 30,
    desc: 'Akhirnya tidak makan lesehan di lantai lagi.',
    partnerComment: 'Setuju banget! Biar sayur asemnya disajikan rapi di meja.',
    roomSpot: 'ruang_makan',
    pos3d: [1.5, 0, 1.35],
    color: '#B87B4B',
    bonusText: 'Makan bersama makin hangat (PERCAYA +1 saat masak)',
  },
  {
    id: 'karpet_bulat',
    name: 'Karpet Rajut Hangat',
    emoji: '🧶',
    coinCost: 20,
    desc: 'Karpet lembut untuk duduk santai di tengah ruangan.',
    partnerComment: 'Bikin rumah kontrakan langsung berasa rumah impian, yuk!',
    roomSpot: 'ruang_tamu',
    pos3d: [-0.2, 0.02, 0.8],
    color: '#EAB7B2',
    bonusText: 'Mempercantik ruang keluarga',
  },
  {
    id: 'rak_tanaman',
    name: 'Rak Tanaman Sudut',
    emoji: '🪴',
    coinCost: 20,
    desc: 'Rak kayu isi pot hijau kecil rekomendasi Pak Budi.',
    partnerComment: 'Hijau-hijau begini bikin adem mata habis kerja. Sepakat!',
    roomSpot: 'ruang_tamu',
    pos3d: [-2.7, 0, -0.4],
    color: '#7FA065',
    bonusText: 'Suasana rumah segar (KESAL cepat reda)',
  },
  {
    id: 'lampu_bintang',
    name: 'Lampu Berdiri Hangat',
    emoji: '💡',
    coinCost: 25,
    desc: 'Lampu kuning temaram buat ngobrol malam hari.',
    partnerComment: 'Cahayanya hangat banget! Nanti Bu Mimin pasti komen lagi lampunya nyala, haha.',
    roomSpot: 'kamar',
    pos3d: [-2.6, 0, -2.2],
    color: '#F6D77A',
    bonusText: 'Pencahayaan malam makin romantis',
  },
  {
    id: 'tv_kayu',
    name: 'TV & Rak Kayu Pak Darto',
    emoji: '📺',
    coinCost: 35,
    desc: 'Meja TV buatan Pak Darto—siap kalau nanti punya PS5!',
    partnerComment: 'Boleh banget, jadi malam Minggu bisa nonton film bareng di rumah.',
    roomSpot: 'ruang_tamu',
    pos3d: [-1.7, 0, -0.35],
    color: '#8E6240',
    bonusText: 'Hiburan akhir pekan di rumah (RINDU -3)',
  },
  {
    id: 'lemari_baju',
    name: 'Lemari Kayu Minimalis',
    emoji: '🚪',
    coinCost: 30,
    desc: 'Koper-koper akhirnya bisa dirapikan ke dalam lemari.',
    partnerComment: 'Alhamdulillah, baju kerja jadi nggak kusut di koper lagi!',
    roomSpot: 'kamar',
    pos3d: [0.3, 0, -2.55],
    color: '#C7956D',
    bonusText: 'Kamar tidur rapi & nyaman',
  },
  {
    id: 'kursi_goyang',
    name: 'Kursi Goyang Santai',
    emoji: '🪑',
    coinCost: 40,
    desc: 'Kursi goyang kayu jati untuk melepas lelah sambil minum teh.',
    partnerComment: 'Enak banget buat santai sore. Ayo sepakat beli!',
    roomSpot: 'ruang_tamu',
    pos3d: [2.5, 0, 0.2],
    color: '#A56A43',
    bonusText: 'LELAH berkurang ekstra saat istirahat',
  },
];

export const FURNITURE_MAP = Object.fromEntries(FURNITURE_CATALOG.map((f) => [f.id, f]));

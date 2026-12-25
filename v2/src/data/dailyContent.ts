import type { MissionItem, Role } from '../types/game';

export interface AfterWorkVariation {
  id: string;
  condition: 'baik' | 'buruk' | 'kesal' | 'hujan' | 'gajian' | 'umum';
  lines: Array<{ speaker: 'suami' | 'istri'; text: string }>;
  hint?: string;
  choices: Array<{
    label: string;
    reply: string;
    lelahDelta?: number;
    kesalPartnerDelta?: number;
    rinduBothDelta?: number;
    percayaPartnerDelta?: number;
    moneyDelta?: number;
  }>;
}

export const AFTER_WORK_VARIATIONS: AfterWorkVariation[] = [
  {
    id: 'aw_baik_1',
    condition: 'baik',
    lines: [
      { speaker: 'istri', text: 'Eh, {SUAMI} udah pulang. Gimana kerjanya?' },
      { speaker: 'suami', text: 'Alhamdulillah, laporan hari ini dipuji Pak Bos.' },
      { speaker: 'istri', text: 'Wah! Pantesan senyum dari pager. Sok mandi, {ISTRI} siapin makan.' },
    ],
    choices: [
      { label: 'Peluk sebentar: "Berkah doa kamu juga."', reply: 'Ih bisa aja. Udah sana mandi dulu, bau jalanan!', rinduBothDelta: -10, percayaPartnerDelta: 4 },
      { label: 'Ceritakan detail kejadian serunya di kantor', reply: 'Keren banget! Bulan depan pasti dilirik naik jabatan nih.', percayaPartnerDelta: 5, lelahDelta: -5 },
    ],
  },
  {
    id: 'aw_baik_2',
    condition: 'baik',
    lines: [
      { speaker: 'istri', text: 'Kok hari ini pulangnya lebih ceria, {SUAMI}?' },
      { speaker: 'suami', text: 'Rekan kantor tadi iri lihat bekal dari rumah.' },
      { speaker: 'istri', text: 'Serius? Besok mau dibawain menu apa lagi?' },
    ],
    choices: [
      { label: 'Sayur asem atau apa pun masakanmu pasti habis', reply: 'Oke, besok bangun pagi lagi deh demi pujian!', rinduBothDelta: -8, kesalPartnerDelta: -5 },
      { label: 'Bawa martabak buat cemilan malam ini (Rp25.000)', reply: 'Wah kesukaan! Pas banget buat nemenin ngobrol malam.', moneyDelta: -25000, kesalPartnerDelta: -12, rinduBothDelta: -10 },
    ],
  },
  {
    id: 'aw_baik_3',
    condition: 'baik',
    lines: [
      { speaker: 'suami', text: 'Assalamualaikum... rumah wangi banget sore ini.' },
      { speaker: 'istri', text: 'Waalaikumsalam! Lagi semangat beres-beres sambil denger radio.' },
    ],
    choices: [
      { label: 'Bantu rapikan piring & ruang tamu', reply: 'Makasih udah bantuin, padahal baru pulang kerja.', percayaPartnerDelta: 5, kesalPartnerDelta: -8, lelahDelta: 4 },
      { label: 'Duduk ngobrol sambil minum teh hangat', reply: 'Nah gitu dong, istirahat dulu lima menit.', lelahDelta: -8, rinduBothDelta: -6 },
    ],
  },
  {
    id: 'aw_baik_4',
    condition: 'baik',
    lines: [
      { speaker: 'istri', text: 'Tadi Bu Sari mampir, katanya kalian makin kelihatan akur.' },
      { speaker: 'suami', text: 'Emang akur kan? Kecuali kalau rebutan selimut.' },
    ],
    choices: [
      { label: 'Tertawa: "Malam ini selimutnya tak bagi adil."', reply: 'Awas ya kalau jam dua pagi ditarik lagi!', rinduBothDelta: -8 },
      { label: 'Ajak jalan sore sebentar keliling Sunnyvale', reply: 'Ayo! Sekalian beli gorengan di depan.', lelahDelta: -4, rinduBothDelta: -10 },
    ],
  },
  {
    id: 'aw_buruk_1',
    condition: 'buruk',
    lines: [
      { speaker: 'istri', text: 'Gimana kerjanya hari ini?' },
      { speaker: 'suami', text: 'Biasa.' },
      { speaker: 'istri', text: '"Biasa"-nya kamu mah kalau lagi nggak biasa.' },
    ],
    choices: [
      { label: 'Cerita jujur soal masalah kantor hari ini', reply: 'Makasih udah mau cerita. Sini duduk, nggak usah dipendam sendiri.', percayaPartnerDelta: 6, lelahDelta: -8 },
      { label: '"Nggak apa-apa, cuma capek dikit."', reply: 'Ya udah... tapi kalau ada apa-apa bilang ya.', kesalPartnerDelta: 5 },
      { label: '"Mandi dulu ya, nanti habis makan cerita."', reply: 'Oke, nanti ditagih lho pas mau tidur.', lelahDelta: -5, percayaPartnerDelta: 2 },
    ],
  },
  {
    id: 'aw_buruk_2',
    condition: 'buruk',
    lines: [
      { speaker: 'suami', text: 'Hari ini kepala rasanya mau meledak, kerjaan numpuk semua.' },
      { speaker: 'istri', text: 'Sini lepas tasnya. Mau minum teh hangat dulu?' },
    ],
    choices: [
      { label: 'Terima tehnya & bilang terima kasih', reply: 'Rumah kan tempat buat naruh capek. Santai dulu ya.', lelahDelta: -10, rinduBothDelta: -8 },
      { label: 'Mengeluh panjang sambil nada tinggi', reply: 'Iya ngerti capek, tapi jangan ikut jutek ke rumah dong...', kesalPartnerDelta: 10, lelahDelta: -4 },
    ],
  },
  {
    id: 'aw_buruk_3',
    condition: 'buruk',
    lines: [
      { speaker: 'istri', text: 'Wajahnya kok lesu banget? Kena omel bos lagi?' },
      { speaker: 'suami', text: 'Bukan bos, rekan kerja bikin drama kecil di rapat.' },
    ],
    choices: [
      { label: 'Curhat santai sampai lega', reply: 'Sabar ya, yang penting kamu udah kerja jujur.', percayaPartnerDelta: 5, lelahDelta: -6 },
      { label: 'Alihkan topik: "Kamu sendiri hari ini gimana?"', reply: 'Alhamdulillah lancar, senang kamu masih sempat nanya.', rinduBothDelta: -8, percayaPartnerDelta: 4 },
    ],
  },
  {
    id: 'aw_buruk_4',
    condition: 'buruk',
    lines: [
      { speaker: 'suami', text: 'Jalan desa tadi becek banget, badan pegal semua.' },
      { speaker: 'istri', text: 'Mau dipijitin pundaknya sebentar habis mandi?' },
    ],
    choices: [
      { label: 'Mau banget! Nanti gantian pijitin kamu ya', reply: 'Deal! Gantian sepuluh menit masing-masing.', lelahDelta: -12, rinduBothDelta: -10 },
      { label: 'Nggak usah, kamu juga pasti capek', reply: 'Manis banget sih perhatiannya.', percayaPartnerDelta: 4, lelahDelta: -5 },
    ],
  },
  {
    id: 'aw_kesal_1',
    condition: 'kesal',
    lines: [
      { speaker: 'suami', text: 'Assalamualaikum...' },
      { speaker: 'istri', text: 'Waalaikumsalam. Makan ada di meja.' },
      { speaker: 'suami', text: 'Kamu kenapa?' },
      { speaker: 'istri', text: 'Nggak apa-apa.' },
    ],
    hint: 'Petunjuk: Pasangan sedang memendam kesal. Dengarkan pelan-pelan atau bawakan makanan kesukaannya.',
    choices: [
      { label: 'Duduk di sebelahnya: "Cerita dong, aku salah apa hari ini?"', reply: 'Akhirnya nanya baik-baik... tadi tuh aku cuma pengen diperhatiin aja.', kesalPartnerDelta: -15, percayaPartnerDelta: 5 },
      { label: 'Keluarkan martabak/camilan kesukaan (Rp25.000)', reply: '...tahu aja cara bikin luluh. Makasih ya.', moneyDelta: -25000, kesalPartnerDelta: -18, rinduBothDelta: -6 },
      { label: '"Ya udah kalau nggak apa-apa."', reply: '(Hening panjang sampai malam...)', kesalPartnerDelta: 10 },
    ],
  },
  {
    id: 'aw_kesal_2',
    condition: 'kesal',
    lines: [
      { speaker: 'suami', text: 'Chat aku tadi siang kok cuma dibaca doang?' },
      { speaker: 'istri', text: 'Tadi juga kamu kemarin balasnya singkat banget.' },
    ],
    hint: 'Petunjuk: Rindu & kesal mulai menumpuk karena kurang komunikasi di jam kerja.',
    choices: [
      { label: 'Minta maaf dengan tulus: "Maaf ya, besok aku lebih perhatian."', reply: 'Iya, aku juga minta maaf tadi agak sensitif.', kesalPartnerDelta: -18, percayaPartnerDelta: 5 },
      { label: 'Bela diri: "Kan aku lagi kerja!"', reply: 'Semua orang juga kerja kok...', kesalPartnerDelta: 12 },
    ],
  },
  {
    id: 'aw_hujan_1',
    condition: 'hujan',
    lines: [
      { speaker: 'istri', text: 'Hujannya deras banget! Baju kamu basah kuyup tuh!' },
      { speaker: 'suami', text: 'Jas hujannya lupa masukin jok motor tadi pagi.' },
    ],
    choices: [
      { label: 'Cepat mandi air hangat lalu minum teh bareng', reply: 'Jangan sampai masuk angin ya, besok masih kerja.', lelahDelta: -8, rinduBothDelta: -8 },
      { label: 'Bercanda: "Yang penting hatinya tetap hangat."', reply: 'Gombal mulu padahal udah menggigil!', kesalPartnerDelta: -6, rinduBothDelta: -10 },
    ],
  },
  {
    id: 'aw_hujan_2',
    condition: 'hujan',
    lines: [
      { speaker: 'suami', text: 'Hujan sore gini paling enak makan yang berkuah hangat ya.' },
      { speaker: 'istri', text: 'Setuju! Suara hujannya bikin rumah berasa makin tenang.' },
    ],
    choices: [
      { label: 'Duduk di dekat jendela sambil ngobrol soal rencana rumah', reply: 'Pelan-pelan ya, nanti rumah ini makin nyaman.', percayaPartnerDelta: 5, rinduBothDelta: -8 },
      { label: 'Beli bakso hangat lewat depan rumah (Rp20.000)', reply: 'Wah pas banget hujan-hujan makan bakso!', moneyDelta: -20000, lelahDelta: -8, rinduBothDelta: -10 },
    ],
  },
  {
    id: 'aw_gajian_1',
    condition: 'gajian',
    lines: [
      { speaker: 'suami', text: 'Hore! Hari gajian akhirnya datang juga!' },
      { speaker: 'istri', text: 'Alhamdulillah! Jangan lupa sisihkan buat tagihan Hari 29 ya.' },
    ],
    choices: [
      { label: 'Siap! Kita langsung cek Buku Kas & atur amplop', reply: 'Keren, makin rapi keuangan kita tiap bulan!', percayaPartnerDelta: 8 },
      { label: 'Rayakan dengan makan enak kecil-kecilan (Rp40.000)', reply: 'Sekali sebulan boleh lah ya, biar semangat kerja lagi!', moneyDelta: -40000, rinduBothDelta: -12, lelahDelta: -8 },
    ],
  },
  {
    id: 'aw_umum_1',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Tadi Pak Budi lewat, titip salam katanya kebunnya lagi subur.' },
      { speaker: 'suami', text: 'Warga di sini ramah-ramah banget ya, nggak kayak di kota.' },
    ],
    choices: [
      { label: 'Setuju, bersyukur banget kita pindah ke Sunnyvale', reply: 'Iya, rasanya kayak punya keluarga besar baru.', rinduBothDelta: -6, percayaPartnerDelta: 3 },
      { label: 'Kapan-kapan akhir pekan kita mampir ke rumah Pak Budi', reply: 'Ayo! Sekalian bawa camilan buat beliau.', percayaPartnerDelta: 4 },
    ],
  },
  {
    id: 'aw_umum_2',
    condition: 'umum',
    lines: [
      { speaker: 'suami', text: 'Lampu ruang tamu kemarin agak kedip-kedip ya?' },
      { speaker: 'istri', text: 'Iya sedikit, tapi masih terang kok. Belum perlu ganti.' },
    ],
    choices: [
      { label: 'Cek sebentar sekalian rapikan kabel biar aman', reply: 'Sigap banget sih, makasih ya.', percayaPartnerDelta: 4, lelahDelta: 3 },
      { label: 'Catat dulu di daftar belanja bulan depan', reply: 'Sip, biar nggak mendadak keluar uang.', percayaPartnerDelta: 3 },
    ],
  },
  {
    id: 'aw_umum_3',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Kamu sadar nggak, foto nikah di dinding bikin rumah ini beda banget?' },
      { speaker: 'suami', text: 'Beda gimana? Makin kelihatan ganteng akunya?' },
    ],
    choices: [
      { label: 'Maksudnya bikin makin semangat pulang setiap sore', reply: 'Aww, kalau ngomong gini terus makin betah deh.', rinduBothDelta: -10, percayaPartnerDelta: 4 },
      { label: 'Bercanda: "Masih agak miring dikit nggak tuh?"', reply: 'Ih jangan mulai lagi ah! Hahaha.', kesalPartnerDelta: -5, rinduBothDelta: -6 },
    ],
  },
  {
    id: 'aw_umum_4',
    condition: 'umum',
    lines: [
      { speaker: 'suami', text: 'Tadi di jalan lihat kucing oren tidur di atas motor orang.' },
      { speaker: 'istri', text: 'Lucu banget! Kapan-kapan kalau rumah udah mapan enak kali ya punya kucing.' },
    ],
    choices: [
      { label: 'Nanti kalau tabungan aman kita pertimbangkan ya!', reply: 'Yey! Namanya harus yang unik nanti.', rinduBothDelta: -6, percayaPartnerDelta: 3 },
      { label: 'Sekarang aja udah rame sama ayam Pak Budi yang suka mampir', reply: 'Hahaha bener juga, belum-belum udah ada tamu berbulu.', kesalPartnerDelta: -5 },
    ],
  },
  {
    id: 'aw_umum_5',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Cucian hari ini udah dilipat semua, tinggal masukin lemari.' },
      { speaker: 'suami', text: 'Rajin banget sih! Padahal tadi sama-sama sibuk.' },
    ],
    choices: [
      { label: 'Bantu angkat & bereskan bersama', reply: 'Kalau dikerjain berdua langsung kelar dalam lima menit!', lelahDelta: 2, percayaPartnerDelta: 5, kesalPartnerDelta: -6 },
      { label: 'Beri pijatan bahu singkat sebagai ucapan terima kasih', reply: 'Wah enak banget, makasih ya!', rinduBothDelta: -8, kesalPartnerDelta: -8 },
    ],
  },
  {
    id: 'aw_umum_6',
    condition: 'umum',
    lines: [
      { speaker: 'suami', text: 'Hari ini di grup WA Warga Sunnyvale rame bahas apa lagi?' },
      { speaker: 'istri', text: 'Biasa, Bu Mimin update harga cabai sampai kabar angin sore.' },
    ],
    choices: [
      { label: 'Tertawa: "Grup WA desa lebih cepat dari berita TV."', reply: 'Tapi kalau ada yang butuh bantuan, mereka juga paling cepat!', rinduBothDelta: -5 },
      { label: 'Buka HP sebentar buat balas biar akrab sama warga', reply: 'Biar nggak dikira sombong ya.', percayaPartnerDelta: 2 },
    ],
  },
  {
    id: 'aw_umum_7',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Malam ini nggak usah begadang ya, besok bangun Subuh bareng.' },
      { speaker: 'suami', text: 'Siap! Habis makan kita ngobrol sebentar lalu tidur.' },
    ],
    choices: [
      { label: 'Setuju, kesehatan kita berdua yang paling penting', reply: 'Senang denger kamu nurut soal jam tidur.', lelahDelta: -8, percayaPartnerDelta: 4 },
      { label: 'Minta 15 menit buat ngobrolin rencana akhir pekan', reply: 'Boleh! Mau ke pasar pagi atau santai di rumah?', rinduBothDelta: -7 },
    ],
  },
  {
    id: 'aw_umum_8',
    condition: 'umum',
    lines: [
      { speaker: 'suami', text: 'Neng, kalau dipikir-pikir, kita udah lewatin banyak hal sejak hari pertama.' },
      { speaker: 'istri', text: 'Padahal waktu itu buka pintu kontrakan aja macet ya.' },
    ],
    choices: [
      { label: 'Genggam tangannya: "Yang penting selalu bareng."', reply: 'Selalu bareng ya, susah maupun senang.', rinduBothDelta: -12, percayaPartnerDelta: 6 },
      { label: 'Bercanda: "Sekarang pintunya lancar, dompetnya yang kadang macet."', reply: 'Hahaha jujur banget! Yuk makin semangat nabung.', kesalPartnerDelta: -6 },
    ],
  },
  {
    id: 'aw_umum_9',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Tadi Raka chat, katanya titip salam buat kamu.' },
      { speaker: 'suami', text: 'Pasti mau curhat soal Nina lagi tuh anak.' },
    ],
    choices: [
      { label: 'Doakan mereka cepat nyusul kita ya', reply: 'Aamiin, cocok banget padahal mereka berdua!', rinduBothDelta: -5 },
      { label: 'Ajak Raka & Nina mampir kapan-kapan', reply: 'Boleh! Nanti kita masakin nasi liwet.', percayaPartnerDelta: 3 },
    ],
  },
  {
    id: 'aw_umum_10',
    condition: 'umum',
    lines: [
      { speaker: 'suami', text: 'Kamu ada pengen makanan tertentu minggu ini nggak?' },
      { speaker: 'istri', text: 'Pengen karedok pedas sama kerupuk, kayaknya segar banget!' },
    ],
    choices: [
      { label: 'Catat! Besok kita bikin karedok di cobek bareng', reply: 'Asyik! Aku bagian ngulek kencurnya ya.', rinduBothDelta: -8, kesalPartnerDelta: -6 },
      { label: 'Beli camilan kecil dulu buat malam ini (Rp15.000)', reply: 'Makasih perhatiannya!', moneyDelta: -15000, rinduBothDelta: -8 },
    ],
  },
  {
    id: 'aw_umum_11',
    condition: 'umum',
    lines: [
      { speaker: 'istri', text: 'Menurutmu rumah ini enaknya nanti kita tambahin furnitur apa lagi?' },
      { speaker: 'suami', text: 'Yang jelas harus kita pilih berdua dulu biar sama-sama sreg.' },
    ],
    choices: [
      { label: 'Yuk kumpulin Koin Cinta dari misi biar bisa belanja di Pak Darto!', reply: 'Setuju! Nggak ganggu uang tabungan bulanan juga.', percayaPartnerDelta: 5 },
      { label: 'Yang penting rapi dan bersih dulu udah nyaman kok', reply: 'Betul, sederhana tapi hangat.', lelahDelta: -4, percayaPartnerDelta: 3 },
    ],
  },
];

export interface WeekendActivity {
  id: string;
  title: string;
  emoji: string;
  desc: string;
  cost: number;
  lelahDelta: number;
  rinduDelta: number;
  percayaDelta: number;
  kesalDelta: number;
  npcBonusAll?: number;
  resultText: string;
}

export const WEEKEND_ACTIVITIES: WeekendActivity[] = [
  {
    id: 'wk_pasar',
    title: 'Belanja di Pasar Pagi Sunnyvale',
    emoji: '🧺',
    desc: 'Jalan pagi berdua beli sayuran segar & jajanan pasar tradisional.',
    cost: 20000,
    lelahDelta: 4,
    rinduDelta: -12,
    percayaDelta: 4,
    kesalDelta: -6,
    npcBonusAll: 2,
    resultText: 'Pulang membawa keranjang penuh sayur segar dan kue lapis. Pagi akhir pekan terasa hangat sekali!',
  },
  {
    id: 'wk_bakti',
    title: 'Ikut Kerja Bakti Warga RT',
    emoji: '🧹',
    desc: 'Bersih-bersih selokan & jalan desa bareng Pak Budi, Pak Darto, dan warga.',
    cost: 0,
    lelahDelta: 10,
    rinduDelta: -4,
    percayaDelta: 4,
    kesalDelta: -4,
    npcBonusAll: 6,
    resultText: 'Badan agak pegal, tapi warga makin akrab dan Bu Sari membagikan es teh manis dingin untuk semua!',
  },
  {
    id: 'wk_jalan',
    title: 'Jalan-Jalan Santai di Taman & Danau',
    emoji: '🌿',
    desc: 'Duduk santai di bangku taman sambil ngobrol tanpa memikirkan pekerjaan.',
    cost: 15000,
    lelahDelta: -15,
    rinduDelta: -16,
    percayaDelta: 6,
    kesalDelta: -12,
    resultText: 'Angin sore di tepi danau menghapus lelah seminggu penuh. Kalian berdua pulang dengan senyum lebar.',
  },
  {
    id: 'wk_istirahat',
    title: 'Santai Total di Rumah Berdua',
    emoji: '🛏️',
    desc: 'Tidur siang, dengar Radio Rumah, dan bersih-bersih santai tanpa buru-buru.',
    cost: 0,
    lelahDelta: -25,
    rinduDelta: -10,
    percayaDelta: 3,
    kesalDelta: -10,
    resultText: 'Energi pulih penuh! Kadang akhir pekan terbaik memang cukup di rumah saja berdua.',
  },
];

export const ROLE_DUTY_SUMMARY: Record<Role, { label: string; badge: string; focus: string; exclusives: string }> = {
  suami: {
    label: 'Peran Suami',
    badge: 'Tugas Suami',
    focus: 'Fokus utama: karier & nafkah, cek motor & antar-jemput, angkat galon/cek listrik & pintu, mengabari istri tepat waktu, serta bantu jaga warga.',
    exclusives: 'Item karakter pilihan Suami: Kemeja Dasi, Baju Koko, Peci, Topi, rambut Pendek.',
  },
  istri: {
    label: 'Peran Istri',
    badge: 'Tugas Istri',
    focus: 'Fokus utama: karier (sebelum punya anak), siapkan sarapan & bekal, masak 7 resep Sunda, cek stok dapur & buku kas, rapikan rumah, serta silaturahmi warga.',
    exclusives: 'Item karakter pilihan Istri: Hijab (Segi Empat/Pashmina/Bergo), Gaun, Tunik Batik, Sepatu Flat, Jepit Bunga, rambut Panjang/Kepang/Cepol.',
  },
};

export function createDailyMissions(day: number, role: Role = 'suami'): MissionItem[] {
  const suamiPool: Array<Omit<MissionItem, 'claimed' | 'progress'>> = [
    {
      id: `d_sarapan_suami_motor_${day}`,
      scope: 'harian',
      roleOnly: 'suami',
      actionLabel: 'Panaskan Motor',
      title: 'Cek Motor & Antar-Jemput',
      desc: 'Panaskan motor pagi hari, cek bensin, & pamitan hangat sebelum berangkat kerja.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_tepat_suami_kerja_${day}`,
      scope: 'harian',
      roleOnly: 'suami',
      title: 'Fokus Nafkah & Kerja Tepat Waktu',
      desc: 'Selesaikan aktivitas kerja utama (atau kegiatan akhir pekan) hari ini tanpa bolos.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_chat_suami_kabar_${day}`,
      scope: 'harian',
      roleOnly: 'suami',
      actionLabel: 'Kabari Istri',
      title: 'Kabari Istri & Obrolan Pulang',
      desc: 'Kirim kabar di WA Sunny atau ajak istri ngobrol pulang kerja biar tidak kesal.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_suami_galon_${day}`,
      scope: 'harian',
      roleOnly: 'suami',
      actionLabel: 'Angkat Galon',
      title: 'Angkat Galon & Cek Listrik/Pintu',
      desc: 'Tugas fisik Suami di rumah: ganti galon air, cek token listrik, & kunci pintu malam.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_warga_suami_tetangga_${day}`,
      scope: 'harian',
      roleOnly: 'suami',
      actionLabel: 'Hampiri Tetangga',
      title: 'Sapa Tetangga (Pak Darto/Pak Budi/Raka)',
      desc: 'Jaga keakraban bapak-bapak & warga desa lewat WA atau jalan langsung keliling desa.',
      target: 1,
      rewardCoins: 10,
    },
  ];

  const istriPool: Array<Omit<MissionItem, 'claimed' | 'progress'>> = [
    {
      id: `d_sarapan_istri_bekal_${day}`,
      scope: 'harian',
      roleOnly: 'istri',
      actionLabel: 'Siapkan Bekal',
      title: 'Siapkan Sarapan & Bekal Kerja',
      desc: 'Siapkan sarapan pagi hangat & kotak bekal sebelum memulai aktivitas hari ini.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_masak_istri_sunda_${day}`,
      scope: 'harian',
      roleOnly: 'istri',
      actionLabel: 'Buka Dapur & Masak',
      title: 'Masak Hidangan Sunda',
      desc: 'Masak 1 resep Sunda (Karedok / Sayur Asem / Nasi Liwet, dll.) di menu Masak 7.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_istri_dapur_${day}`,
      scope: 'harian',
      roleOnly: 'istri',
      actionLabel: 'Cek Dapur & Kas',
      title: 'Cek Stok Dapur & Buku Kas',
      desc: 'Cek sisa beras, gas, & catatan belanja harian agar anggaran bulanan tetap aman.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_istri_rapi_${day}`,
      scope: 'harian',
      roleOnly: 'istri',
      actionLabel: 'Rapikan Rumah',
      title: 'Rapikan Rumah & Lipat Cucian',
      desc: 'Bereskan ruang tamu & lipat jemuran agar rumah kontrakan selalu nyaman & wangi.',
      target: 1,
      rewardCoins: 10,
    },
    {
      id: `d_warga_istri_silaturahmi_${day}`,
      scope: 'harian',
      roleOnly: 'istri',
      actionLabel: 'Hampiri Warga',
      title: 'Silaturahmi Ibu-Ibu & Grup WA',
      desc: 'Sapa Bu Sari, Bu Ratna, Nina, atau balas obrolan hangat di grup WA Sunnyvale.',
      target: 1,
      rewardCoins: 10,
    },
  ];

  const pool = role === 'istri' ? istriPool : suamiPool;
  const start = (day - 1) % pool.length;
  const picked = [0, 1, 2].map((i) => pool[(start + i) % pool.length]);
  return picked.map((m) => ({ ...m, progress: 0, claimed: false, partnerClaimed: false }));
}

export function createWeeklyMissions(week: number, role: Role = 'suami'): MissionItem[] {
  const recipeRewards = ['pepes_ikan_mas', 'nasi_liwet', 'ayam_lengkuas'];
  if (role === 'istri') {
    return [
      {
        id: `w_masak_istri_${week}`,
        scope: 'mingguan',
        roleOnly: 'istri',
        title: '3 Resep Sunda Andalan Istri',
        desc: 'Masak 3 hidangan Sunda lezat untuk meja makan minggu ini.',
        target: 3,
        progress: 0,
        rewardCoins: 15,
        rewardRecipeId: recipeRewards[(week - 1) % recipeRewards.length],
        claimed: false,
      },
      {
        id: `w_kerja_istri_${week}`,
        scope: 'mingguan',
        roleOnly: 'istri',
        title: 'Karier & Rumah Seimbang (5 Hari)',
        desc: 'Jalani 5 hari kerja (sebelum punya anak) sambil tetap menjaga kehangatan rumah.',
        target: 5,
        progress: 0,
        rewardMoney: 25000,
        claimed: false,
      },
      {
        id: `w_weekend_istri_${week}`,
        scope: 'mingguan',
        roleOnly: 'berdua',
        title: 'Akhir Pekan Hangat Berdua',
        desc: 'Belanja pasar pagi atau jalan santai akhir pekan bersama suami.',
        target: 1,
        progress: 0,
        rewardMoney: 25000,
        claimed: false,
      },
    ];
  }

  return [
    {
      id: `w_kerja_suami_${week}`,
      scope: 'mingguan',
      roleOnly: 'suami',
      title: '5 Hari Kerja Penuh (Tulang Punggung)',
      desc: 'Selesaikan 5 hari kerja penuh tanpa bolos untuk menopang ekonomi rumah tangga.',
      target: 5,
      progress: 0,
      rewardMoney: 25000,
      rewardRecipeId: recipeRewards[(week - 1) % recipeRewards.length],
      claimed: false,
    },
    {
      id: `w_masak_suami_siaga_${week}`,
      scope: 'mingguan',
      roleOnly: 'suami',
      title: 'Suami Siaga Bantu di Rumah',
      desc: 'Bantu angkat galon, cek motor, atau ikut masak bersama istri 3 kali minggu ini.',
      target: 3,
      progress: 0,
      rewardCoins: 15,
      claimed: false,
    },
    {
      id: `w_weekend_suami_${week}`,
      scope: 'mingguan',
      roleOnly: 'berdua',
      title: 'Kerja Bakti / Quality Time Akhir Pekan',
      desc: 'Ikut kerja bakti warga atau ajak istri jalan-jalan akhir pekan.',
      target: 1,
      progress: 0,
      rewardMoney: 25000,
      claimed: false,
    },
  ];
}

export function createMonthlyMissions(month: number, role: Role = 'suami'): MissionItem[] {
  if (role === 'istri') {
    return [
      {
        id: `m_tagihan_istri_${month}`,
        scope: 'bulanan',
        roleOnly: 'istri',
        title: 'Bendahara Rumah Tangga Hebat',
        desc: 'Atur amplop kas & lunasi tagihan bulanan Hari 29 tanpa menunggak.',
        target: 1,
        progress: 0,
        rewardMoney: 100000,
        rewardCoins: 20,
        claimed: false,
      },
      {
        id: `m_harmonis_istri_${month}`,
        scope: 'bulanan',
        roleOnly: 'istri',
        title: 'Penjaga Kehangatan Rumah',
        desc: 'Selesaikan 2 adegan cerita atau konflik rumah tangga dengan sabar & jujur.',
        target: 2,
        progress: 0,
        rewardCoins: 25,
        claimed: false,
      },
    ];
  }

  return [
    {
      id: `m_tagihan_suami_${month}`,
      scope: 'bulanan',
      roleOnly: 'suami',
      title: 'Kewajiban & Tagihan Lunas Tepat Waktu',
      desc: 'Pastikan tagihan bulanan Hari 29 (listrik, air, iuran) lunas tanpa menunggak.',
      target: 1,
      progress: 0,
      rewardMoney: 100000,
      rewardCoins: 20,
      claimed: false,
    },
    {
      id: `m_harmonis_suami_${month}`,
      scope: 'bulanan',
      roleOnly: 'suami',
      title: 'Kepala Keluarga Bijak & Terbuka',
      desc: 'Selesaikan 2 adegan cerita atau drama dengan jujur tanpa menyembunyikan masalah.',
      target: 2,
      progress: 0,
      rewardCoins: 25,
      claimed: false,
    },
  ];
}

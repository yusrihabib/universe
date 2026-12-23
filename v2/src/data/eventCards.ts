import type { ActiveScene, SaveState } from '../types/game';
import { fillVars } from './chapters';

export interface EventCardDef {
  id: string;
  num: number;
  title: string;
  isCost?: boolean;  // [BIAYA]: only after first payday, monthly cap Rp150.000
  isDrama?: boolean; // [DRAMA]: max 1 big drama per 3 days
  oncePerSeason?: boolean;
  canTrigger: (s: SaveState) => boolean;
  build: (s: SaveState) => ActiveScene;
}

const isWeekend = (day: number) => (day - 1) % 7 >= 5;
const isWeekday = (day: number) => (day - 1) % 7 < 5;
const isFriday = (day: number) => (day - 1) % 7 === 4;
const isSunday = (day: number) => (day - 1) % 7 === 6;

export const EVENT_CARDS_SEASON_1: EventCardDef[] = [
  {
    id: 'card_1',
    num: 1,
    title: 'Bapak Mampir',
    canTrigger: (s) => isWeekend(s.day) && s.chapter < 6,
    build: (s) => ({
      id: 'card_1',
      cardId: 'card_1',
      kind: 'card',
      title: 'Kartu Kejadian · Bapak Mampir',
      subtitle: 'Akhir pekan · Depan pintu',
      chooser: 'berdua',
      lines: [
        { speaker: 'Narasi', text: 'Bapak mertua tiba-tiba berdiri di depan pintu. Rumah sedang berantakan!', tone: 'narasi' },
        { speaker: 'Bapak', text: 'Bapak cuma lewat.' },
        { speaker: s.istri.name, text: 'Lewat dari mana? Rumahnya dua jam dari sini.', tone: 'bisik' },
      ],
      choices: [
        { id: '1', label: 'Sambut apa adanya', sub: '(*) PERCAYA keduanya +5', isDefault: true },
        { id: '2', label: 'Tahan di teras, beres-beres kilat', sub: 'LELAH keduanya +10' },
        { id: '3', label: 'Sembunyikan cucian di kamar', sub: 'Bapak minta numpang salat di kamar · KESAL istri +5, lalu tertawa' },
      ],
    }),
  },
  {
    id: 'card_2',
    num: 2,
    title: 'Token Habis',
    isCost: true,
    canTrigger: (s) => s.day >= 27 && s.house.stove,
    build: (s) => ({
      id: 'card_2',
      cardId: 'card_2',
      kind: 'card',
      title: 'Kartu Kejadian · Token Habis',
      subtitle: 'Malam hari · Wajan masih mendesis',
      chooser: 'suami',
      lines: [
        { speaker: 'Narasi', text: 'Tiba-tiba gelap! Lampu padam saat wajan di dapur masih mendesis.', tone: 'narasi' },
        { speaker: s.istri.name, text: 'A, tokennya kapan terakhir diisi?' },
        { speaker: s.suami.name, text: 'Yang bunyi tit-tit itu token? Aa kira jangkrik.' },
      ],
      choices: [
        { id: '1', label: 'Beli token listrik sekarang (Rp20.000)', sub: 'UANG -20.000 · Lampu langsung menyala', cost: 20000 },
        { id: '2', label: 'Lanjut masak pakai senter HP berdua', sub: 'Agak ribet tapi seru · RINDU keduanya -10' },
        { id: '3', label: '"Kan Neng yang di rumah."', sub: 'KESAL istri +15' },
      ],
    }),
  },
  {
    id: 'card_3',
    num: 3,
    title: 'Sepupu Pinjam Motor',
    canTrigger: (s) => isFriday(s.day),
    build: (s) => ({
      id: 'card_3',
      cardId: 'card_3',
      kind: 'card',
      title: 'Kartu Kejadian · Sepupu Pinjam Motor',
      subtitle: 'Hari Jumat · Pesan WA masuk',
      chooser: 'suami',
      lines: [
        { speaker: 'Sepupu (WA)', text: 'A, pinjam motor semalam. Bensin aman.', tone: 'wa' },
        { speaker: s.istri.name, text: 'Aman itu penuh atau aman itu ikhlas?' },
      ],
      choices: [
        { id: '1', label: 'Pinjamkan saja', sub: 'Hubungan Mamah +5 · Besok berangkat naik angkot' },
        { id: '2', label: 'Pinjamkan sampai jam 9 malam', sub: 'Kembali jam 11, bensin tinggal garis merah' },
        { id: '3', label: 'Tolak dengan alasan jujur', sub: 'PERCAYA istri +5' },
      ],
    }),
  },
  {
    id: 'card_4',
    num: 4,
    title: 'Kondangan Ketiga',
    isCost: true,
    canTrigger: (s) => isWeekend(s.day) && s.day >= 27,
    build: (s) => ({
      id: 'card_4',
      cardId: 'card_4',
      kind: 'card',
      title: 'Kartu Kejadian · Kondangan Ketiga',
      subtitle: 'Akhir pekan · Undangan lagi',
      chooser: 'berdua',
      lines: [
        { speaker: s.istri.name, text: 'Ini undangan ketiga bulan ini.' },
        { speaker: s.suami.name, text: 'Yang nikah siapa?' },
        { speaker: s.istri.name, text: 'Temannya teman Aa.' },
      ],
      choices: [
        { id: '1', label: 'Datang, isi amplop Rp50.000', sub: 'UANG -50.000 · Tidak perlu masak hari ini', cost: 50000 },
        { id: '2', label: 'Titip amplop Rp25.000', sub: '(*) UANG -25.000', isDefault: true, cost: 25000 },
        { id: '3', label: 'Kirim doa lewat WA saja', sub: 'KESAL suami +5 · Bu Mimin komentar soal prasmanan di grup!' },
      ],
    }),
  },
  {
    id: 'card_5',
    num: 5,
    title: 'Mantan Nge-like',
    isDrama: true,
    canTrigger: (s) => s.suami.emotions.percaya < 75 || s.istri.emotions.percaya < 75,
    build: (s) => ({
      id: 'card_5',
      cardId: 'card_5',
      kind: 'card',
      title: 'Kartu Kejadian · Mantan Nge-like',
      subtitle: 'Drama Kecil · Notifikasi media sosial',
      chooser: 'suami',
      isDrama: true,
      lines: [
        { speaker: s.istri.name, text: 'A, ini siapa? Nge-like foto Aa tahun 2019.' },
        { speaker: s.suami.name, text: 'Teman lama.' },
        { speaker: s.istri.name, text: 'Jam dua pagi, A. Teman lama kok begadang?' },
      ],
      choices: [
        { id: '1', label: '"Mantan Aa. Nggak pernah chat, Neng boleh lihat."', sub: 'PERCAYA istri +10, KESAL istri +5' },
        { id: '2', label: '"Nggak tahu, kepencet kali."', sub: 'PERCAYA istri -10' },
        { id: '3', label: '"Neng juga ngapain buka foto 2019?"', sub: 'KESAL istri +20' },
      ],
    }),
  },
  {
    id: 'card_6',
    num: 6,
    title: 'Motor Mogok',
    isCost: true,
    canTrigger: (s) => isWeekday(s.day) && s.day >= 27,
    build: (s) => ({
      id: 'card_6',
      cardId: 'card_6',
      kind: 'card',
      title: 'Kartu Kejadian · Motor Mogok',
      subtitle: 'Pagi hari kerja · Depan bengkel',
      chooser: 'suami',
      lines: [
        { speaker: s.suami.name, text: 'Kemarin masih bagus.' },
        { speaker: 'Pak Darto', text: 'Semua motor juga bagus kemarin.' },
      ],
      choices: [
        { id: '1', label: 'Servis di Pak Darto (Rp35.000)', sub: 'UANG -35.000 · Pak Darto +5', cost: 35000 },
        { id: '2', label: 'Dorong sampai kantor', sub: 'LELAH suami +20 · Tercatat telat masuk kerja' },
        { id: '3', label: 'Nebeng Raka', sub: 'Raka +5 · Tiba tepat waktu!' },
      ],
    }),
  },
  {
    id: 'card_7',
    num: 7,
    title: 'Arisan Menang',
    oncePerSeason: true,
    canTrigger: (s) => s.chapter >= 4 && s.day >= 48,
    build: (s) => ({
      id: 'card_7',
      cardId: 'card_7',
      kind: 'card',
      title: 'Kartu Kejadian · Arisan Menang!',
      subtitle: 'Arisan warga Sunnyvale · +Rp300.000',
      chooser: 'istri',
      lines: [
        { speaker: 'Bu Ratna', text: fillVars('Yang keluar... {ISTRI}!', s) },
        { speaker: 'Bu Mimin', text: 'Wah, bisa traktir nih.' },
        { speaker: s.istri.name, text: 'Belum juga dipegang, Bu.' },
        { speaker: 'Narasi', text: 'Uang arisan sebesar Rp300.000 masuk ke tanganmu!', tone: 'narasi' },
      ],
      choices: [
        { id: '1', label: 'Bilang ke suami, masukkan tabungan', sub: 'UANG +300.000 · PERCAYA suami +5' },
        { id: '2', label: 'Beli gorengan untuk warga (Rp25.000)', sub: 'UANG +275.000 · Hubungan semua warga +10' },
        { id: '3', label: 'Simpan sendiri dulu', sub: 'UANG +300.000 · Akan muncul balasannya di Kartu 19!' },
      ],
    }),
  },
  {
    id: 'card_8',
    num: 8,
    title: 'Gas Habis',
    isCost: true,
    canTrigger: (s) => s.day >= 28 && s.house.stove,
    build: (s) => ({
      id: 'card_8',
      cardId: 'card_8',
      kind: 'card',
      title: 'Kartu Kejadian · Gas Habis',
      subtitle: 'Dapur · Ayam baru setengah matang',
      chooser: 'suami',
      lines: [
        { speaker: 'Narasi', text: 'Api kompor tiba-tiba padam padahal ayam baru setengah matang.', tone: 'narasi' },
        { speaker: s.istri.name, text: 'A, gasnya habis.' },
        { speaker: s.suami.name, text: 'Ayamnya gimana?' },
        { speaker: s.istri.name, text: 'Ayamnya juga bingung.' },
      ],
      choices: [
        { id: '1', label: 'Beli gas ke Bu Ratna (Rp20.000)', sub: 'UANG -20.000 · Langsung lanjut masak', cost: 20000 },
        { id: '2', label: 'Numpang masak di rumah Bu Sari', sub: 'Bu Sari +10 · Pulang bawa cerita hangat' },
        { id: '3', label: 'Goyang tabungnya', sub: '50% api hidup 1 menit lagi, 50% nihil!' },
      ],
    }),
  },
  {
    id: 'card_9',
    num: 9,
    title: 'HP Jatuh',
    isCost: true,
    canTrigger: (s) => s.day >= 28,
    build: (s) => ({
      id: 'card_9',
      cardId: 'card_9',
      kind: 'card',
      title: 'Kartu Kejadian · HP Jatuh',
      subtitle: 'Bunyi "prak"... Hening.',
      chooser: 'istri',
      lines: [
        { speaker: 'Narasi', text: 'HP terjatuh telungkup ke lantai keramik. Bunyi "prak". Hening seketika.', tone: 'narasi' },
        { speaker: s.istri.name, text: 'Jangan dibalik dulu, A. Neng belum siap.' },
      ],
      choices: [
        { id: '1', label: 'Ganti layar sekarang (Rp75.000)', sub: 'UANG -75.000 · Mulus lagi seperti baru', cost: 75000 },
        { id: '2', label: 'Pakai saja, retaknya sedikit', sub: 'Hemat! Chat kadang salah ketik lucu selama 7 hari' },
        { id: '3', label: 'Pinjam HP lama suami', sub: 'Isinya 400 foto motor · RINDU keduanya -5' },
      ],
    }),
  },
  {
    id: 'card_10',
    num: 10,
    title: 'Bos Chat Hari Minggu',
    canTrigger: (s) => isSunday(s.day) && Boolean(s.suami.career.jobId),
    build: (s) => ({
      id: 'card_10',
      cardId: 'card_10',
      kind: 'card',
      title: 'Kartu Kejadian · Bos Chat Hari Minggu',
      subtitle: 'Hari Minggu · Centang biru!',
      chooser: 'suami',
      lines: [
        { speaker: 'Pak Bos (WA)', text: 'Sibuk?', tone: 'wa' },
        { speaker: s.istri.name, text: 'Jangan dibuka. Nanti centang biru.' },
        { speaker: s.suami.name, text: 'Udah kebuka, Neng.' },
      ],
      choices: [
        { id: '1', label: '"Besok pagi saya kerjakan, Pak."', sub: 'RINDU istri -10 · Hari Minggu tetap milik keluarga' },
        { id: '2', label: 'Kerjakan satu jam (+Rp25.000)', sub: 'UANG +25.000, tapi RINDU istri +10' },
        { id: '3', label: 'Aktifkan mode pesawat', sub: 'Senin ditanya bos · LELAH suami +5' },
      ],
    }),
  },
  {
    id: 'card_11',
    num: 11,
    title: 'Ayam Masuk Rumah',
    canTrigger: (s) => s.house.bed !== 'none',
    build: (s) => ({
      id: 'card_11',
      cardId: 'card_11',
      kind: 'card',
      title: 'Kartu Kejadian · Ayam Masuk Rumah',
      subtitle: 'Pagi hari · Tamu berbulu di kasur',
      chooser: 'berdua',
      lines: [
        { speaker: 'Narasi', text: 'Pintu depan lupa dirapatkan. Seekor ayam milik Pak Budi duduk santai di atas kasur.', tone: 'narasi' },
        { speaker: s.suami.name, text: 'Neng, kita punya tamu.' },
        { speaker: s.istri.name, text: 'Tamunya bertelur, A.' },
      ],
      choices: [
        { id: '1', label: 'Kembalikan ayam dan telurnya ke Pak Budi', sub: '(*) Pak Budi +10', isDefault: true },
        { id: '2', label: 'Kembalikan ayamnya saja', sub: 'Dapat 1 telur gratis · Pak Budi menatap curiga' },
        { id: '3', label: 'Kejar berdua keliling ruang tamu', sub: 'LELAH keduanya +5, RINDU keduanya -10 (ketawa bareng)' },
      ],
    }),
  },
  {
    id: 'card_12',
    num: 12,
    title: 'Paket Salah Kirim',
    canTrigger: (s) => s.day >= 5,
    build: (s) => ({
      id: 'card_12',
      cardId: 'card_12',
      kind: 'card',
      title: 'Kartu Kejadian · Paket Salah Kirim',
      subtitle: 'Sore hari · Daster macan jumbo',
      chooser: 'berdua',
      lines: [
        { speaker: 'Narasi', text: 'Ada paket tergeletak di teras. Isinya: daster motif macan ukuran jumbo.', tone: 'narasi' },
        { speaker: s.istri.name, text: 'Aa pesan ini buat Neng?' },
        { speaker: s.suami.name, text: 'Itu jawabannya iya atau enggak yang aman?' },
      ],
      choices: [
        { id: '1', label: 'Antar diam-diam ke penerimanya, Bu Mimin', sub: '(*) Bu Mimin +10', isDefault: true },
        { id: '2', label: 'Tanya di grup WA Warga Sunnyvale', sub: 'Bu Mimin -5 · Satu desa langsung tahu!' },
        { id: '3', label: 'Coba pakai dulu buat bercanda', sub: 'RINDU keduanya -10 · Ketahuan Bu Mimin lewat jendela!' },
      ],
    }),
  },
  {
    id: 'card_13',
    num: 13,
    title: 'Salah Kirim ke Grup',
    canTrigger: (s) => s.day >= 3,
    build: (s) => ({
      id: 'card_13',
      cardId: 'card_13',
      kind: 'card',
      title: 'Kartu Kejadian · Salah Kirim ke Grup WA',
      subtitle: 'Niat chat istri, masuk Grup Warga!',
      chooser: 'suami',
      lines: [
        { speaker: `${s.suami.name} (WA Warga)`, text: 'Sayang, Aa pulang mau dimasakin apa?', tone: 'wa' },
        { speaker: 'Pak Darto (WA)', text: 'Terserah kamu, Yang', tone: 'wa' },
        { speaker: 'Raka (WA)', text: 'Aku mau seblak, Yang', tone: 'wa' },
      ],
      choices: [
        { id: '1', label: 'Cepat-cepat hapus pesan', sub: 'Terlambat... sudah dibaca 9 orang!' },
        { id: '2', label: '"Pertanyaannya emang buat Pak Darto."', sub: 'Satu grup ngakak · Hubungan semua warga +10' },
        { id: '3', label: 'Tinggalkan HP di kamar karena malu', sub: `${s.istri.name} membalas di grup: "Seblak, A." · RINDU -5` },
      ],
    }),
  },
  {
    id: 'card_14',
    num: 14,
    title: 'Kapan Punya Anak?',
    canTrigger: (s) => s.day >= 10,
    build: (s) => ({
      id: 'card_14',
      cardId: 'card_14',
      kind: 'card',
      title: 'Kartu Kejadian · Kapan Punya Anak?',
      subtitle: 'Pulang dari supermarket',
      chooser: 'suami',
      lines: [
        { speaker: 'Bu Ratna', text: 'Udah isi belum, Neng?' },
        { speaker: s.istri.name, text: 'Udah, Bu. Nasi dua piring.' },
        { speaker: 'Narasi', text: 'Sampai di rumah, istri terlihat lebih diam dari biasanya.', tone: 'narasi' },
      ],
      choices: [
        { id: '1', label: '"Neng kepikiran pertanyaan tadi?"', sub: 'PERCAYA istri +10' },
        { id: '2', label: '"Nggak usah dipikirin."', sub: 'KESAL istri +5' },
        { id: '3', label: 'Buatkan teh hangat dan duduk di sebelahnya', sub: 'RINDU istri -10' },
      ],
    }),
  },
  {
    id: 'card_15',
    num: 15,
    title: 'Atap Bocor',
    isCost: true,
    canTrigger: (s) => s.day >= 27 && (s.weather === 'hujan' || s.flags.ATAP_BOCOR_EMBER),
    build: (s) => ({
      id: 'card_15',
      cardId: 'card_15',
      kind: 'card',
      title: 'Kartu Kejadian · Atap Bocor',
      subtitle: 'Hujan malam · Tik... tik... tik...',
      chooser: 'berdua',
      lines: [
        { speaker: s.istri.name, text: 'A, bocornya pas di bantal Aa.' },
        { speaker: s.suami.name, text: 'Berarti rumahnya sayang Neng.' },
      ],
      choices: [
        { id: '1', label: 'Panggil Pak Budi besok (Rp40.000)', sub: 'UANG -40.000 · Pak Budi +5 · Beres total', cost: 40000 },
        { id: '2', label: 'Taruh ember dulu malam ini', sub: '(*) LELAH keduanya +5 · Muncul lagi saat hujan berikutnya', isDefault: true },
        { id: '3', label: 'Suami naik sendiri betulin genteng', sub: '50% beres gratis, 50% bocornya jadi dua!' },
      ],
    }),
  },
  {
    id: 'card_16',
    num: 16,
    title: 'Pot Pecah',
    canTrigger: (s) => s.house.yard !== 'kosong',
    build: () => ({
      id: 'card_16',
      cardId: 'card_16',
      kind: 'card',
      title: 'Kartu Kejadian · Pot Pecah',
      subtitle: 'Sore hari · Halaman depan',
      chooser: 'istri',
      lines: [
        { speaker: 'Narasi', text: 'PRANG! Bola plastik menggelinding ke halaman. Seorang anak kecil berdiri kaku di depan pagar.', tone: 'narasi' },
        { speaker: 'Anak Tetangga', text: 'Yang nendang angin, Tante.' },
      ],
      choices: [
        { id: '1', label: '"Anginnya bantu Tante nyapu, ya."', sub: 'Hubungan semua warga +10' },
        { id: '2', label: 'Lapor ke orang tuanya', sub: 'Dapat pot baru, tapi hubungan warga -5' },
        { id: '3', label: 'Ajak main bola sebentar', sub: 'LELAH istri +5, KESAL istri -10' },
      ],
    }),
  },
  {
    id: 'card_17',
    num: 17,
    title: 'Lupa Ulang Tahun',
    isDrama: true,
    oncePerSeason: true,
    canTrigger: (s) => s.day >= 20,
    build: (s) => ({
      id: 'card_17',
      cardId: 'card_17',
      kind: 'card',
      title: 'Kartu Kejadian · Tanggal Berapa Hari Ini?',
      subtitle: 'Drama Besar · Lupa Tanggal Penting!',
      chooser: 'suami',
      isDrama: true,
      lines: [
        { speaker: s.istri.name, text: 'A, hari ini tanggal berapa, ya?' },
        { speaker: s.suami.name, text: 'Tanggal... kenapa memangnya?' },
        { speaker: s.istri.name, text: 'Nggak apa-apa. Nanya aja.' },
        { speaker: 'Narasi', text: 'KESAL istri +20, RINDU istri +10! Kamu baru sadar hari ini ulang tahunnya!', tone: 'narasi' },
      ],
      choices: [
        { id: '1', label: '"Aa lupa ulang tahun Neng. Maaf, Aa salah."', sub: 'KESAL istri -25, PERCAYA istri +5' },
        { id: '2', label: 'Langsung masak makanan kesukaannya malam ini', sub: 'KESAL istri -15 (bahkan -20 jika Bintang 3!)' },
        { id: '3', label: '"Aa inget, kok! Kejutannya besok."', sub: 'Wajib siapkan kejutan besok—kalau lupa KESAL +25!' },
      ],
    }),
  },
  {
    id: 'card_18',
    num: 18,
    title: 'Seminar Sukses',
    canTrigger: (s) => s.day >= 28,
    build: (s) => ({
      id: 'card_18',
      cardId: 'card_18',
      kind: 'card',
      title: 'Kartu Kejadian · Seminar Sukses Cepat',
      subtitle: 'Malam hari · Ajakan teman lama',
      chooser: 'suami',
      lines: [
        { speaker: 'Teman Lama', text: 'Cuma ajak dua orang, nanti tidur juga dapat uang!' },
        { speaker: s.istri.name, text: 'Dia sendiri kenapa matanya kurang tidur, A?' },
      ],
      choices: [
        { id: '1', label: 'Tolak dengan sopan', sub: 'PERCAYA istri +5' },
        { id: '2', label: 'Datang demi makan gratis', sub: 'Pulang membawa brosur dan 3 risol gratis' },
        { id: '3', label: 'Beli paket perdana (Rp100.000)', sub: 'UANG -100.000 · Dapat 12 botol sabun · PERCAYA istri -10', cost: 100000 },
      ],
    }),
  },
  {
    id: 'card_19',
    num: 19,
    title: 'Struk di Saku',
    isDrama: true,
    canTrigger: (s) => s.day >= 30,
    build: (s) => {
      const flipped = s.flags.SIMPAN_ARISAN_SENDIRI;
      return {
        id: 'card_19',
        cardId: 'card_19',
        kind: 'card',
        title: flipped ? 'Kartu Kejadian · Catatan Arisan' : 'Kartu Kejadian · Struk di Saku',
        subtitle: 'Drama Kecil · Menemukan catatan di cucian',
        chooser: flipped ? 'istri' : 'suami',
        isDrama: true,
        lines: flipped
          ? [
              { speaker: 'Narasi', text: 'Saat merapikan meja, suami menemukan catatan pemenang arisan dari Kartu 7!', tone: 'narasi' },
              { speaker: s.suami.name, text: 'Neng, ini catatan arisan siapa yang menang?' },
            ]
          : [
              { speaker: 'Narasi', text: 'Saat mencuci baju, istri menemukan struk kopi mahal di saku celana.', tone: 'narasi' },
              { speaker: s.istri.name, text: 'Kopi 48 ribu, A? Kopinya diminum atau disekolahin?' },
            ],
        choices: [
          {
            id: '1',
            label: flipped ? '"Neng simpan buat jaga-jaga. Harusnya Neng cerita."' : '"Aa jajan pas lagi stres. Harusnya Aa cerita."',
            sub: 'KESAL pasangan -5, PERCAYA pasangan +5',
          },
          { id: '2', label: '"Itu punya Raka / titipan teman."', sub: '50% ketahuan! PERCAYA pasangan -15' },
          { id: '3', label: '"Kita bikin Uang Jajan masing-masing, yuk."', sub: 'Membuka fitur Uang Jajan · PERCAYA keduanya +5' },
        ],
      };
    },
  },
  {
    id: 'card_20',
    num: 20,
    title: 'Suami Sakit',
    isCost: true,
    canTrigger: (s) => s.day >= 27 && s.suami.emotions.lelah >= 60,
    build: (s) => ({
      id: 'card_20',
      cardId: 'card_20',
      kind: 'card',
      title: 'Kartu Kejadian · Suami Sakit',
      subtitle: 'LELAH tinggi · Siang bolong menggigil',
      chooser: 'istri',
      lines: [
        { speaker: s.suami.name, text: 'Aa nggak sakit. Cuma dingin.' },
        { speaker: s.istri.name, text: 'Ini siang bolong, A. Kipasnya aja kepanasan.' },
      ],
      choices: [
        { id: '1', label: 'Bawa ke Dokter Hadi (Rp50.000)', sub: 'UANG -50.000 · LELAH suami -40 · "Obatnya istirahat & nurut istri."', cost: 50000 },
        { id: '2', label: 'Kerokan, bikin bubur, dan istirahat di rumah', sub: 'LELAH suami -20' },
        { id: '3', label: '"Ya udah, kerja aja."', sub: 'LELAH suami +10 · Siang-siang dijemput Raka dari kantor!' },
      ],
    }),
  },
];

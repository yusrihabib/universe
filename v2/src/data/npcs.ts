export interface NpcProfile {
  id: string;
  name: string;
  role: string;
  avatarColor: string;
  emoji: string;
  personalProblem: string;
  weekendDialogue: string;
  weekendChoices: Array<{
    label: string;
    reply: string;
    relDelta: number;
    moneyDelta?: number;
    lelahDelta?: number;
    percayaDelta?: number;
    rinduDelta?: number;
  }>;
}

export const NPCS: NpcProfile[] = [
  {
    id: 'sari',
    name: 'Bu Sari',
    role: 'Tetangga sebelah & ratu mangga',
    avatarColor: '#E89B63',
    emoji: '🥭',
    personalProblem: 'Anaknya di Jakarta jarang menelepon, jadi beliau senang sekali kalau ada pengantin baru di sebelah.',
    weekendDialogue: 'Eh Neng, Aa, mampir sini. Ibu habis bikin sayur bening kebanyakan. Anak Ibu di Jakarta belum sempat nelepon minggu ini...',
    weekendChoices: [
      {
        label: 'Duduk sebentar & dengarkan cerita Bu Sari',
        reply: 'Makasih ya, Nak. Rumah sebelah jadi rame lagi sejak kalian pindah. Nih bawa mangga dua buat di rumah.',
        relDelta: 8,
        rinduDelta: -5,
      },
      {
        label: 'Bantu sapu halaman depan Bu Sari',
        reply: 'Aduh repot-repot banget! Kalian ini sudah Ibu anggap anak sendiri.',
        relDelta: 10,
        lelahDelta: 5,
      },
    ],
  },
  {
    id: 'budi',
    name: 'Pak Budi',
    role: 'Tukang kebun & sesepuh RT',
    avatarColor: '#7FA065',
    emoji: '🌱',
    personalProblem: 'Diam-diam sering sakit pinggang, tapi takut berhenti kerja karena masih ingin merasa berguna.',
    weekendDialogue: 'Pagi! Lagi nyabut gulma nih. *Aduh...* eh enggak, bukan apa-apa, cuma pinggang agak kaku dikit.',
    weekendChoices: [
      {
        label: 'Bantu angkat karung komposnya biar Pak Budi istirahat',
        reply: 'Hatur nuhun, A. Jangan bilang-bilang ke warga lain ya, nanti dikira saya udah jompo.',
        relDelta: 10,
        lelahDelta: 6,
      },
      {
        label: 'Tanya tips merawat tanaman halaman',
        reply: 'Kuncinya satu: disiram pagi-pagi, jangan pas matahari lagi galak. Kayak pasangan, butuh sabar!',
        relDelta: 6,
        percayaDelta: 3,
      },
    ],
  },
  {
    id: 'nina',
    name: 'Nina',
    role: 'Pemilik Toko Bunga',
    avatarColor: '#E8A2A8',
    emoji: '🌸',
    personalProblem: 'Orang tuanya mulai menjodohkan dengan calon lain, padahal diam-diam ia menyukai Raka.',
    weekendDialogue: 'Hai! Lagi beresin kelopak mawar nih. Minggu depan orang tuaku nanya lagi soal calon... padahal hatiku mah udah tau ke siapa.',
    weekendChoices: [
      {
        label: 'Semangati Nina & singgung soal Raka pelan-pelan',
        reply: 'Ih, ketahuan ya? Raka tuh baik banget, cuma dia masih minder soal tabungan. Doain ya!',
        relDelta: 9,
      },
      {
        label: 'Beli setangkai mawar buat pasangan (Rp15.000)',
        reply: 'Aww manis banget pengantin baru! Nih tak bungkusin pita paling cantik.',
        relDelta: 7,
        moneyDelta: -15000,
        rinduDelta: -8,
      },
    ],
  },
  {
    id: 'maya',
    name: 'Kak Maya',
    role: 'Pemilik Kafe Maya',
    avatarColor: '#C58B63',
    emoji: '☕',
    personalProblem: 'Kafe akhir-akhir ini agak sepi, sementara cicilan mesin kopinya tetap berjalan tiap bulan.',
    weekendDialogue: 'Masuk, masuk! Hari ini agak lengang. Kadang deg-degan juga lihat cicilan mesin espresso di kalender...',
    weekendChoices: [
      {
        label: 'Pesan kopi & kue sambil ngobrol (Rp25.000)',
        reply: 'Makasih udah mampir, kalian selalu bikin suasana kafe jadi hangat lagi!',
        relDelta: 9,
        moneyDelta: -25000,
        rinduDelta: -10,
        lelahDelta: -6,
      },
      {
        label: 'Beri ide menu camilan Sunda buat kafe',
        reply: 'Eh, cireng atau pisang goreng keju buat sore hari? Ide bagus banget itu!',
        relDelta: 8,
      },
    ],
  },
  {
    id: 'raka',
    name: 'Raka',
    role: 'Teman sekantor & sahabat',
    avatarColor: '#6E9DBB',
    emoji: '🎮',
    personalProblem: 'Ingin segera melamar Nina, tapi tabungannya belum cukup sehingga sering merasa ragu.',
    weekendDialogue: 'Woi bro! Lagi hitung-hitung tabungan nih. Pengen serius sama Nina, tapi tiap lihat biaya lamaran kok napas ikut pendek ya.',
    weekendChoices: [
      {
        label: 'Ceritakan pengalaman nikah sederhana kalian',
        reply: 'Bener juga ya... kalian aja mulai dari rumah kosong tetap kelihatan bahagia. Jadi makin berani nih gue.',
        relDelta: 10,
        percayaDelta: 3,
      },
      {
        label: 'Ngobrol santai sambil main game sebentar',
        reply: 'Nah gini dong, sesekali istirahat otak! Nanti kalau istri nyari bilang aja lagi rapat strategis.',
        relDelta: 7,
        lelahDelta: -8,
      },
    ],
  },
  {
    id: 'darto',
    name: 'Pak Darto',
    role: 'Tukang kayu & bengkel',
    avatarColor: '#A9774F',
    emoji: '🔨',
    personalProblem: 'Sering berselisih dengan Pak Budi soal batas patok tanah dan pagar miring, padahal sama-sama gengsi berbaikan.',
    weekendDialogue: 'Lagi ngamplas kayu nih. Heran deh sama si Budi, kemarin lihat pagar saya aja matanya langsung melotot.',
    weekendChoices: [
      {
        label: 'Dengarkan keluhannya sambil meredakan suasana',
        reply: 'Hahaha ya sebenernya dia juga tetangga lama sih. Cuma kalau ngomong suka bikin darah naik!',
        relDelta: 8,
      },
      {
        label: 'Tanya soal perawatan rumah & kayu',
        reply: 'Kalau kayu rumah dirawat rutin, awet puluhan tahun. Sama kayak rumah tangga, jangan tunggu lapuk baru dibenerin.',
        relDelta: 7,
        percayaDelta: 3,
      },
    ],
  },
  {
    id: 'ratna',
    name: 'Bu Ratna',
    role: 'Pemilik Supermarket & Warung',
    avatarColor: '#C87D55',
    emoji: '🛒',
    personalProblem: 'Banyak warga yang suka mengutang di toko sampai buku catatannya tebal, tapi beliau tidak tega menagih keras.',
    weekendDialogue: 'Lagi rekap buku bon nih. Ada yang utang kecap dari tahun lalu, pas lewat malah senyum doang...',
    weekendChoices: [
      {
        label: 'Bantu rapikan rak sayur sebentar',
        reply: 'Wah gesit banget! Makasih ya, kalian ini belanja selalu tunai, bikin tenang hati Ibu.',
        relDelta: 10,
        lelahDelta: 5,
      },
      {
        label: 'Belanja camilan murah untuk di rumah (Rp15.000)',
        reply: 'Nih Ibu tambahin kerupuk satu bungkus, khusus pengantin baru!',
        relDelta: 6,
        moneyDelta: -15000,
        rinduDelta: -5,
      },
    ],
  },
  {
    id: 'hadi',
    name: 'Dokter Hadi',
    role: 'Dokter Klinik Desa',
    avatarColor: '#5B9A8B',
    emoji: '🩺',
    personalProblem: 'Mendapat tawaran pindah praktik ke rumah sakit besar di kota, tapi berat meninggalkan warga Sunnyvale.',
    weekendDialogue: 'Halo pengantin baru! Gimana tidurnya, cukup? Saya lagi menimbang surat tawaran pindah ke kota... tapi berat ninggalin desa ini.',
    weekendChoices: [
      {
        label: 'Bilang betapa warga Sunnyvale sangat membutuhkan Dokter',
        reply: 'Terima kasih... kalimat sederhana seperti itu yang bikin saya selalu mikir dua kali buat pergi.',
        relDelta: 10,
      },
      {
        label: 'Cek kesehatan singkat & minta tips jaga stamina',
        reply: 'Jangan lupa istirahat cukup dan cerita kalau sedang lelah. Kesehatan mental pasangan itu nomor satu.',
        relDelta: 7,
        lelahDelta: -10,
      },
    ],
  },
  {
    id: 'mimin',
    name: 'Bu Mimin',
    role: 'Ratu gosip yang kesepian',
    avatarColor: '#D689B0',
    emoji: '🍵',
    personalProblem: 'Terlihat cerewet dan suka berkomentar sebenarnya karena kesepian sejak suaminya wafat tiga tahun lalu.',
    weekendDialogue: 'Eh, tumben lewat depan rumah Ibu? Lagi jalan santai atau habis debat kecil nih? Bercanda atuh, sini duduk dulu.',
    weekendChoices: [
      {
        label: 'Temani Bu Mimin minum teh sore di teras',
        reply: 'Aduh senang banget ada yang mau duduk ngobrol. Rumah ini biasanya sepi banget kalau sore...',
        relDelta: 10,
      },
      {
        label: 'Tanya kabar terbaru warga Sunnyvale',
        reply: 'Ssst, katanya Raka kemarin mampir ke toko Nina bawa es kopi dua! Eh jangan bilang dari Ibu ya!',
        relDelta: 7,
      },
    ],
  },
];

export const NPC_MAP = Object.fromEntries(NPCS.map((n) => [n.id, n]));

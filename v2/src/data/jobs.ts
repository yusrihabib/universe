export interface Workplace {
  id: string;
  company: string;
  position: string;
  salary: number;
  emoji: string;
  desc: string;
  requiresMayaInfo?: boolean;
}

export const WORKPLACES: Workplace[] = [
  {
    id: 'pt_sunnyvale',
    company: 'PT Sunnyvale Sejahtera',
    position: 'Staf admin',
    salary: 1200000,
    emoji: '🏢',
    desc: 'Kantor rapi dengan ritme laporan bulanan dan peluang naik jabatan cepat.',
  },
  {
    id: 'kantor_desa',
    company: 'Kantor Desa',
    position: 'Staf pelayanan',
    salary: 1100000,
    emoji: '🏛️',
    desc: 'Melayani surat-surat warga Sunnyvale dengan suasana kekeluargaan.',
  },
  {
    id: 'kafe_maya',
    company: 'Kafe Maya',
    position: 'Barista',
    salary: 1000000,
    emoji: '☕',
    desc: 'Meracik kopi hangat bersama Kak Maya. Ramah dan penuh aroma kopi.',
    requiresMayaInfo: true,
  },
  {
    id: 'toko_nina',
    company: 'Toko Nina',
    position: 'Florist',
    salary: 1000000,
    emoji: '🌸',
    desc: 'Merangkai buket bunga untuk warga dan acara desa bersama Nina.',
  },
  {
    id: 'supermarket_ratna',
    company: 'Supermarket Bu Ratna',
    position: 'Kasir',
    salary: 1000000,
    emoji: '🛒',
    desc: 'Menjaga kasir dan membantu stok harian di supermarket desa.',
  },
];

export const WORKPLACE_MAP = Object.fromEntries(WORKPLACES.map((w) => [w.id, w]));

export interface InterviewQuestion {
  id: string;
  question: string;
  onlyIfHonest?: boolean;
  onlyIfExaggerated?: boolean;
  options: Array<{ label: string; score: number; reaction: string }>;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q1',
    question: 'HRD: Kenapa kami harus menerima Anda?',
    options: [
      { label: 'Saya teliti dan mau belajar.', score: 2, reaction: 'HRD mengangguk mantap sambil mencatat.' },
      { label: 'Saya baru nikah, Bu, butuh uang.', score: 1, reaction: 'HRD tersenyum maklum melihat kejujuranmu.' },
      { label: 'Rumah saya dekat.', score: 0, reaction: 'HRD terdiam sebentar sebelum lanjut.' },
    ],
  },
  {
    id: 'q2',
    question: 'HRD: Apa kelemahan Anda?',
    options: [
      { label: 'Gugup bicara di depan orang, sekarang sedang latihan.', score: 2, reaction: 'HRD menghargai refleksi dirimu.' },
      { label: 'Terlalu rajin, Bu.', score: 1, reaction: 'HRD tersenyum tipis, "Klasik ya."' },
      { label: 'Bangun pagi.', score: 0, reaction: 'HRD melirik jam dinding di ruangan.' },
    ],
  },
  {
    id: 'q3',
    question: 'HRD: Kalau rekan mengambil hasil kerja Anda?',
    options: [
      { label: 'Saya ajak bicara dulu, baru lapor atasan.', score: 2, reaction: 'HRD mengangguk, "Dewasa dan profesional."' },
      { label: 'Saya diam saja.', score: 1, reaction: 'HRD menulis catatan singkat.' },
      { label: 'Saya sindir di grup.', score: 0, reaction: 'HRD mengernyitkan dahi.' },
    ],
  },
  {
    id: 'q4_honest',
    onlyIfHonest: true,
    question: 'HRD: Kapan bisa mulai?',
    options: [
      { label: 'Senin siap, Bu.', score: 2, reaction: 'HRD tersenyum puas.' },
      { label: 'Saya kabari pasangan dulu.', score: 1, reaction: 'HRD mengangguk ramah.' },
      { label: 'Gajinya berapa dulu?', score: 0, reaction: 'HRD menjawab datar, "Sesuai standar staf."' },
    ],
  },
  {
    id: 'q4_trap',
    onlyIfExaggerated: true,
    question: 'HRD: Di CV tertulis mahir Excel. Coba jelaskan VLOOKUP.',
    options: [
      { label: 'Maaf, saya baru belajar dasarnya.', score: 1, reaction: 'HRD menghela napas, "Lain kali tulis jujur ya."' },
      { label: 'Itu... melihat ke atas, Bu.', score: 0, reaction: 'Suasana ruangan mendadak hening 5 detik.' },
    ],
  },
];

export interface OfficeEvent {
  id: string;
  title: string;
  prompt: string;
  choices: Array<{
    label: string;
    outcome: string;
    mood: 'baik' | 'buruk' | 'biasa';
    lelahDelta?: number;
    kesalDelta?: number;
    rinduPartnerDelta?: number;
    moneyDelta?: number;
    overtimeDelta?: number;
    perfDelta?: number;
  }>;
}

export const OFFICE_EVENTS: OfficeEvent[] = [
  {
    id: 'off_credit',
    title: 'Rekan Mengambil Pujian',
    prompt: 'Saat rapat pagi, rekan sebelah menyebut laporanmu seolah-olah dia yang menyusun semuanya di depan Pak Bos.',
    choices: [
      {
        label: 'Luruskan dengan sopan sambil tampilkan data pendukung',
        outcome: 'Pak Bos langsung paham siapa yang benar-benar mengerjakan. Kinerja naik!',
        mood: 'baik',
        perfDelta: 3,
        lelahDelta: 4,
      },
      {
        label: 'Diam saja demi menghindari ribut',
        outcome: 'Rapat aman, tapi hatimu mengganjal sampai sore.',
        mood: 'buruk',
        kesalDelta: 8,
        perfDelta: 0,
      },
      {
        label: 'Ajak bicara empat mata setelah rapat',
        outcome: 'Dia minta maaf dan mengakui kontribusimu di grup kerja.',
        mood: 'baik',
        perfDelta: 2,
        lelahDelta: 3,
      },
    ],
  },
  {
    id: 'off_printer',
    title: 'Printer Macet Saat Rapat',
    prompt: 'Lima menit sebelum presentasi penting, kertas laporan malah menyangkut di dalam printer kantor!',
    choices: [
      {
        label: 'Bongkar pelan-pelan & bereskan sendiri',
        outcome: 'Tangan kena tinta sedikit, tapi presentasi tepat waktu. Pak Bos memujimu!',
        mood: 'baik',
        perfDelta: 3,
        lelahDelta: 6,
      },
      {
        label: 'Kirim file PDF langsung ke HP Pak Bos sebagai cadangan',
        outcome: 'Solusi cepat! Rapat tetap jalan lancar tanpa drama.',
        mood: 'baik',
        perfDelta: 2,
        lelahDelta: 2,
      },
      {
        label: 'Panik dan menyalahkan mesin tua kantor',
        outcome: 'Rapat mundur 10 menit dan suasana jadi tegang.',
        mood: 'buruk',
        kesalDelta: 6,
        perfDelta: -1,
      },
    ],
  },
  {
    id: 'off_overtime',
    title: 'Bos Minta Lembur Mendadak',
    prompt: 'Pukul 15.30, Pak Bos menepuk bahumu: "Bisa bantu bereskan rekap tambahan 1 jam? Ada uang lemburnya."',
    choices: [
      {
        label: 'Kabari pasangan dulu di WA, lalu ambil lembur (+Rp25.000)',
        outcome: 'Pasangan mengerti dan lembur selesai rapi. Tambahan uang lembur tercatat di slip gaji!',
        mood: 'baik',
        overtimeDelta: 25000,
        lelahDelta: 10,
        perfDelta: 3,
      },
      {
        label: 'Langsung lembur tanpa sempat kabari pasangan (+Rp25.000)',
        outcome: 'Kerjaan beres, tapi kamu pulang telat tanpa kabar—pasangan bisa kesal!',
        mood: 'biasa',
        overtimeDelta: 25000,
        lelahDelta: 10,
        rinduPartnerDelta: 8,
        perfDelta: 2,
      },
      {
        label: 'Tolak sopan karena sudah janji pulang tepat waktu',
        outcome: 'Kamu pulang tepat waktu dengan tenaga masih aman.',
        mood: 'biasa',
        lelahDelta: 0,
        perfDelta: 0,
      },
    ],
  },
  {
    id: 'off_patungan',
    title: 'Patungan Kado Ulang Tahun Bos',
    prompt: 'Grup kantor mendadak bikin list patungan kado ulang tahun Pak Bos: Rp20.000 per orang.',
    choices: [
      {
        label: 'Ikut patungan biar kompak (Rp20.000)',
        outcome: 'Suasana kantor hangat dan namamu ikut dicantumkan di kartu ucapan.',
        mood: 'baik',
        moneyDelta: -20000,
        perfDelta: 2,
      },
      {
        label: 'Bantu bungkus & tulis kartu tanpa keluar uang',
        outcome: 'Rekan menghargai tenagamu dan tetap kompak!',
        mood: 'baik',
        lelahDelta: 4,
        perfDelta: 1,
      },
      {
        label: 'Bilang jujur sedang hemat bulan ini',
        outcome: 'Agak canggung sebentar, tapi dompetmu tetap aman.',
        mood: 'biasa',
        perfDelta: 0,
      },
    ],
  },
  {
    id: 'off_lunch',
    title: 'Makan Siang Bareng Rekan',
    prompt: 'Rekan kantor mengajak makan siang di warung baru yang agak mahal (Rp25.000), padahal kamu bawa bekal dari rumah.',
    choices: [
      {
        label: 'Bawa bekalmu & tetap ikut duduk ngobrol bareng mereka',
        outcome: 'Hemat, perut kenyang, dan rekan iri lihat bekal rumahanmu!',
        mood: 'baik',
        lelahDelta: -4,
        perfDelta: 1,
      },
      {
        label: 'Ikut pesan makan bareng (Rp25.000)',
        outcome: 'Obrolan seru dan dapat info penting soal proyek bulan depan.',
        mood: 'baik',
        moneyDelta: -25000,
        perfDelta: 2,
        lelahDelta: -5,
      },
      {
        label: 'Makan cepat sendirian di meja sambil lanjut kerja',
        outcome: 'Kerjaan lebih cepat beres tapi punggung mulai pegal.',
        mood: 'biasa',
        lelahDelta: 6,
        perfDelta: 2,
      },
    ],
  },
  {
    id: 'off_gossip',
    title: 'Gosip PHK di Pantry',
    prompt: 'Di pantry, dua rekan berbisik soal rumor efisiensi kantor bulan depan. Hatimu ikut deg-degan.',
    choices: [
      {
        label: 'Tetap tenang dan fokus rapikan semua target minggu ini',
        outcome: 'Hasil kerjamu jadi yang paling rapi di tim.',
        mood: 'baik',
        perfDelta: 3,
        lelahDelta: 5,
      },
      {
        label: 'Tanya langsung ke atasan dengan sopan',
        outcome: 'Ternyata cuma rumor soal pindah meja, bukan PHK! Lega banget.',
        mood: 'baik',
        perfDelta: 1,
        lelahDelta: -2,
      },
      {
        label: 'Ikut panik dan kepikiran sampai pulang',
        outcome: 'Konsentrasi buyar sepanjang sore.',
        mood: 'buruk',
        lelahDelta: 8,
        kesalDelta: 5,
      },
    ],
  },
  {
    id: 'off_client',
    title: 'Pelanggan / Tamu Rewel',
    prompt: 'Ada tamu yang datang dengan wajah kesal dan komplain panjang lebar soal antrean.',
    choices: [
      {
        label: 'Dengarkan dengan senyum tenang lalu bantu selesaikan',
        outcome: 'Tamu itu berbalik memuji pelayananmu di depan atasan!',
        mood: 'baik',
        perfDelta: 3,
        lelahDelta: 5,
      },
      {
        label: 'Jawab seperlunya sesuai prosedur',
        outcome: 'Masalah selesai, walau suasana sempat kaku.',
        mood: 'biasa',
        perfDelta: 1,
        lelahDelta: 4,
      },
      {
        label: 'Ikut terpancing emosi',
        outcome: 'Kena teguran halus dari atasan. Hari yang melelahkan.',
        mood: 'buruk',
        kesalDelta: 10,
        perfDelta: -1,
      },
    ],
  },
  {
    id: 'off_rain',
    title: 'Hujan Deras & Lampu Berkedip',
    prompt: 'Hujan turun deras di luar kantor. Beberapa berkas basah terkena tampias jendela.',
    choices: [
      {
        label: 'Cepat selamatkan berkas & keringkan dengan telaten',
        outcome: 'Berkas penting selamat semua! Rekan sangat berterima kasih.',
        mood: 'baik',
        perfDelta: 2,
        lelahDelta: 5,
      },
      {
        label: 'Sekalian kirim chat singkat "Jemuran di rumah aman?"',
        outcome: 'Pasangan senang diingatkan, suasana hatimu ikut hangat.',
        mood: 'baik',
        rinduPartnerDelta: -6,
        perfDelta: 1,
      },
      {
        label: 'Biarkan petugas kebersihan yang mengurus',
        outcome: 'Beberapa catatan ikut luntur dan harus ditulis ulang.',
        mood: 'buruk',
        lelahDelta: 6,
      },
    ],
  },
  {
    id: 'off_praise',
    title: 'Laporan Dipuji Pak Bos',
    prompt: 'Pak Bos memanggilmu ke depan: "Kerjaan kamu minggu ini paling rapi dan tepat waktu!"',
    choices: [
      {
        label: 'Terima dengan rendah hati & bagikan pujian ke tim',
        outcome: 'Semua tersenyum, poin promosi naik pesat!',
        mood: 'baik',
        perfDelta: 4,
        lelahDelta: -5,
      },
      {
        label: 'Langsung foto catatannya untuk cerita ke pasangan nanti sore',
        outcome: 'Nggak sabar pulang dan cerita ke rumah!',
        mood: 'baik',
        perfDelta: 3,
        rinduPartnerDelta: -5,
      },
    ],
  },
  {
    id: 'off_bonus_snack',
    title: 'Dapat Bonus Lemburan Kecil',
    prompt: 'Ada pekerjaan dadakan membantu rekap stok 30 menit yang langsung dibayar tunai Rp20.000.',
    choices: [
      {
        label: 'Ambil! Lumayan buat beli martabak pulang nanti (+Rp20.000)',
        outcome: 'Selesai cepat dan langsung masuk dompet!',
        mood: 'baik',
        moneyDelta: 20000,
        lelahDelta: 6,
        perfDelta: 2,
      },
      {
        label: 'Serahkan ke rekan magang yang lebih butuh',
        outcome: 'Rekan magang sangat berterima kasih. Hati terasa ringan.',
        mood: 'baik',
        perfDelta: 2,
        lelahDelta: -2,
      },
    ],
  },
  {
    id: 'off_sleepy',
    title: 'Kantuk Berat Jam 2 Siang',
    prompt: 'Setelah makan siang, mata terasa berat sekali sementara angka-angka di layar mulai menari.',
    choices: [
      {
        label: 'Cuci muka & peregangan 5 menit',
        outcome: 'Segar kembali dan pekerjaan selesai tanpa salah ketik!',
        mood: 'baik',
        perfDelta: 2,
        lelahDelta: -3,
      },
      {
        label: 'Beli es kopi susu (Rp15.000)',
        outcome: 'Langsung melek, walau agak mikirin struknya nanti di rumah.',
        mood: 'biasa',
        moneyDelta: -15000,
        lelahDelta: -8,
        perfDelta: 2,
      },
      {
        label: 'Paksakan kerja tanpa istirahat',
        outcome: 'Ada salah input yang harus direvisi ulang.',
        mood: 'buruk',
        lelahDelta: 9,
        kesalDelta: 5,
      },
    ],
  },
  {
    id: 'off_commute_tip',
    title: 'Bantu Warga / Rekan di Jam Pulang',
    prompt: 'Rekan kerja kehabisan bensin di parkiran tepat saat jam pulang.',
    choices: [
      {
        label: 'Bantu dorong ke warung bensin depan (telat 15 menit)',
        outcome: 'Dia sangat berterima kasih dan membelikan gorengan buat dibawa pulang!',
        mood: 'baik',
        perfDelta: 1,
        lelahDelta: 5,
        rinduPartnerDelta: -4,
      },
      {
        label: 'Beri tumpangan sampai jalan besar',
        outcome: 'Cepat dan praktis, tetap pulang tepat waktu.',
        mood: 'baik',
        perfDelta: 1,
        lelahDelta: 2,
      },
    ],
  },
];

export function getRankSalary(baseSalary: number, rank: 'Staf' | 'Senior' | 'Supervisor'): number {
  if (rank === 'Supervisor') return 1800000;
  if (rank === 'Senior') return 1500000;
  return baseSalary;
}

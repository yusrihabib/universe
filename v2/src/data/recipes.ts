export type HeatLevel = 'tanpa_api' | 'kecil' | 'sedang' | 'besar';

export interface CookingStep {
  title: string;
  instruction: string;
  requiredHeat: HeatLevel;
  durationSec: number; // scaled cleanly from 1 min = 1 sec (capped nicely so gameplay stays crisp!)
  displayMinutes: string;
  actionType: 'ulek' | 'rebus' | 'tumis' | 'kukus' | 'panggang' | 'diamkan';
}

export interface SundaRecipe {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  ingredients: string[];
  noStove?: boolean;
  jengkolEffect?: boolean;
  defaultUnlocked?: boolean;
  unlockHint: string;
  steps: CookingStep[];
}

export const SUNDA_RECIPES: SundaRecipe[] = [
  {
    id: 'sayur_asem',
    name: 'Sayur Asem',
    emoji: '🥣',
    tagline: 'Segar, asam manis pas, bikin makan malam terasa di rumah.',
    ingredients: ['Jagung', 'Kacang Tanah', 'Melinjo', 'Labu Siam', 'Kacang Panjang', 'Asam Jawa', 'Gula Merah'],
    defaultUnlocked: true,
    unlockHint: 'Terbuka di Bab 3 saat punya kompor.',
    steps: [
      {
        title: 'Rebus Bahan Keras',
        instruction: 'Rebus jagung, kacang tanah, dan melinjo sampai lunak.',
        requiredHeat: 'sedang',
        durationSec: 6,
        displayMinutes: '~20 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Masukkan Bumbu Halus',
        instruction: 'Masukkan bumbu halus, lengkuas, dan daun salam, tunggu mendidih.',
        requiredHeat: 'sedang',
        durationSec: 4,
        displayMinutes: '~5 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Sayuran Hijau',
        instruction: 'Masukkan kacang panjang, labu siam, cabai hijau, dan daun melinjo sampai layu.',
        requiredHeat: 'sedang',
        durationSec: 5,
        displayMinutes: '~7 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Asam & Gula Merah',
        instruction: 'Beri asam jawa, gula merah, dan garam, didihkan sebentar lalu angkat!',
        requiredHeat: 'kecil',
        durationSec: 3,
        displayMinutes: '~3 mnt',
        actionType: 'rebus',
      },
    ],
  },
  {
    id: 'karedok',
    name: 'Karedok',
    emoji: '🥗',
    tagline: 'Tanpa kompor! Sayuran wajib mentah, main di ritme mengulek bumbu kacang kencur.',
    ingredients: ['Kacang Tanah Goreng', 'Kencur', 'Cabai Rawit', 'Terasi', 'Gula Merah', 'Tauge & Kol Mentah', 'Kemangi'],
    noStove: true,
    defaultUnlocked: true,
    unlockHint: 'Bisa dibuat kapan saja di cobek tanpa kompor!',
    steps: [
      {
        title: 'Ulek Bumbu Kencur',
        instruction: 'Ketuk ritme ulekan untuk menghaluskan cabai, kencur, garam, dan terasi!',
        requiredHeat: 'tanpa_api',
        durationSec: 5,
        displayMinutes: 'Ulek halus',
        actionType: 'ulek',
      },
      {
        title: 'Haluskan Kacang & Gula Merah',
        instruction: 'Ulek kacang goreng dan gula merah dengan sedikit air matang sampai kental.',
        requiredHeat: 'tanpa_api',
        durationSec: 6,
        displayMinutes: 'Ulek kental',
        actionType: 'ulek',
      },
      {
        title: 'Aduk Sayur Mentah Segar',
        instruction: 'Campurkan kol, tauge, kacang panjang, terong bulat mentah, dan kemangi!',
        requiredHeat: 'tanpa_api',
        durationSec: 4,
        displayMinutes: 'Aduk rata',
        actionType: 'ulek',
      },
    ],
  },
  {
    id: 'nasi_liwet',
    name: 'Nasi Liwet',
    emoji: '🍚',
    tagline: 'Harum serai, daun salam, dan teri petai—juara saat syukuran warga!',
    ingredients: ['Beras 500g', 'Air 500ml', 'Bawang Merah', 'Daun Salam & Serai', 'Ikan Teri', 'Petai & Rawit'],
    defaultUnlocked: false,
    unlockHint: 'Terbuka di Bab 4 (Syukuran Tetangga) atau Misi Mingguan.',
    steps: [
      {
        title: 'Masak Beras Berbumbu',
        instruction: 'Masak 500g beras, 500ml air, bawang, salam, dan serai dengan api kecil.',
        requiredHeat: 'kecil',
        durationSec: 6,
        displayMinutes: '~20 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Tumis Teri & Petai',
        instruction: 'Tumis teri, petai, dan cabai rawit, lalu tuang di atas nasi sampai matang.',
        requiredHeat: 'sedang',
        durationSec: 4,
        displayMinutes: '~5 mnt',
        actionType: 'tumis',
      },
      {
        title: 'Diamkan Agar Tanak',
        instruction: 'Matikan api / kecilkan paling pelan, diamkan hingga pulen dan wangi.',
        requiredHeat: 'kecil',
        durationSec: 4,
        displayMinutes: '5-10 mnt',
        actionType: 'diamkan',
      },
    ],
  },
  {
    id: 'ulukutek_leunca',
    name: 'Ulukutek Leunca',
    emoji: '🥘',
    tagline: 'Oncom gurih berpadu leunca renyah dan kemangi segar khas tanah Sunda.',
    ingredients: ['Oncom Bandung', 'Leunca Segar', 'Bawang & Cabai', 'Kencur', 'Daun Kemangi'],
    defaultUnlocked: true,
    unlockHint: 'Tersedia sejak dapur terbuka.',
    steps: [
      {
        title: 'Tumis Bumbu Halus',
        instruction: 'Tumis bumbu halus kencur dan bawang di api sedang sampai harum.',
        requiredHeat: 'sedang',
        durationSec: 3,
        displayMinutes: '~3 mnt',
        actionType: 'tumis',
      },
      {
        title: 'Masukkan Oncom & Air',
        instruction: 'Masukkan oncom hancur dan sedikit air, aduk merata.',
        requiredHeat: 'sedang',
        durationSec: 5,
        displayMinutes: '~5 mnt',
        actionType: 'tumis',
      },
      {
        title: 'Masukkan Leunca',
        instruction: 'Tambahkan leunca segar, masak sebentar agar tetap renyah.',
        requiredHeat: 'sedang',
        durationSec: 4,
        displayMinutes: '~4 mnt',
        actionType: 'tumis',
      },
      {
        title: 'Daun Kemangi Terakhir',
        instruction: 'Masukkan kemangi di akhir, aduk cepat lalu segera angkat!',
        requiredHeat: 'kecil',
        durationSec: 2,
        displayMinutes: '~1 mnt',
        actionType: 'tumis',
      },
    ],
  },
  {
    id: 'ayam_lengkuas',
    name: 'Ayam Goreng Lengkuas',
    emoji: '🍗',
    tagline: 'Resep rahasia Mamah! Rempah lengkuas gurih renyah bikin nasi cepat habis.',
    ingredients: ['Ayam Potong', 'Lengkuas Parut', 'Kunyit & Bawang', 'Serai & Salam', 'Minyak Goreng'],
    defaultUnlocked: false,
    unlockHint: 'Terbuka di Bab 6 dari Mamah atau Misi Mingguan.',
    steps: [
      {
        title: 'Marinasi Rempah',
        instruction: 'Balurkan ayam dengan bumbu ulek dan lengkuas parut hingga meresap.',
        requiredHeat: 'tanpa_api',
        durationSec: 4,
        displayMinutes: '30-60 mnt',
        actionType: 'ulek',
      },
      {
        title: 'Ungkep Api Kecil',
        instruction: 'Ungkep ayam dengan api kecil hingga bumbu meresap dan empuk.',
        requiredHeat: 'kecil',
        durationSec: 7,
        displayMinutes: '30 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Goreng Keemasan',
        instruction: 'Goreng ayam & serundeng lengkuas di api sedang sampai kuning renyah!',
        requiredHeat: 'sedang',
        durationSec: 5,
        displayMinutes: '~7 mnt',
        actionType: 'tumis',
      },
    ],
  },
  {
    id: 'pepes_ikan_mas',
    name: 'Pepes Ikan Mas',
    emoji: '🐟',
    tagline: 'Harum daun pisang panggang dan kemangi—favorit akhir pekan.',
    ingredients: ['Ikan Mas Segar', 'Jeruk Nipis', 'Bumbu Kuning', 'Daun Kemangi', 'Daun Pisang'],
    defaultUnlocked: false,
    unlockHint: 'Terbuka lewat Misi Mingguan.',
    steps: [
      {
        title: 'Lumuri Jeruk Nipis',
        instruction: 'Lumuri ikan mas dengan jeruk nipis dan garam, diamkan biar tidak amis.',
        requiredHeat: 'tanpa_api',
        durationSec: 4,
        displayMinutes: '15 mnt',
        actionType: 'diamkan',
      },
      {
        title: 'Layukan Daun & Bungkus',
        instruction: 'Layukan daun pisang di api kecil, balut ikan dengan bumbu dan kemangi.',
        requiredHeat: 'kecil',
        durationSec: 4,
        displayMinutes: 'Bungkus rapi',
        actionType: 'panggang',
      },
      {
        title: 'Kukus di Dandang',
        instruction: 'Kukus dalam dandang beruap hingga bumbu meresap sampai ke tulang.',
        requiredHeat: 'sedang',
        durationSec: 7,
        displayMinutes: '45 mnt',
        actionType: 'kukus',
      },
      {
        title: 'Panggang Tanpa Minyak',
        instruction: 'Panggang bungkusan daun pisang sambil dibalik hingga harum berasap!',
        requiredHeat: 'sedang',
        durationSec: 5,
        displayMinutes: '10-15 mnt',
        actionType: 'panggang',
      },
    ],
  },
  {
    id: 'semur_jengkol',
    name: 'Semur Jengkol',
    emoji: '🍲',
    tagline: 'Legit dan bikin nagih... tapi hati-hati pasangan menjauh sampai sikat gigi!',
    ingredients: ['Jengkol Tua', 'Kecap Manis', 'Kemiri & Bawang', 'Cengkeh & Kayu Manis', 'Gula Merah'],
    jengkolEffect: true,
    defaultUnlocked: true,
    unlockHint: 'Tersedia sejak dapur terbuka.',
    steps: [
      {
        title: 'Rebus & Memarkan',
        instruction: 'Rebus jengkol sampai empuk di api sedang, lalu memarkan di cobek.',
        requiredHeat: 'sedang',
        durationSec: 6,
        displayMinutes: '30-45 mnt',
        actionType: 'rebus',
      },
      {
        title: 'Masak Kuah Semur',
        instruction: 'Masak bersama bumbu kecap dan rempah dengan api kecil sampai kuah mengental!',
        requiredHeat: 'kecil',
        durationSec: 6,
        displayMinutes: '~20 mnt',
        actionType: 'rebus',
      },
    ],
  },
];

export const RECIPE_MAP = Object.fromEntries(SUNDA_RECIPES.map((r) => [r.id, r]));

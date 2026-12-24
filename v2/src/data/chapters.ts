import type { ActiveScene, SaveState } from '../types/game';

export interface ChapterMeta {
  no: number;
  title: string;
  daysLabel: string;
  summary: string;
  rewardText: string;
}

export const CHAPTERS_SEASON_1: ChapterMeta[] = [
  { no: 1, title: 'Kunci Rumah Pertama', daysLabel: 'Hari 1–2', summary: 'Rumah kontrakan kosong, hitung amplop kondangan, beli kasur, pasang foto nikah dari Bu Sari.', rewardText: 'Foto Nikah + 10 Koin Cinta' },
  { no: 2, title: 'Cari Kerja', daysLabel: 'Hari 3–8', summary: 'Buat CV, telepon mertua "geus gawé can?", interview 4 pertanyaan, hingga hari pertama kerja.', rewardText: 'Rp25.000 + Menu Karier' },
  { no: 3, title: 'Gaji Pertama', daysLabel: 'Hari 26–31', summary: 'Gaji prorata pertama, beli kompor & panci, masak perdana Sayur Asem, lalu atur Sistem Amplop.', rewardText: 'Resep Sayur Asem + 10 Koin Cinta' },
  { no: 4, title: 'Tetangga Oh Tetangga', daysLabel: 'Hari 34–47', summary: 'Syukuran warga, drama batas pagar Pak Darto–Pak Budi, gosip helm pink, teh Bu Mimin, bangun halaman.', rewardText: 'Resep Nasi Liwet + Warga Tetap' },
  { no: 5, title: 'PS5 atau Pangandaran', daysLabel: 'Hari 83–91', summary: 'Tabungan terkumpul—konflik PS5 vs liburan ke laut, Dua Celengan, hingga rahasia amplop Hari 1.', rewardText: 'Bingkai Foto Pantai / Stik PS Mini' },
  { no: 6, title: 'Mertua Datang', daysLabel: 'Hari 92–98', summary: 'Mamah menginap seminggu bawa karung beras, drama dapur, cerita masa lalu Mamah, & Akhir Musim 1.', rewardText: 'Cobek Warisan + Akhir Musim 1' },
];

import { CHAPTERS_SEASON_2, buildSeason2Scene } from './chaptersSeason2';
import { buildCinematicBab1Scene } from './cinematicBab1';
import { buildBridgeScene } from './bridgeScenes';

export const CHAPTERS_ALL: ChapterMeta[] = [...CHAPTERS_SEASON_1, ...CHAPTERS_SEASON_2];

export function fillVars(text: string, s: SaveState): string {
  const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
  const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
  return text
    .replaceAll('{SUAMI}', suamiName)
    .replaceAll('{ISTRI}', istriName)
    .replaceAll('{BAYI}', s.flags.BABY_NAME || 'Dedek')
    .replaceAll('{KERJA_SUAMI}', s.suami.career.companyName || 'Kantor')
    .replaceAll('{KERJA_ISTRI}', s.istri.career.companyName || 'Tempat Kerja');
}

export function buildStoryScene(sceneId: string, s: SaveState): ActiveScene | null {
  if (sceneId === '1.1' || sceneId === '1.2' || sceneId === '1.3' || sceneId === '1.4' || sceneId === '1.5' || sceneId === '1.6') {
    return buildCinematicBab1Scene(sceneId, s);
  }
  if (['J1', 'J2', 'J3', 'J4', 'J5', 'J6', 'J7', 'C1', 'C2'].includes(sceneId)) {
    return buildBridgeScene(sceneId, s);
  }
  const f = (t: string) => fillVars(t, s);

  switch (sceneId) {
    // ================= BAB 2 =================
    case '2.1':
      return {
        id: '2.1',
        kind: 'story',
        chapter: 2,
        title: 'Bab 2 · Menyusun CV',
        subtitle: 'Hari 3, 08.00 · Saatnya mencari pekerjaan',
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: f('Keahlian {SUAMI} apa?') },
          { speaker: s.suami.name, text: 'Sabar.' },
          { speaker: s.istri.name, text: 'Yang bisa dibuktikan, A.' },
          { speaker: 'Narasi', text: 'Pilih strategi CV kalian sebelum mengirim lamaran di menu Karier (maksimal 3 tempat hari ini).', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Tulis CV jujur apa adanya', sub: '(*) Interview normal tanpa pertanyaan jebakan', isDefault: true },
          { id: '2', label: 'Lebihkan sedikit: tulis "Mahir Excel"', sub: 'Peluang dipanggil lebih tinggi, tapi siap-siap ditanya VLOOKUP!' },
        ],
      };

    case '2.2':
      return {
        id: '2.2',
        kind: 'story',
        chapter: 2,
        title: 'Bab 2 · Telepon Mertua',
        subtitle: 'Hari 4, 19.00 · Dering telepon dari Mamah',
        chooser: 'istri',
        lines: [
          { speaker: 'Mamah (Telepon)', text: 'Geus gawé can? (Sudah kerja belum?)' },
          { speaker: s.suami.name, text: 'Nuju diusahakeun, Mah. (Sedang diusahakan, Mah.)' },
          { speaker: 'Mamah (Telepon)', text: 'Si Asep anak Bu Euis mah udah jadi supervisor.' },
          { speaker: 'Narasi', text: f('{ISTRI} mendengar percakapan itu dari arah dapur.'), tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Ambil telepon: "Doakan aja, Mah."', sub: 'PERCAYA suami +5 · Mamah ikut mendoakan' },
          { id: '2', label: 'Diam, lalu buatkan teh hangat untuk suami', sub: 'RINDU suami -5' },
          { id: '3', label: '"Kenapa nggak dibela, A?"', sub: 'KESAL keduanya +5' },
        ],
      };

    case '2.3':
      return {
        id: '2.3',
        kind: 'story',
        chapter: 2,
        title: 'Bab 2 · Surat Penolakan Pertama',
        subtitle: 'Hari 4, 20.00 · Email masuk di HP',
        chooser: 'istri',
        lines: [
          { speaker: 'Email HRD', text: 'Terima kasih atas minat Anda. Mohon maaf, kami memilih kandidat lain yang lebih sesuai.', tone: 'wa' },
          { speaker: 'Narasi', text: 'Satu lamaran kerja ditolak. Suasana di ruang tamu mendadak hening.', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: '"Mereka yang rugi nggak terima kamu."', sub: 'RINDU -5 · Semangat naik lagi' },
          { id: '2', label: '"Coba kita baca lagi CV-nya bareng."', sub: 'Bonus skor interview +1 besok!' },
          { id: '3', label: '"Kan udah dibilangin dari kemarin."', sub: 'KESAL pasangan +10' },
        ],
      };

    case '2.5': {
      const both = Boolean(s.suami.career.jobId && s.istri.career.jobId);
      const one = Boolean(s.suami.career.jobId) !== Boolean(s.istri.career.jobId);
      if (both) {
        return {
          id: '2.5',
          kind: 'story',
          chapter: 2,
          title: 'Bab 2 · Kabar Pengumuman Kerja',
          subtitle: 'Hari 7, 19.00 · Keduanya Diterima!',
          chooser: 'berdua',
          lines: [
            { speaker: s.istri.name, text: f('A... {KERJA_ISTRI} nerima Neng!') },
            { speaker: s.suami.name, text: f('Aa juga! {KERJA_SUAMI}!') },
            { speaker: 'Bu Mimin (WA)', text: 'Itu yang teriak-teriak rumah nomor berapa ya? 😁', tone: 'wa' },
          ],
          choices: [
            { id: '1', label: 'Alhamdulillah! Syukuri berdua & siap kerja Hari 8!', sub: '(*) Mulai bekerja resmi di Hari 8', isDefault: true },
          ],
        };
      }
      if (one) {
        return {
          id: '2.5',
          kind: 'story',
          chapter: 2,
          title: 'Bab 2 · Kabar Pengumuman Kerja',
          subtitle: 'Hari 7, 19.00 · Baru Satu yang Diterima',
          chooser: 'berdua',
          lines: [
            { speaker: 'Pasangan', text: 'Selamat, ya...' },
            { speaker: 'Yang Diterima', text: 'Kok senyumnya setengah?' },
          ],
          choices: [
            { id: '1', label: '"Bangga banget, cuma agak minder belum dapet."', sub: '(*) PERCAYA pasangan +5 · Raka membantu referensi Kafe Maya!', isDefault: true },
            { id: '2', label: '"Nggak apa-apa."', sub: 'KESAL pasangan +5 · Masih bisa melamar lagi lewat Raka' },
          ],
        };
      }
      return {
        id: '2.5',
        kind: 'story',
        chapter: 2,
        title: 'Bab 2 · Bantuan Sahabat',
        subtitle: 'Hari 7, 19.00 · Pesan dari Raka',
        chooser: 'berdua',
        lines: [
          { speaker: 'Raka (WA)', text: 'Bro, kafe Kak Maya butuh orang cepat. Bilang aja dari saya, pasti langsung masuk!', tone: 'wa' },
          { speaker: 'Narasi', text: 'Berkat referensi Raka, jalan rezeki terbuka dan kalian mulai bekerja!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Terima bantuan Raka dengan penuh syukur!', sub: '(*) Langsung diterima & mulai kerja', isDefault: true },
        ],
      };
    }

    case '2.6':
      return {
        id: '2.6',
        kind: 'story',
        chapter: 2,
        title: 'Bab 2 · Hari Pertama Kerja',
        subtitle: 'Hari 8, 06.30 · Pagi penuh semangat',
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: f('Kerah {SUAMI} kelipet.') },
          { speaker: s.suami.name, text: 'Sengaja, biar dibenerin Neng.' },
        ],
        choices: [
          { id: '1', label: 'Berangkat bareng sambil ngobrol di jalan', sub: '(*) RINDU keduanya -10', isDefault: true },
          { id: '2', label: 'Sendiri-sendiri supaya tidak telat', sub: 'Bonus kinerja tepat waktu +3!' },
        ],
      };

    // ================= BAB 3 =================
    case '3.1':
      return {
        id: '3.1',
        kind: 'story',
        chapter: 3,
        title: 'Bab 3 · Slip Gaji Pertama',
        subtitle: 'Hari 26, 17.30 · Jumat Minggu ke-4',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Dua slip gaji diletakkan berdampingan di lantai. Gaji prorata bulan pertama akhirnya cair!', tone: 'narasi' },
          { speaker: s.suami.name, text: 'Neng, kita kaya.' },
          { speaker: s.istri.name, text: 'Foto dulu, A. Sebelum hilang.' },
        ],
        choices: [
          { id: '1', label: 'Buat daftar kebutuhan dulu', sub: '(*) PERCAYA keduanya +5 · Diskon kompor Rp25.000 besok!', isDefault: true },
          { id: '2', label: 'Makan enak malam ini (Rp75.000)', sub: 'UANG -75.000 · RINDU keduanya -10', cost: 75000 },
          { id: '3', label: 'Pegang gaji masing-masing', sub: 'PERCAYA keduanya -5' },
        ],
      };

    case '3.2': {
      const fullCost = s.flags.DISKON_KOMPOR ? 425000 : 450000;
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '3.2',
        kind: 'story',
        chapter: 3,
        title: 'Bab 3 · Beli Kompor & Peralatan Dapur',
        subtitle: 'Hari 27, 09.00 · Toko Bu Ratna',
        chooser: 'berdua',
        lines: [
          { speaker: 'Bu Ratna', speakerKey: 'bu_ratna', text: 'Kompor, selang, sama gasnya 350 ribu. Tambah panci, wajan, sama cobek 100 ribu.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Bisa kurang, Bu?' },
          { speaker: 'Bu Ratna', speakerKey: 'bu_ratna', text: 'Bisa. Kurang gasnya.' },
          {
            speaker: 'Narasi',
            speakerKey: 'narasi',
            text: s.flags.DISKON_KOMPOR
              ? 'Karena kemarin bikin daftar belanja rapi, Bu Ratna kasih diskon Rp25.000 untuk paket lengkap!'
              : 'Dapur rumah akhirnya terbuka & biaya makan turun dari Rp25.000 jadi Rp15.000/hari.',
            tone: 'narasi',
          },
        ],
        choices: [
          {
            id: '1',
            label: 'Paket kompor + panci & cobek lengkap',
            cost: fullCost,
            isDefault: true,
            reactions: [
              { speaker: 'Bu Ratna', speakerKey: 'bu_ratna', text: 'Nah, ini baru siap buka warung kecil di rumah.' },
              { speaker: suamiName, speakerKey: 'suami', text: 'Siap, Bu. Malam ini langsung masak Sayur Asem!' },
            ],
            toastNote: 'Dapur lengkap terbuka! Biaya makan turun jadi Rp15.000/hari.',
          },
          {
            id: '2',
            label: 'Beli kompor dulu, panci & cobek menyusul',
            cost: 350000,
            reactions: [
              { speaker: istriName, speakerKey: 'istri', text: 'Hemat seratus ribu dulu, nanti kita cicil belinya pelan-pelan.' },
              { speaker: 'Bu Ratna', speakerKey: 'bu_ratna', text: 'Pinter ngatur uang. Ibu titip panci pinjaman buat malam ini ya.' },
            ],
            toastNote: 'Lebih hemat Rp100.000! Dapur tetap terbuka untuk masak.',
          },
          ...(s.money < 350000
            ? [
                {
                  id: '3',
                  label: 'Pakai dulu tabungan dompet / cicil ke Bu Ratna',
                  reactions: [
                    { speaker: 'Bu Ratna', speakerKey: 'bu_ratna' as const, text: 'Nggak apa-apa, bayar seadanya dulu. Namanya juga baru mulai berumah tangga.' },
                  ],
                  toastNote: 'Bu Ratna membantu! Dapur tetap terbuka tanpa macet.',
                },
              ]
            : []),
        ],
      };
    }

    case '3.3_b1':
      return {
        id: '3.3_b1',
        kind: 'story',
        chapter: 3,
        title: 'Bab 3 · Masak Perdana (Bintang 1)',
        subtitle: 'Hari 27, 17.30 · Meja makan pertama',
        chooser: 'suami',
        lines: [
          { speaker: 'Narasi', text: 'Sayur asem perdana selesai disajikan... rasanya agak terlalu asin.', tone: 'narasi' },
          { speaker: s.istri.name, text: 'Jujur aja, A.' },
        ],
        choices: [
          { id: '1', label: '"Asin, tapi Aa habisin."', sub: 'PERCAYA istri +5 · Istri tersenyum lega' },
          { id: '2', label: '"Enak, kok." (minum tiga gelas air)', sub: 'KESAL istri +5 · Ketahuan bohong' },
          { id: '3', label: '"Kita beli bakso, yuk." (Rp25.000)', sub: 'UANG -25.000 · KESAL istri +10', cost: 25000 },
        ],
      };

    case '3.4': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '3.4',
        kind: 'story',
        chapter: 3,
        title: 'Bab 3 · Gelombang Uang Keluar',
        subtitle: 'Hari 29 · Tagihan & Kewajiban Bulanan Pertama',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Arisan & kiriman orang tua (Rp250.000) · Kondangan sepupu (Rp100.000) · Listrik, air & iuran (Rp125.000). Total: Rp475.000.', tone: 'narasi' },
          { speaker: istriName, speakerKey: 'istri', text: 'Kondangan seratus?' },
          { speaker: suamiName, speakerKey: 'suami', text: 'Dia ngasih kita seratus.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Jadi nikahan itu arisan, ya?' },
        ],
        choices: [
          {
            id: '1',
            label: 'Lunasi semua sekarang biar lega',
            cost: 475000,
            isDefault: true,
            reactions: [
              { speaker: suamiName, speakerKey: 'suami', text: 'Lunas semua, bulan ini tidur nyenyak tanpa kepikiran tagihan.' },
            ],
            toastNote: 'Semua tagihan & kewajiban bulan ini resmi lunas!',
          },
          {
            id: '2',
            label: 'Bayar tagihan wajib & kondangan dulu, arisan dihitung ulang',
            cost: 225000,
            reactions: [
              { speaker: istriName, speakerKey: 'istri', text: 'Listrik dan kondangan aman dulu, sisanya kita rapikan biar uang makan nggak mepet.' },
            ],
            toastNote: 'Tagihan wajib lunas! Kas makan bulan ini lebih aman.',
          },
          ...(s.money < 225000
            ? [
                {
                  id: '3',
                  label: 'Pakai sisa saldo & atur ulang dari dompet masing-masing',
                  reactions: [
                    { speaker: istriName, speakerKey: 'istri' as const, text: 'Nanti kita transfer gaji ke Uang Bersama biar bulan depan lebih rapi ya, A.' },
                  ],
                  toastNote: 'Tagihan ditangani sementara tanpa mengunci cerita!',
                },
              ]
            : []),
        ],
      };
    }

    case '3.5': {
      const lines: ActiveScene['lines'] = [
        { speaker: s.istri.name, text: `A, sisanya tinggal Rp${Math.max(0, s.money).toLocaleString('id-ID')}.` },
        { speaker: s.suami.name, text: 'Baru lima hari, Neng.' },
        { speaker: s.istri.name, text: 'Makanya Neng nanya.' },
      ];
      if (s.flags.TENANG_ADA_AA) {
        lines.push(
          { speaker: s.istri.name, text: 'Katanya tenang, ada Aa.' },
          { speaker: s.suami.name, text: 'Aa-nya ada. Uangnya yang nggak ada.' }
        );
      }
      return {
        id: '3.5',
        kind: 'story',
        chapter: 3,
        title: 'Bab 3 · Ke Mana Gajinya?',
        subtitle: 'Hari 31, 20.00 · Evaluasi Keuangan Berdua',
        chooser: 'berdua',
        lines,
        choices: [
          { id: '1', label: 'Sistem amplop: makan, transport, tagihan, tabungan', sub: '(*) PERCAYA keduanya +10 · Membuka menu Tabungan', isDefault: true },
          { id: '2', label: 'Istri memegang semua uang', sub: 'LELAH istri +5' },
          { id: '3', label: 'Suami memegang semua uang', sub: 'LELAH suami +5' },
        ],
      };
    }

    // ================= BAB 4 =================
    case '4.1':
      return {
        id: '4.1',
        kind: 'story',
        chapter: 4,
        title: 'Bab 4 · Syukuran Rumah',
        subtitle: 'Hari 34, 16.00 · Tamu membludak!',
        chooser: 'berdua',
        lines: [
          { speaker: s.suami.name, text: 'Yang diundang sepuluh orang, kan?' },
          { speaker: s.istri.name, text: 'Iya.' },
          { speaker: s.suami.name, text: 'Itu di depan ada dua puluh tiga.' },
        ],
        choices: [
          { id: '1', label: 'Pesan nasi kotak lengkap (Rp150.000)', sub: 'UANG -150.000 · Hubungan semua warga +10', cost: 150000 },
          { id: '2', label: 'Masak Nasi Liwet sendiri (Rp75.000)', sub: '(*) UANG -75.000, LELAH +10 · Buka mini-game Nasi Liwet!', isDefault: true, cost: 75000 },
          { id: '3', label: 'Sajikan teh hangat dan gorengan (Rp40.000)', sub: 'UANG -40.000 · Hubungan warga +5', cost: 40000 },
          ...(s.money < 40000
            ? [
                {
                  id: '4',
                  label: 'Potluck sederhana dibantu tetangga',
                  reactions: [
                    { speaker: 'Bu Sari', speakerKey: 'bu_sari' as const, text: 'Nggak usah sungkan, Ibu bawain pisang rebus buat nemenin teh!' },
                  ],
                  toastNote: 'Tetangga membantu! Syukuran tetap hangat tanpa biaya.',
                },
              ]
            : []),
        ],
      };

    case '4.2':
      return {
        id: '4.2',
        kind: 'story',
        chapter: 4,
        title: 'Bab 4 · Rebutan Batas Pagar',
        subtitle: 'Hari 35, 08.00 · Kerja bakti warga',
        chooser: 'suami',
        lines: [
          { speaker: 'Narasi', text: 'Kerja bakti pagi. Pak Darto dan Pak Budi berdiri tegang di depan satu patok kayu.', tone: 'narasi' },
          { speaker: 'Pak Darto', text: 'Patok ini dulu di sana.' },
          { speaker: 'Pak Budi', text: 'Patok mah nggak punya kaki, To.' },
          { speaker: 'Pak Darto', text: 'Makanya saya curiga sama yang punya kaki.' },
        ],
        choices: [
          { id: '1', label: 'Ajak ukur bareng memakai surat tanah', sub: 'DAMAI_PAGAR = YA · Diingat sampai Bab 12!' },
          { id: '2', label: 'Bela Pak Darto', sub: 'Pak Darto +10, Pak Budi -10' },
          { id: '3', label: 'Bela Pak Budi', sub: 'Pak Budi +10, Pak Darto -10' },
          { id: '4', label: 'Pura-pura sibuk mencabut rumput', sub: 'LELAH +5' },
        ],
      };

    case '4.3': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '4.3',
        kind: 'story',
        chapter: 4,
        title: 'Bab 4 · Gosip Helm Pink',
        subtitle: 'Hari 40, 17.00 · Depan pagar rumah',
        chooser: 'istri',
        lines: [
          { speaker: 'Bu Mimin', speakerKey: 'bu_mimin', text: 'Neng, kemarin Aa diboncengin perempuan, ya?' },
          { speaker: istriName, speakerKey: 'istri', text: 'Perempuan siapa, Bu?' },
          { speaker: 'Bu Mimin', speakerKey: 'bu_mimin', text: 'Saya nggak bilang apa-apa, ya. Cuma helmnya pink.' },
        ],
        choices: [
          {
            id: '1',
            label: `Tanya langsung ke ${suamiName} dengan tenang`,
            reactions: [
              { speaker: suamiName, speakerKey: 'suami', text: 'Helm pink itu Aa yang pake, Neng! Motor mogok, helm Nina cuma satu ukuran.' },
              { speaker: istriName, speakerKey: 'istri', text: 'Oh ya ampun, kirain siapa... untung Neng tanya baik-baik.' },
            ],
            toastNote: `${suamiName} lega karena ditanya langsung dengan tenang.`,
          },
          {
            id: '2',
            label: 'Diam dan jawab "terserah"',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: `${suamiName} bingung setengah sore, lalu baru cerita malamnya soal motor mogok dan helm Nina.`, tone: 'narasi' },
              { speaker: istriName, speakerKey: 'istri', text: 'Kenapa nggak bilang dari kemarin sih? Kan Neng jadi keburu kesel...' },
            ],
            toastNote: `${istriName} agak malu karena sempat salah sangka.`,
          },
          {
            id: '3',
            label: 'Tanya Nina dulu di toko bunga',
            reactions: [
              { speaker: 'Nina', speakerKey: 'narasi', text: `Loh, itu helm saya dipake ${suamiName}! Motornya mogok, suaminya malu banget pake helm pink.` },
              { speaker: suamiName, speakerKey: 'suami', text: 'Neng mah bikin gosip satu toko bunga ikut ketawa deh.' },
            ],
            toastNote: 'Nina jadi makin akrab, walau suami sedikit malu.',
          },
        ],
      };
    }

    case '4.4':
      return {
        id: '4.4',
        kind: 'story',
        chapter: 4,
        title: 'Bab 4 · Dua Cangkir Teh Bu Mimin',
        subtitle: 'Hari 42, 16.00 · Teras rumah Bu Mimin',
        chooser: 'istri',
        lines: [
          { speaker: 'Narasi', text: 'Di meja teras Bu Mimin ada dua cangkir teh hangat, satu tidak pernah diminum.', tone: 'narasi' },
          { speaker: 'Bu Mimin', text: 'Kebiasaan bikin dua. Bapak udah tiga tahun nggak ada.' },
        ],
        choices: [
          { id: '1', label: 'Duduk menemani dan meminum teh itu', sub: 'TEMAN_MIMIN = YA · Bu Mimin terharu (+15)' },
          { id: '2', label: 'Minta Bu Mimin berhenti bergosip', sub: 'Bu Mimin -5, gosip berkurang' },
          { id: '3', label: 'Pamit pulang dengan sopan', sub: 'Tidak ada perubahan' },
        ],
      };

    case '4.5':
      return {
        id: '4.5',
        kind: 'story',
        chapter: 4,
        title: 'Bab 4 · Membangun Halaman Pagar',
        subtitle: 'Hari 47, 08.00 · Kesepakatan Berdua',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Halaman tanah kosong di bagian pagar akhirnya siap kalian ubah bersama! Pilih konsep halaman yang disepakati berdua:', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Kebun sayur & pagar kayu (Rp50.000)', sub: '(*) Biaya makan turun -Rp1.000/hari · Tampil nyata di 3D!', isDefault: true, cost: 50000 },
          { id: '2', label: 'Taman bunga dari Nina & pagar putih (Rp50.000)', sub: 'RINDU turun 2 per hari · Tampil nyata di 3D!', cost: 50000 },
          { id: '3', label: 'Kursi teras santai & meja teh (Rp75.000)', sub: 'LELAH turun 2 per hari · Tampil nyata di 3D!', cost: 75000 },
          ...(s.money < 50000
            ? [
                {
                  id: '4',
                  label: 'Rapikan halaman dulu pakai bibit pemberian Pak Budi',
                  reactions: [
                    { speaker: 'Pak Budi', speakerKey: 'pak_budi' as const, text: 'Nih bibit cabai sama tomat, tanam aja dulu. Pelan-pelan jadi kebun cantik.' },
                  ],
                  toastNote: 'Pak Budi memberi bibit! Kebun sayur sederhana mulai tumbuh.',
                },
              ]
            : []),
        ],
      };

    // ================= BAB 5 =================
    case '5.1': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      const lines: ActiveScene['lines'] = [
        { speaker: suamiName, speakerKey: 'suami', text: 'Neng, PS5 lagi diskon. Cuma tiga juta setengah.' },
        { speaker: istriName, speakerKey: 'istri', text: 'Cuma? Aa, kita nikah belum pernah jalan-jalan.' },
        { speaker: suamiName, speakerKey: 'suami', text: 'Kan Aa kerja tiap hari, pengen hiburan di rumah.' },
        { speaker: istriName, speakerKey: 'istri', text: 'Neng juga kerja, A. Neng mah pengen lihat laut.' },
      ];
      if (s.flags.J7_PROMISE === 'laut_dulu') {
        lines.push({ speaker: istriName, speakerKey: 'istri', text: 'Kemarin di depan Kafe Maya Aa bilang ke laut dulu, loh.' });
      } else if (s.flags.J7_PROMISE === 'dua_celengan') {
        lines.push({ speaker: istriName, speakerKey: 'istri', text: 'Bukannya kemarin kita sepakat nabung dua celengan bareng?' });
      } else if (s.flags.J7_PROMISE === 'jangan_rahasia') {
        lines.push({ speaker: istriName, speakerKey: 'istri', text: 'Inget janji kemarin ya, A—jangan ada yang beli diam-diam.' });
      }
      return {
        id: '5.1',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · PS5 atau Pangandaran?',
        subtitle: 'Hari 83, 19.00 · Konflik Tabungan Pertama',
        chooser: 'suami',
        isDrama: true,
        lines,
        choices: [
          {
            id: '1',
            label: 'Beli diam-diam (DP Rp1.000.000 + cicilan Rp500rb×5)',
            cost: 1000000,
          },
          { id: '2', label: 'Liburan ke Pangandaran dulu' },
          { id: '3', label: 'Dua celengan (Ikan Laut & Robot PS5)' },
          {
            id: '4',
            label: 'Beli PS5 bekas dari Raka dengan izin istri',
            cost: 1800000,
          },
        ],
      };
    }

    case '5.2A':
      return {
        id: '5.2A',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Paket Besar di Depan Pintu',
        subtitle: 'Hari 85, 16.30 · Drama Terbongkar',
        chooser: 'suami',
        isDrama: true,
        lines: [
          { speaker: 'Kurir', text: 'Paket, Bu. Berat, isinya PS5.' },
          { speaker: s.istri.name, text: '...Isinya apa, Mas?' },
          { speaker: 'Bu Mimin (WA)', text: 'Wah rumah Aa dapet kiriman gede banget (mengirim foto 📸)', tone: 'wa' },
          { speaker: s.istri.name, text: 'Neng nggak marah soal barangnya.' },
          { speaker: s.istri.name, text: 'Neng tahu dari kurir, A. Dari kurir.' },
        ],
        choices: [
          { id: '1', label: '"Aa salah. Aa beli tanpa bilang ke Neng."', sub: 'KESAL istri -25, PERCAYA istri +5' },
          { id: '2', label: 'Kembalikan paketnya & batalkan cicilan', sub: 'DP kembali Rp900.000, PS5 = TIDAK, KESAL istri -30' },
          { id: '3', label: '"Kan uang Aa juga."', sub: 'KESAL istri +20 · Memicu adegan marah!' },
        ],
      };

    case '5.2B': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '5.2B',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Main di Rumah Raka',
        subtitle: 'Hari 86, 22.30 · Chat WA malam hari',
        chooser: 'istri',
        lines: [
          { speaker: `${istriName} (WA)`, speakerKey: 'istri', text: 'A, di mana?', tone: 'wa' },
          { speaker: `${suamiName} (WA)`, speakerKey: 'suami', text: 'Bentar, Neng. Satu match lagi.', tone: 'wa' },
          { speaker: `${istriName} (WA)`, speakerKey: 'istri', text: 'Match yang tadi jam 8 juga satu lagi.', tone: 'wa' },
        ],
        choices: [
          {
            id: '1',
            label: 'Kirim WA santai: "Jangan lupa martabak ya, A."',
            cost: 25000,
            reactions: [
              { speaker: `${suamiName} (WA)`, speakerKey: 'suami', text: 'Haha iya ampun Neng, Aa langsung pulang bawa martabak keju!', tone: 'wa' },
            ],
            toastNote: `${suamiName} pulang cepat membawa martabak hangat.`,
          },
          {
            id: '2',
            label: 'Telepon langsung tanya jam pulang',
            reactions: [
              { speaker: suamiName, speakerKey: 'suami', text: 'Maaf Neng, keasyikan main. Sepuluh menit lagi Aa di depan pintu.' },
            ],
            toastNote: 'Komunikasi langsung membuat hati lebih tenang.',
          },
          {
            id: '3',
            label: 'Biarkan dulu, bahas baik-baik besok pagi',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: `${suamiName} pulang larut, dan kalian menyisakan obrolan tenang untuk esok pagi.`, tone: 'narasi' },
            ],
            toastNote: 'Ada sedikit ganjalan sampai dibahas besok pagi.',
          },
        ],
      };
    }

    case '5.2C': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '5.2C',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Dua Celengan',
        subtitle: 'Hari 84, 20.00 · Celengan Ikan & Robot',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Di atas meja kini berdiri dua celengan: celengan ikan untuk ke laut, celengan robot untuk PS5.', tone: 'narasi' },
          { speaker: suamiName, speakerKey: 'suami', text: 'Kok ikannya lebih gendut?' },
          { speaker: istriName, speakerKey: 'istri', text: 'Ikannya rajin makan, A.' },
        ],
        choices: [
          {
            id: '1',
            label: 'Bagi 50/50 seimbang ke ikan & robot',
            isDefault: true,
            reactions: [
              { speaker: istriName, speakerKey: 'istri', text: 'Adil! Dua-duanya makin gendut bareng.' },
            ],
            toastNote: 'Tabungan Dua Celengan aktif dengan porsi seimbang!',
          },
          {
            id: '2',
            label: 'Fokuskan ke celengan ikan dulu (ke laut lebih cepat)',
            reactions: [
              { speaker: suamiName, speakerKey: 'suami', text: 'Siap, kita lihat ombak dulu baru main bareng di rumah.' },
            ],
            toastNote: 'Target liburan laut diprioritaskan lebih dulu.',
          },
          {
            id: '3',
            label: 'Fokuskan ke celengan robot dulu',
            reactions: [
              { speaker: istriName, speakerKey: 'istri', text: 'Boleh, tapi nanti Neng harus menang pas main pertama ya!' },
            ],
            toastNote: 'Target PS5 bersama diprioritaskan lebih dulu.',
          },
        ],
      };
    }

    case '5.2D': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '5.2D',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · PS5 Bekas Raka',
        subtitle: 'Hari 84, 15.00 · Serah terima di teras',
        chooser: 'suami',
        lines: [
          { speaker: 'Raka', speakerKey: 'raka', text: 'Aman, bro. Cuma kadang kipasnya bunyi kayak pesawat mau lepas landas.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Yang penting izin dulu ya, A. Nanti Neng ikut main juga!' },
        ],
        choices: [
          {
            id: '1',
            label: 'Pasang langsung di ruang tamu sekarang',
            reactions: [
              { speaker: suamiName, speakerKey: 'suami', text: 'Bismillah, semoga kipasnya aman terus!' },
            ],
            toastNote: 'PS5 terpasang di ruang tamu!',
          },
          {
            id: '2',
            label: 'Tes colok & bersihkan debu bareng Raka dulu',
            reactions: [
              { speaker: 'Raka', speakerKey: 'raka', text: 'Nah gitu teliti, bro. Debunya lumayan nih, jadi lebih adem!' },
            ],
            toastNote: 'PS5 dibersihkan dulu—risiko rusak di Hari 87 berkurang.',
          },
        ],
      };
    }

    case '5.2D_rusak':
      return {
        id: '5.2D_rusak',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Suara Pesawat Berhenti',
        subtitle: 'Hari 87, 20.00 · PS5 bekas Raka mogok!',
        chooser: 'suami',
        lines: [
          { speaker: 'Narasi', text: 'Tiba-tiba layar TV gelap dan PS5 bekas dari Raka mengeluarkan bunyi "beep" panjang lalu mati.', tone: 'narasi' },
          { speaker: s.istri.name, text: 'Pesawatnya mendarat darurat, A...' },
        ],
        choices: [
          { id: '1', label: 'Servis ke tukang elektronik (Rp200.000)', sub: 'UANG -200.000 · PS5 kembali normal', cost: 200000 },
          { id: '2', label: 'Kembalikan ke Raka, minta uang kembali setengah', sub: 'UANG +900.000 · PS5 = TIDAK' },
        ],
      };

    case '5.3':
      return {
        id: '5.3',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Pantai Pangandaran',
        subtitle: 'Hari 90–91 · Liburan Pertama Berdua',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Angin laut menyapa wajah kalian di tepi Pantai Pangandaran. Biaya perjalanan Rp900.000.', tone: 'narasi' },
          { speaker: s.istri.name, text: 'Lautnya gede ya, A.' },
          { speaker: s.suami.name, text: 'Iya. Masalah kita jadi kelihatan kecil.' },
          { speaker: s.istri.name, text: 'Cicilan kasur juga?' },
          { speaker: s.suami.name, text: 'Itu mah tetap kelihatan.' },
        ],
        choices: [
          {
            id: '1',
            label: 'Berangkat ke Pangandaran! (Rp900.000)',
            sub: '(*) UANG -900.000 · PANGANDARAN = YA · RINDU -30, LELAH -20',
            isDefault: true,
            cost: 900000,
          },
          {
            id: '2',
            label: 'Tunda dulu karena tabungan belum cukup, piknik lokal di Danau',
            sub: 'Hemat biaya · RINDU -10, LELAH -10',
          },
        ],
      };

    case '5.4': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      const lines: ActiveScene['lines'] = [
        { speaker: 'Narasi', speakerKey: 'narasi', text: `${istriName} menemukan amplop dari Mamah berisi Rp100.000 di saku jaket ${suamiName}.`, tone: 'narasi' },
      ];
      if (s.flags.AMPLOP_CLUE_1 || s.flags.AMPLOP_CLUE_2) {
        lines.push({
          speaker: istriName,
          speakerKey: 'istri',
          text: s.flags.AMPLOP_CLUE_2
            ? 'Ini amplop krem yang kemarin Neng lihat di dasar lemari, ya? Dari hari pertama kita di sini, A.'
            : 'Ini nyambung sama sobekan amplop krem yang kemarin di laci jaket, ya? Dari hari pertama kita di sini, A.',
        });
      } else {
        lines.push({ speaker: istriName, speakerKey: 'istri', text: 'Ini dari hari pertama kita di sini, A.' });
      }
      return {
        id: '5.4',
        kind: 'story',
        chapter: 5,
        title: 'Bab 5 · Rahasia Kecil di Saku Jaket',
        subtitle: 'Hari 91, 20.00 · Kembali dari perjalanan',
        chooser: 'suami',
        isDrama: true,
        lines,
        choices: [
          { id: '1', label: '"Aa simpan buat jaga-jaga. Harusnya Aa bilang."' },
          { id: '2', label: '"Aa lupa."' },
        ],
      };
    }

    // ================= BAB 6 =================
    case '6.1':
      return {
        id: '6.1',
        kind: 'story',
        chapter: 6,
        title: 'Bab 6 · Mamah di Depan Pintu',
        subtitle: 'Hari 92, 17.00 · Tamu Tak Terduga',
        chooser: 'berdua',
        lines: [
          { speaker: 'Mamah', text: 'Assalamualaikum. Mamah cuma sebentar.' },
          { speaker: 'Narasi', text: 'Di sebelah Mamah ada tiga tas, satu kardus, dan satu karung beras.', tone: 'narasi' },
          { speaker: s.istri.name, text: 'Sebentarnya bawa karung, A.', tone: 'bisik' },
          { speaker: 'Narasi', text: 'Berkat beras Mamah, biaya makan selama menginap tetap Rp15.000/hari.', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Mamah tidur di kamar, kita tidur di ruang tamu', sub: '(*) LELAH keduanya +10', isDefault: true },
          { id: '2', label: 'Pinjam kasur cadangan dari Raka', sub: 'Hubungan Raka +5 · Tidur lebih nyaman' },
        ],
      };

    case '6.2':
      return {
        id: '6.2',
        kind: 'story',
        chapter: 6,
        title: 'Bab 6 · Komentar di Dapur',
        subtitle: 'Hari 93, 17.30 · Makan malam bersama Mamah',
        chooser: 'suami',
        isDrama: true,
        lines: [
          { speaker: 'Mamah', text: 'Neng, kalau sayur asem mah melinjonya duluan.' },
          { speaker: s.istri.name, text: 'Iya, Mah.' },
          { speaker: 'Mamah', text: 'Cobeknya kok ditaruh di situ?' },
          { speaker: s.istri.name, text: 'Iya, Mah.' },
          { speaker: 'Mamah', text: f('Kurus sekarang {SUAMI}, ya.') },
          { speaker: s.istri.name, text: '...Iya, Mah.' },
        ],
        choices: [
          { id: '1', label: '"Masakan Neng enak, Mah. Aa yang kurang olahraga."', sub: 'KESAL istri -20 · BELA_PASANGAN = YA (diingat sampai Bab 12!)' },
          { id: '2', label: 'Diam dan terus makan', sub: 'KESAL istri +15' },
          { id: '3', label: '"Dengerin Mamah, Neng."', sub: 'KESAL istri +25, PERCAYA istri -10' },
        ],
      };

    case '6.3': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      return {
        id: '6.3',
        kind: 'story',
        chapter: 6,
        title: 'Bab 6 · Terjepit di Tengah',
        subtitle: 'Hari 95, 21.30 · Obrolan pelan di malam hari',
        chooser: 'suami',
        lines: [
          {
            speaker: istriName,
            speakerKey: 'istri',
            text: s.flags.BELA_PASANGAN
              ? 'Makasih kemarin Aa udah belain Neng, tapi Neng masih agak sungkan di dapur sendiri.'
              : 'Neng capek jadi tamu di dapur sendiri.',
          },
          { speaker: suamiName, speakerKey: 'suami', text: 'Mamah nggak ada maksud jahat, Neng.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Neng tahu. Tapi tetap kerasa.' },
        ],
        choices: [
          { id: '1', label: '"Besok Aa yang ngomong pelan-pelan ke Mamah."' },
          { id: '2', label: '"Tahan tiga hari lagi, ya."' },
          { id: '3', label: '"Neng maunya gimana? Aa ikut dukung."' },
        ],
      };
    }

    case '6.4':
      return {
        id: '6.4',
        kind: 'story',
        chapter: 6,
        title: 'Bab 6 · Cerita Mamah di Dapur',
        subtitle: 'Hari 96, 16.00 · Suasana mulai mencair',
        chooser: 'istri',
        lines: [
          { speaker: 'Narasi', text: 'Mamah mengulek bumbu sendirian di dapur dengan tatapan menerawang.', tone: 'narasi' },
          { speaker: 'Mamah', text: 'Dulu mertua Mamah juga begini. Mamah nangis di sumur.' },
          { speaker: 'Mamah', text: 'Sekarang Mamah yang bikin orang nangis, ya?' },
        ],
        choices: [
          { id: '1', label: '"Ajarin Neng resep Mamah, atuh."', sub: 'Buka Resep Ayam Goreng Lengkuas! Hubungan Mamah +20' },
          { id: '2', label: '"Neng cuma pengen dipercaya, Mah."', sub: 'Hubungan Mamah +15 · KESAL istri -15' },
          { id: '3', label: '"Nggak apa-apa, Mah."', sub: 'KESAL istri +5' },
        ],
      };

    case '6.5': {
      const suamiName = s.suami.name && s.suami.name !== 'Aa' ? s.suami.name : 'Arga';
      const istriName = s.istri.name && s.istri.name !== 'Neng' ? s.istri.name : 'Dinda';
      const bothHigh = s.suami.emotions.percaya >= 70 && s.istri.emotions.percaya >= 70 && !s.flags.PS5_RAHASIA;
      const bothMid = s.suami.emotions.percaya >= 50 && s.istri.emotions.percaya >= 50;
      const endingType: 'A' | 'B' | 'C' = bothHigh ? 'A' : bothMid ? 'B' : 'C';

      const lines: ActiveScene['lines'] = [
        { speaker: 'Mamah', speakerKey: 'bu_sari', text: 'Cobeknya Mamah pindahin lagi ke tempat Neng. Nih, Cobek Warisan buat kalian.' },
      ];
      if (s.flags.BELA_PASANGAN) {
        lines.push({ speaker: 'Mamah', speakerKey: 'bu_sari', text: 'Pinter kamu jaga istri.', tone: 'bisik' });
      }
      lines.push(
        { speaker: istriName, speakerKey: 'istri', text: 'Ke sini lagi ya, Mah.' },
        { speaker: suamiName, speakerKey: 'suami', text: 'Serius?', tone: 'bisik' },
        { speaker: istriName, speakerKey: 'istri', text: 'Kabarin dulu tapi.', tone: 'bisik' }
      );
      if (endingType === 'A') {
        lines.push(
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Akhir Musim 1 · Hangat & Kompak. Pintu tertutup pelan, tawa kalian memenuhi ruang tamu yang dulu kosong.', tone: 'narasi' },
          { speaker: suamiName, speakerKey: 'suami', text: 'Dari rumah kosong tanpa kursi, lumayan jauh juga ya kita.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Yang penting kita jalan bareng terus, A.' }
        );
      } else if (endingType === 'B') {
        lines.push(
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Akhir Musim 1 · Sederhana tapi Aman. Tidak semuanya sempurna, tapi rumah kecil ini terasa teduh.', tone: 'narasi' },
          { speaker: istriName, speakerKey: 'istri', text: 'Pelan-pelan ya, A. Yang penting tetap pulang ke sini.' }
        );
      } else {
        lines.push(
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Akhir Musim 1 · Mulai Lagi Lebih Terbuka. Kalian duduk di lantai seperti hari pertama, tanpa menyembunyikan apa pun.', tone: 'narasi' },
          { speaker: suamiName, speakerKey: 'suami', text: 'Banyak kurangnya ya, Neng. Mulai besok Aa belajar lebih jujur lagi.' },
          { speaker: istriName, speakerKey: 'istri', text: 'Sama, A. Kita mulai ulang bareng-bareng.' }
        );
      }
      return {
        id: '6.5',
        kind: 'story',
        chapter: 6,
        title: 'Bab 6 · Mamah Pulang (Akhir Musim 1)',
        subtitle: 'Hari 98, 09.00 · Pagi yang hangat di teras',
        chooser: 'berdua',
        lines,
        choices: [],
      };
    }

    default:
      return buildSeason2Scene(sceneId, s);
  }
}

export function buildEmotionScene(level: 40 | 70 | 90, angryRole: 'suami' | 'istri', s: SaveState): ActiveScene {
  const otherRole = angryRole === 'suami' ? 'istri' : 'suami';
  const angryName = angryRole === 'suami' ? s.suami.name : s.istri.name;
  const otherName = otherRole === 'suami' ? s.suami.name : s.istri.name;
  const reasons = s.kesalReasons[angryRole];
  const latestReason = reasons[reasons.length - 1] || 'kurang perhatian & lelah menumpuk';

  if (level === 40) {
    return {
      id: `emo_40_${s.day}`,
      kind: 'emotion',
      title: `${angryName} Mulai Kesal (Kesal 40+)`,
      subtitle: 'Jawab singkat & dingin',
      chooser: otherRole,
      hint: `Petunjuk penyebab: ${latestReason}`,
      lines: [
        { speaker: otherName, text: `Mau makan apa, ${angryName}?` },
        { speaker: angryName, text: 'Terserah.' },
        { speaker: otherName, text: 'Bakso?' },
        { speaker: angryName, text: 'Jangan bakso.' },
      ],
      choices: [
        { id: 'bawakan', label: 'Bawakan makanan kesukaannya (Rp25.000)', sub: 'KESAL -15 · Suasana langsung mencair', cost: 25000 },
        { id: 'tanya', label: 'Duduk sebentar dan tanya pelan-pelan', sub: 'KESAL -10, PERCAYA +3' },
        { id: 'biarkan', label: 'Diamkan dulu sampai reda sendiri', sub: 'KESAL +5' },
      ],
    };
  }

  if (level === 70) {
    return {
      id: `emo_70_${s.day}`,
      kind: 'emotion',
      title: `Adegan Marah · ${angryName} (Kesal 70+)`,
      subtitle: 'Drama Rumah Tangga',
      chooser: otherRole,
      isDrama: true,
      hint: `Petunjuk dari ingatanmu: ${latestReason}`,
      lines: [
        { speaker: angryName, text: `${otherName} tahu nggak aku marah kenapa?` },
      ],
      choices: [
        { id: 'sebut_benar', label: `Minta maaf & sebut penyebabnya: "Maaf soal ${latestReason}."`, sub: 'KESAL -25, PERCAYA +5' },
        { id: 'maaf_asal', label: '"Maaf ya, apa pun itu."', sub: 'KESAL +5 · Terdengar tidak tulus' },
        { id: 'dengerin', label: '"Boleh aku dengerin dulu pelan-pelan?"', sub: 'KESAL -10 · Pasangan akhirnya lega bercerita' },
      ],
    };
  }

  return {
    id: `emo_90_${s.day}`,
    kind: 'emotion',
    title: 'Pisah Tidur Semalam (Kesal 90+)',
    subtitle: 'Ruang tamu, 02.00 dini hari',
    chooser: 'berdua',
    isDrama: true,
    lines: [
      { speaker: 'Narasi', text: 'Bantal pindah ke ruang tamu. Jam 02.00 dini hari, selimut ikut menyusul dari kamar.', tone: 'narasi' },
      { speaker: otherName, text: 'Belum maafin, kan?' },
      { speaker: angryName, text: 'Belum. Tapi dingin.' },
      { speaker: 'Bu Mimin (WA)', text: 'Kok ada bantal di ruang tamu ya, keliatan dari jendela 👀', tone: 'wa' },
    ],
    choices: [
      { id: 'damai', label: 'Tarik selimut bareng & bicara jujur besok pagi', sub: '(*) Pagi berikutnya KESAL -20', isDefault: true },
    ],
  };
}

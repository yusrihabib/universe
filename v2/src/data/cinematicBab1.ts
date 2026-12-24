import type { ActiveScene, SaveState } from '../types/game';

function resolveName(raw: string | undefined, fallback: string): string {
  const clean = (raw ?? '').trim();
  if (!clean || clean === 'Aa' || clean === 'Neng') return fallback;
  return clean;
}

export function getRealCoupleNames(s: SaveState): { suami: string; istri: string } {
  return {
    suami: resolveName(s.suami.name, 'Arga'),
    istri: resolveName(s.istri.name, 'Dinda'),
  };
}

/**
 * Data-driven cinematic scenes for Bab 1 (1.1 – 1.6).
 * - Uses real character names as speaker labels ("Aa"/"Neng" only inside sentences).
 * - Choices hide stat deltas and internal flag names (only text & money cost).
 * - Every choice triggers 1–2 reaction lines + animation + subtle emotional toast.
 */
export function buildCinematicBab1Scene(sceneId: string, s: SaveState): ActiveScene | null {
  const { suami, istri } = getRealCoupleNames(s);

  switch (sceneId) {
    case '1.1':
      return {
        id: '1.1',
        kind: 'story',
        chapter: 1,
        title: 'Depan Rumah',
        subtitle: 'Hari 1 · 07.00 · Teras Rumah',
        chooser: 'suami',
        cinematic: {
          location: 'Teras Rumah Kontrakan',
          clockMin: 7 * 60,
          cast: [
            { role: 'suami', x: -0.6, z: 4.9, face: 0, anim: 'idle' },
            { role: 'istri', x: 0.7, z: 5.0, face: -0.3, anim: 'think' },
          ],
          initialCamera: { target: 'door', zoom: 1.12, offsetY: -6 },
        },
        lines: [
          {
            speaker: 'Narasi',
            speakerKey: 'narasi',
            text: 'Rumah kosong. Dua koper, satu kardus. Kunci pintu macet.',
            tone: 'narasi',
            camera: { target: 'door', zoom: 1.12, offsetY: -6 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Bismillah. Ini rumah kita, Neng.',
            anim: 'wave',
            camera: { target: 'suami', zoom: 1.22, offsetX: -12, offsetY: -4 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Rumah kontrakan, A.',
            anim: 'shy',
            camera: { target: 'istri', zoom: 1.22, offsetX: 12, offsetY: -4 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Kontrakan juga rumah.',
            anim: 'laugh',
            camera: { target: 'suami', zoom: 1.2, offsetX: -10, offsetY: -4 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Pintunya aja belum mau dibuka.',
            anim: 'laugh',
            camera: { target: 'istri', zoom: 1.2, offsetX: 10, offsetY: -4 },
          },
        ],
        choices: [
          {
            id: '1',
            label: 'Dobrak pelan',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Gagang pintunya copot di tangan.', tone: 'narasi', camera: { target: 'door', zoom: 1.18 } },
              { speaker: istri, speakerKey: 'istri', text: 'Nah kan, baru pindah udah ada PR pertama.', anim: 'laugh', camera: { target: 'istri', zoom: 1.2 } },
            ],
            toastNote: `${suami} agak kecapekan karena gagang pintu.`,
          },
          {
            id: '2',
            label: `Minta ${istri} mencoba`,
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Klik. Pintunya langsung terbuka.', tone: 'narasi', camera: { target: 'door', zoom: 1.16 } },
              { speaker: istri, speakerKey: 'istri', text: 'Tuh, harus pakai perasaan.', anim: 'laugh', camera: { target: 'istri', zoom: 1.22 } },
            ],
            toastNote: `${istri} merasa lebih dipercaya.`,
          },
          {
            id: '3',
            label: 'Panggil tetangga',
            reactions: [
              { speaker: 'Pak Darto', speakerKey: 'pak_darto', text: 'Oli dikit mah beres, A. Selamat datang di Sunnyvale!', anim: 'wave', camera: { target: 'wide', zoom: 1.08 } },
              { speaker: istri, speakerKey: 'istri', text: 'Alhamdulillah, tetangganya gercep.', anim: 'nod', camera: { target: 'istri', zoom: 1.18 } },
            ],
            toastNote: 'Pak Darto senang bisa membantu.',
          },
        ],
      };

    case '1.2':
      return {
        id: '1.2',
        kind: 'story',
        chapter: 1,
        title: 'Menghitung Amplop',
        subtitle: 'Hari 1 · 10.00 · Ruang Tamu Kosong',
        chooser: 'suami',
        cinematic: {
          location: 'Ruang Tamu Kosong',
          clockMin: 10 * 60,
          cast: [
            { role: 'suami', x: -0.7, z: 2.2, face: 0.4, anim: 'idle' },
            { role: 'istri', x: 0.7, z: 2.2, face: -0.4, anim: 'think' },
          ],
          initialCamera: { target: 'wide', zoom: 1.14, offsetY: -4 },
          isMajorChoice: true,
        },
        lines: [
          {
            speaker: 'Narasi',
            speakerKey: 'narasi',
            text: 'Duduk di lantai kosong, amplop kondangan berserakan. Total amplop tamu Rp300.000.',
            tone: 'narasi',
            camera: { target: 'wide', zoom: 1.14 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Lima puluh... dua puluh... A, ini kosong.',
            anim: 'surprised',
            camera: { target: 'istri', zoom: 1.24, offsetX: 12 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Dari siapa?',
            anim: 'think',
            camera: { target: 'suami', zoom: 1.2, offsetX: -10 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Nggak ada namanya. Cuma ditulis "Samawa ya".',
            anim: 'shy',
            camera: { target: 'istri', zoom: 1.22, offsetX: 10 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Doanya yang mahal, Neng.',
            anim: 'laugh',
            camera: { target: 'suami', zoom: 1.2, offsetX: -10 },
          },
          {
            speaker: 'Narasi',
            speakerKey: 'narasi',
            text: `${suami} menemukan satu amplop dari Mamah. Isinya Rp100.000.`,
            tone: 'narasi',
            camera: { target: 'suami', zoom: 1.22 },
          },
        ],
        choices: [
          {
            id: '1',
            label: '"Ini dari Mamah, seratus ribu. Masukin aja."',
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Makasih udah jujur, A. Neng senang kita terbuka dari awal.', anim: 'hug', camera: { target: 'istri', zoom: 1.22 } },
            ],
            toastNote: `${istri} merasa lebih dipercaya.`,
          },
          {
            id: '2',
            label: 'Simpan diam-diam di saku jaket',
            cost: 100000,
            isMajorMemory: true,
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Amplop tipis itu diselipkan pelan ke dalam saku jaket.', tone: 'narasi', camera: { target: 'suami', zoom: 1.2 } },
              { speaker: istri, speakerKey: 'istri', text: 'Loh, itu amplop apa, A? Ah, kirain ada lagi.', anim: 'think', camera: { target: 'istri', zoom: 1.22 } },
            ],
            toastNote: `${istri} akan mengingat ini.`,
          },
        ],
      };

    case '1.3':
      return {
        id: '1.3',
        kind: 'story',
        chapter: 1,
        title: 'Beli Kasur Pertama',
        subtitle: 'Hari 1 · 13.00 · Ruang Tamu',
        chooser: 'berdua',
        cinematic: {
          location: 'Kamar Utama',
          clockMin: 13 * 60,
          cast: [
            { role: 'suami', x: -4.2, z: -3.6, face: 0.4, anim: 'idle' },
            { role: 'istri', x: -5.4, z: -3.6, face: -0.4, anim: 'think' },
          ],
          initialCamera: { target: 'bed', zoom: 1.16, offsetY: -6 },
          isMajorChoice: true,
          majorWaitHours: 24,
        },
        lines: [
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Malam ini kita tidur di mana?',
            anim: 'think',
            camera: { target: 'istri', zoom: 1.22, offsetX: 10 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Di atas cinta.',
            anim: 'laugh',
            camera: { target: 'suami', zoom: 1.22, offsetX: -10 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Cinta mah nggak ada busanya, A.',
            anim: 'laugh',
            camera: { target: 'bed', zoom: 1.18 },
          },
        ],
        choices: [
          {
            id: '1',
            label: 'Kasur lipat',
            cost: 150000,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Yang penting hemat dulu ya, A. Nanti pelan-pelan ganti.', anim: 'nod', camera: { target: 'bed', zoom: 1.16 } },
            ],
            toastNote: 'Kasur lipat terpasang di kamar.',
          },
          {
            id: '2',
            label: 'Springbed bekas Raka',
            cost: 300000,
            isDefault: true,
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Ngiiik... bunyi pegasnya menyambut kalian berdua.', tone: 'narasi', camera: { target: 'bed', zoom: 1.2 } },
              { speaker: istri, speakerKey: 'istri', text: 'Lumayan empuk kok, asal jangan loncat.', anim: 'laugh', camera: { target: 'istri', zoom: 1.2 } },
            ],
            toastNote: 'Springbed bekas Raka terpasang di kamar.',
          },
          {
            id: '3',
            label: 'Springbed baru',
            cost: 450000,
            isMajorMemory: true,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Empuk banget! Kayak tidur di awan.', anim: 'hug', camera: { target: 'bed', zoom: 1.22 } },
            ],
            toastNote: `${istri} senang banget tidur nyenyak malam ini.`,
          },
        ],
      };

    case '1.4':
      return {
        id: '1.4',
        kind: 'story',
        chapter: 1,
        title: 'Bingkai Foto Nikah',
        subtitle: 'Hari 1 · 16.00 · Kunjungan Bu Sari',
        chooser: 'suami',
        cinematic: {
          location: 'Dinding Ruang Tamu',
          clockMin: 16 * 60,
          cast: [
            { role: 'bu_sari', x: 0.2, z: 3.1, face: 0, anim: 'wave' },
            { role: 'suami', x: -0.9, z: 2.0, face: 0.3, anim: 'idle' },
            { role: 'istri', x: 0.9, z: 2.0, face: -0.3, anim: 'think' },
          ],
          initialCamera: { target: 'wall', zoom: 1.15, offsetY: -6 },
        },
        lines: [
          {
            speaker: 'Narasi',
            speakerKey: 'narasi',
            text: 'Bu Sari datang membawa bingkai foto bekas yang masih bagus. Gratis.',
            tone: 'narasi',
            camera: { target: 'bu_sari', zoom: 1.16 },
          },
          {
            speaker: 'Bu Sari',
            speakerKey: 'bu_sari',
            text: 'Punten. (Permisi.) Rumah tanpa foto mah kayak kosan.',
            anim: 'laugh',
            camera: { target: 'bu_sari', zoom: 1.22 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Hatur nuhun, Bu. (Terima kasih, Bu.) A, miring itu.',
            anim: 'think',
            camera: { target: 'istri', zoom: 1.22, offsetX: 10 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Udah lurus.',
            anim: 'idle',
            camera: { target: 'suami', zoom: 1.2, offsetX: -10 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Miring.',
            anim: 'think',
            camera: { target: 'istri', zoom: 1.22, offsetX: 10 },
          },
          {
            speaker: 'Bu Sari',
            speakerKey: 'bu_sari',
            text: 'Bilang iya aja, A. 30 tahun nikah, rahasia Ibu mah itu.',
            tone: 'bisik',
            anim: 'shy',
            camera: { target: 'bu_sari', zoom: 1.24 },
          },
        ],
        choices: [
          {
            id: '1',
            label: '"Iya, miring." (Luruskan sedikit sambil senyum)',
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Nah, kan cakep sekarang.', anim: 'laugh', camera: { target: 'wall', zoom: 1.18 } },
              { speaker: 'Bu Sari', speakerKey: 'bu_sari', text: 'Cepat belajar ya, A!', anim: 'laugh', camera: { target: 'bu_sari', zoom: 1.2 } },
            ],
            toastNote: `${istri} tersenyum puas. Bu Sari ikut senang.`,
          },
          {
            id: '2',
            label: 'Ambil penggaris. Ternyata memang lurus.',
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Oh, jadi Aa mau menang sendiri nih?', anim: 'think', camera: { target: 'istri', zoom: 1.22 } },
              { speaker: 'Bu Sari', speakerKey: 'bu_sari', text: 'Ibu pulang dulu deh, ya...', anim: 'shy', camera: { target: 'bu_sari', zoom: 1.16 } },
            ],
            toastNote: `${istri} sedikit kesal karena kalah suasana.`,
          },
        ],
      };

    case '1.5':
      return {
        id: '1.5',
        kind: 'story',
        chapter: 1,
        title: 'Malam Pertama di Rumah',
        subtitle: 'Hari 1 · 21.00 · Kamar Utama',
        chooser: 'suami',
        cinematic: {
          location: 'Kamar Utama',
          clockMin: 21 * 60,
          cast: [
            { role: 'suami', x: -4.5, z: -3.7, face: 0.4, anim: 'tired' },
            { role: 'istri', x: -5.4, z: -3.7, face: -0.4, anim: 'think' },
          ],
          initialCamera: { target: 'bed', zoom: 1.2, offsetY: -6 },
          isMajorChoice: true,
        },
        lines: [
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'A, uang segitu cukup sampai gajian?',
            anim: 'think',
            camera: { target: 'istri', zoom: 1.24, offsetX: 10 },
          },
          {
            speaker: suami,
            speakerKey: 'suami',
            text: 'Kita belum punya gaji, Neng.',
            anim: 'shy',
            camera: { target: 'suami', zoom: 1.22, offsetX: -10 },
          },
          {
            speaker: istri,
            speakerKey: 'istri',
            text: 'Nah, itu maksud Neng.',
            anim: 'laugh',
            camera: { target: 'bed', zoom: 1.18 },
          },
        ],
        choices: [
          {
            id: '1',
            label: '"Aa juga takut. Kita hitung bareng, yuk."',
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Iya, A. Kalau dihitung berdua rasanya nggak seseram tadi.', anim: 'hug', camera: { target: 'istri', zoom: 1.22 } },
            ],
            toastNote: `${istri} merasa lebih dipercaya.`,
          },
          {
            id: '2',
            label: '"Tenang, ada Aa."',
            isMajorMemory: true,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Aamiin... Neng pegang kata-kata Aa ya.', anim: 'nod', camera: { target: 'istri', zoom: 1.22 } },
            ],
            toastNote: `${istri} akan mengingat janji ini.`,
          },
          {
            id: '3',
            label: 'Pura-pura tidur.',
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Baru nanya dikit udah ngorok... dih.', anim: 'think', camera: { target: 'bed', zoom: 1.18 } },
            ],
            toastNote: `${istri} sedikit kesal karena tidak dijawab.`,
          },
        ],
      };

    case '1.6':
      return {
        id: '1.6',
        kind: 'story',
        chapter: 1,
        title: 'Grup Warga Sunnyvale',
        subtitle: 'Hari 2 · 08.00 · Ponsel Berbunyi Ramai',
        chooser: 'istri',
        cinematic: {
          location: 'Ruang Tamu · Pagi Hari',
          clockMin: 8 * 60,
          cast: [
            { role: 'istri', x: 0.4, z: 2.3, face: 0, anim: 'surprised' },
            { role: 'suami', x: -0.6, z: 2.3, face: 0.3, anim: 'idle' },
          ],
          initialCamera: { target: 'istri', zoom: 1.18, offsetY: -4 },
        },
        lines: [
          { speaker: 'Pak Budi', speakerKey: 'pak_budi', text: 'Wilujeng sumping warga baru 🙏 (Selamat datang warga baru.)', tone: 'wa' },
          { speaker: 'Bu Sari', speakerKey: 'bu_sari', text: 'Kalau butuh apa-apa ketuk aja ya, Neng, Aa', tone: 'wa' },
          { speaker: 'Bu Mimin', speakerKey: 'bu_mimin', text: 'Pengantin baru ya? Semalem lampunya nyala sampe jam 1 😁', tone: 'wa' },
          { speaker: 'Bu Ratna', speakerKey: 'bu_ratna', text: 'Bu Mimin... 🤦‍♀️', tone: 'wa' },
          { speaker: 'Raka', speakerKey: 'raka', text: 'Selamat datang bro, siap-siap aja grupnya rame', tone: 'wa' },
        ],
        choices: [
          {
            id: '1',
            label: 'Balas sopan & ramah di grup',
            reactions: [
              { speaker: 'Bu Sari', speakerKey: 'bu_sari', text: 'Alhamdulillah, ramah banget pengantin baru kita.', tone: 'wa' },
              { speaker: 'Raka', speakerKey: 'raka', text: 'Oh iya, Kafe Maya lagi butuh orang tuh nanti.', tone: 'wa' },
            ],
            toastNote: 'Semua warga senang menyambut kalian.',
          },
          {
            id: '2',
            label: 'Kirim stiker malu',
            reactions: [
              { speaker: 'Bu Mimin', speakerKey: 'bu_mimin', text: 'Hihihi lucu banget stikernya, Neng!', tone: 'wa' },
            ],
            toastNote: 'Bu Mimin langsung akrab dengan kalian.',
          },
          {
            id: '3',
            label: 'Bisukan grup dulu',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Grup menjadi sunyi sejenak.', tone: 'narasi' },
            ],
            toastNote: 'Grup warga dibisukan.',
          },
        ],
      };

    default:
      return null;
  }
}

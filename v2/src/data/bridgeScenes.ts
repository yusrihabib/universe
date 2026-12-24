import type { ActiveScene, SaveState } from '../types/game';
import { getRealCoupleNames } from './cinematicBab1';

/**
 * PROMPT 4: 7 Bridge Scenes (J1-J7) + 2 RAHASIA_AMPLOP Clues (C1-C2).
 * Keeps max story gap <= 8 days across Hari 1-98 and balances Suami vs Istri turns!
 */
export function buildBridgeScene(sceneId: string, s: SaveState): ActiveScene | null {
  const { suami, istri } = getRealCoupleNames(s);

  switch (sceneId) {
    // HARI 12 · ISTRI — Bekal Tertukar (mukena di kantor)
    case 'J1':
      return {
        id: 'J1',
        kind: 'story',
        chapter: 2,
        title: 'Bekal Tertukar',
        subtitle: 'Hari 12 · 12.15 · Jam Makan Siang',
        chooser: 'istri',
        cinematic: {
          location: 'Kantor & Rumah',
          clockMin: 12 * 60 + 15,
          cast: [{ role: 'istri', x: 0, z: 2.2, anim: 'surprised' }],
          initialCamera: { target: 'istri', zoom: 1.16 },
        },
        lines: [
          { speaker: suami, speakerKey: 'suami', text: 'Neng, Aa buka kotak bekal... kok isinya mukena?', tone: 'wa', anim: 'surprised' },
          { speaker: istri, speakerKey: 'istri', text: 'A, itu mukena Neng.', anim: 'surprised' },
          { speaker: suami, speakerKey: 'suami', text: 'Pantes nggak bisa dimakan.', tone: 'wa', anim: 'laugh' },
          { speaker: istri, speakerKey: 'istri', text: 'Berarti di tas Neng...', anim: 'shy' },
          { speaker: suami, speakerKey: 'suami', text: 'Iya. Nasi uduk pake sambel.', tone: 'wa', anim: 'laugh' },
        ],
        choices: [
          {
            id: '1',
            label: '"Tukar pas istirahat di Kafe Maya, yuk!"',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Alhamdulillah sambelnya aman. Otw!', tone: 'wa', anim: 'laugh' },
            ],
            toastNote: `${suami} senang makan siang bareng.`,
          },
          {
            id: '2',
            label: '"Aa beli nasi padang aja, nanti mukenanya Aa jaga."',
            cost: 20000,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Siap, udah Aa lipat rapi banget nih.', tone: 'wa', anim: 'nod' },
            ],
            toastNote: `${suami} merasa lebih dipercaya.`,
          },
          {
            id: '3',
            label: '"Salah Aa nih buru-buru masukin!"',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Loh kok Aa? Yang masukin tas siapa tadi pagi?', tone: 'wa', anim: 'think' },
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Sore harinya kalian tetap ketawa bareng melihat isi tas masing-masing.', tone: 'narasi' },
            ],
            toastNote: `${suami} sedikit kesal lalu baikan.`,
          },
        ],
      };

    // HARI 17 · ISTRI — Lembur vs Janji Makan Bareng
    case 'J2':
      return {
        id: 'J2',
        kind: 'story',
        chapter: 2,
        title: 'Lembur vs Janji Makan',
        subtitle: 'Hari 17 · 16.30 · Akhir Jam Kantor',
        chooser: 'istri',
        cinematic: {
          location: 'Tempat Kerja',
          clockMin: 16 * 60 + 30,
          cast: [{ role: 'istri', x: 0, z: 2.2, anim: 'think' }],
          initialCamera: { target: 'istri', zoom: 1.16 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: `Atasan menawari ${istri} lembur dua jam dengan tambahan uang lumayan.`, tone: 'narasi' },
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Padahal malam ini sudah janji makan soto berdua.', tone: 'narasi' },
          { speaker: suami, speakerKey: 'suami', text: 'Soto Mang Iwan udah buka, Neng. Aa jalan?', tone: 'wa', anim: 'wave' },
        ],
        choices: [
          {
            id: '1',
            label: 'Tolak lembur, tetap nepati janji makan soto',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Asik! Aa pesenin dua mangkuk ya.', tone: 'wa', anim: 'laugh' },
            ],
            toastNote: 'Makan sore hangat membuat rindu berkurang.',
          },
          {
            id: '2',
            label: `Ambil lembur, kabari ${suami} jujur & janjikan besok`,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Nggak apa-apa, Aa bungkusin buat pulang nanti.', tone: 'wa', anim: 'nod' },
            ],
            toastNote: `${suami} menghargai kejujuranmu.`,
          },
          {
            id: '3',
            label: 'Ambil lembur tanpa bilang dulu, baru kabari jam 18.30',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Kirain jadi, Aa udah duduk di warung dari tadi...', tone: 'wa', anim: 'tired' },
            ],
            toastNote: `${suami} kelelahan menunggu di warung.`,
          },
        ],
      };

    // HARI 22 · BERDUA — Mi Satu, Telur Satu
    case 'J3':
      return {
        id: 'J3',
        kind: 'story',
        chapter: 2,
        title: 'Mi Satu, Telur Satu',
        subtitle: 'Hari 22 · 20.00 · Tanggal Tua Sebelum Gajian',
        chooser: 'berdua',
        cinematic: {
          location: 'Dapur & Ruang Makan',
          clockMin: 20 * 60,
          cast: [
            { role: 'suami', x: -0.6, z: 2.2, anim: 'tired' },
            { role: 'istri', x: 0.6, z: 2.2, anim: 'shy' },
          ],
          initialCamera: { target: 'wide', zoom: 1.16 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Tanggal tua sebelum gajian pertama. Di dapur cuma ada sebungkus mi instan dan sebutir telur.', tone: 'narasi' },
          { speaker: suami, speakerKey: 'suami', text: 'Telurnya buat Neng.', anim: 'nod' },
          { speaker: istri, speakerKey: 'istri', text: 'Dibagi dua, A. Kita nikahnya juga berdua.', anim: 'laugh' },
        ],
        choices: [
          {
            id: '1',
            label: 'Bagi dua sama rata, makan di lantai sambil ketawa',
            isDefault: true,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Setengah telur, tapi rasanya kayak prasmanan.', anim: 'laugh' },
            ],
            toastNote: 'Kalian berdua merasa makin kompak.',
          },
          {
            id: '2',
            label: `Kasih bagian kuning telur untuk ${suami} yang lembur`,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Neng curang, kuningnya paling enak nih.', anim: 'hug' },
            ],
            toastNote: `${suami} merasa diperhatikan.`,
          },
          {
            id: '3',
            label: 'Titip beli tahu bulat dari sisa dompet',
            cost: 10000,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Akhir bulan tetap mewah kalau ada tahu bulat anget.', anim: 'laugh' },
            ],
            toastNote: 'Makan malam sederhana terasa hangat.',
          },
        ],
      };

    // HARI 38 · ISTRI — Petunjuk Amplop #1 (hanya jika RAHASIA_AMPLOP = YA)
    case 'C1':
      return {
        id: 'C1',
        kind: 'story',
        chapter: 4,
        title: 'Sobekan Kertas Krem',
        subtitle: 'Hari 38 · 16.30 · Saat Melipat Baju',
        chooser: 'istri',
        cinematic: {
          location: 'Kamar Utama',
          clockMin: 16 * 60 + 30,
          cast: [{ role: 'istri', x: -4.8, z: -3.5, anim: 'think' }],
          initialCamera: { target: 'bed', zoom: 1.16 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: `Saat melipat jaket ${suami}, ${istri} menemukan sobekan sudut amplop kertas krem dengan tulisan tangan mirip Mamah.`, tone: 'narasi' },
          { speaker: istri, speakerKey: 'istri', text: 'Kok kayak amplop waktu pindah hari pertama, ya?', tone: 'bisik', anim: 'think' },
        ],
        choices: [
          {
            id: '1',
            label: 'Simpan dulu, nggak mau suudzon',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: `${istri} meletakkan kertas itu kembali, tapi ingatannya tetap tersimpan.`, tone: 'narasi' },
            ],
            toastNote: `${istri} akan mengingat ini.`,
          },
          {
            id: '2',
            label: 'Tanya santai: "Ini kertas apa, A?"',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Oh... struk lama kali, Neng.', anim: 'shy' },
              { speaker: 'Narasi', speakerKey: 'narasi', text: `${suami} buru-buru menyimpannya kembali.`, tone: 'narasi' },
            ],
            toastNote: `Jawaban ${suami} terasa agak gugup.`,
          },
          {
            id: '3',
            label: 'Foto diam-diam buat diingat nanti',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Satu pertanyaan kecil mulai tersimpan di galeri ponsel.', tone: 'narasi' },
            ],
            toastNote: `${istri} menyimpan bukti kecil ini.`,
          },
        ],
      };

    // HARI 54 · ISTRI — Hasil Kerja Istri Dipuji Atasan, Suami Minder
    case 'J4':
      return {
        id: 'J4',
        kind: 'story',
        chapter: 4,
        title: 'Dipuji Atasan',
        subtitle: 'Hari 54 · 19.30 · Ruang Tamu',
        chooser: 'istri',
        cinematic: {
          location: 'Ruang Tamu',
          clockMin: 19 * 60 + 30,
          cast: [
            { role: 'istri', x: 0.6, z: 2.2, anim: 'wave' },
            { role: 'suami', x: -0.6, z: 2.2, anim: 'tired' },
          ],
          initialCamera: { target: 'wide', zoom: 1.15 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: `${istri} pulang membawa kabar laporan kantornya dipuji bos dan masuk daftar calon naik jabatan.`, tone: 'narasi' },
          { speaker: suami, speakerKey: 'suami', text: 'Keren, Neng...', anim: 'shy' },
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Senyumnya tipis, lalu ia kembali menatap layar HP dalam diam.', tone: 'narasi' },
        ],
        choices: [
          {
            id: '1',
            label: 'Duduk di sebelah, pegang tangan: "Aa kenapa? Cerita yuk."',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Aa bangga banget, cuma kadang takut nggak cukup cepat ngejar.', anim: 'hug' },
            ],
            toastNote: 'Kalian berdua merasa jauh lebih saling percaya.',
          },
          {
            id: '2',
            label: `Belikan martabak kesukaan ${suami} biar ceria`,
            cost: 25000,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Tau aja obat minder Aa. Selamat ya, Neng.', anim: 'laugh' },
            ],
            toastNote: 'Suasana rumah kembali hangat.',
          },
          {
            id: '3',
            label: `Simpan kabar baiknya sendiri biar ${suami} nggak minder`,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Neng malah jadi nggak bisa seneng gara-gara Aa. Maaf ya.', anim: 'shy' },
            ],
            toastNote: 'Ada ganjalan kecil yang belum tuntas.',
          },
        ],
      };

    // HARI 61 · SUAMI — Istri Sakit, Suami Masak Sendiri Perdana
    case 'J5':
      return {
        id: 'J5',
        kind: 'story',
        chapter: 4,
        title: 'Bubur Perdana',
        subtitle: 'Hari 61 · 06.30 · Pagi di Dapur',
        chooser: 'suami',
        cinematic: {
          location: 'Kamar & Dapur',
          clockMin: 6 * 60 + 30,
          cast: [
            { role: 'suami', x: 3.0, z: -3.2, anim: 'think' },
            { role: 'istri', x: -4.8, z: -3.7, anim: 'tired' },
          ],
          initialCamera: { target: 'wide', zoom: 1.14 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: `${istri} demam di kasur. ${suami} menatap kompor seperti menatap soal ujian.`, tone: 'narasi' },
          { speaker: istri, speakerKey: 'istri', text: 'Jangan sampai dapurnya meledak ya, A.', anim: 'laugh' },
        ],
        choices: [
          {
            id: '1',
            label: 'Coba masak bubur hangat sendiri dari awal',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Buburnya agak kental dan sedikit kecokelatan di pinggir panci.', tone: 'narasi' },
              { speaker: istri, speakerKey: 'istri', text: 'Ini bubur paling enak versi agak gosong, A.', anim: 'hug' },
            ],
            toastNote: `${istri} merasa sangat disayang.`,
          },
          {
            id: '2',
            label: 'Beli bubur ayam Mang Udin, tambah teh hangat buatan sendiri',
            cost: 18000,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Yang penting teh hangatnya buatan Aa.', anim: 'nod' },
            ],
            toastNote: `${istri} cepat beristirahat lebih nyaman.`,
          },
          {
            id: '3',
            label: 'Telepon Bu Sari minta resep cepat & temani kompres',
            reactions: [
              { speaker: 'Bu Sari', speakerKey: 'bu_sari', text: 'Pintar nanya, A! Bukan sok jago.', anim: 'laugh' },
            ],
            toastNote: 'Bu Sari senang membantu merawat kalian.',
          },
        ],
      };

    // HARI 68 · ISTRI — Telepon Ibu "Kapan Pulang?"
    case 'J6':
      return {
        id: 'J6',
        kind: 'story',
        chapter: 4,
        title: 'Telepon dari Ibu',
        subtitle: 'Hari 68 · 16.00 · Sore yang Rindu',
        chooser: 'istri',
        cinematic: {
          location: 'Teras Rumah',
          clockMin: 16 * 60,
          cast: [
            { role: 'istri', x: 0.4, z: 3.0, anim: 'shy' },
            { role: 'suami', x: -0.6, z: 3.0, anim: 'idle' },
          ],
          initialCamera: { target: 'istri', zoom: 1.18 },
        },
        lines: [
          { speaker: 'Ibu', speakerKey: 'narasi', text: 'Geus lila teu ulin ka imah. (Sudah lama nggak main ke rumah.)', tone: 'normal' },
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Di dapur hening sejenak setelah telepon ditutup.', tone: 'narasi' },
        ],
        choices: [
          {
            id: '1',
            label: '"Neng kangen Ibu, A. Akhir pekan depan kita mudik sebentar, ya?"',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Ayo! Aa juga kangen sambel Ibu.', anim: 'hug' },
            ],
            toastNote: 'Rasa rindu ke rumah mulai terobati.',
          },
          {
            id: '2',
            label: '"Video call bareng dulu aja, ongkosnya ditabung."',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: 'Ibu tertawa lebar melihat wajah kalian berdua di layar HP.', tone: 'narasi' },
            ],
            toastNote: `${suami} menghargai kedewasaanmu.`,
          },
          {
            id: '3',
            label: '"Nanti aja deh, masih sibuk." (dipendam sendiri)',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Neng mah kalau kangen bilang aja, nggak usah dipendam.', anim: 'nod' },
            ],
            toastNote: `${istri} masih memendam rasa rindu.`,
          },
        ],
      };

    // HARI 70 · ISTRI — Petunjuk Amplop #2 (hanya jika RAHASIA_AMPLOP = YA)
    case 'C2':
      return {
        id: 'C2',
        kind: 'story',
        chapter: 4,
        title: 'Amplop di Dasar Lemari',
        subtitle: 'Hari 70 · 20.00 · Mengemas Tas Kecil',
        chooser: 'istri',
        cinematic: {
          location: 'Kamar Utama',
          clockMin: 20 * 60,
          cast: [{ role: 'istri', x: -3.2, z: -4.2, anim: 'surprised' }],
          initialCamera: { target: 'bed', zoom: 1.18 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Di dasar lemari, selembar uang seratus ribu terlipat rapi bersama kertas bertuliskan "Dari Mamah".', tone: 'narasi' },
        ],
        choices: [
          {
            id: '1',
            label: 'Taruh kembali dan tunggu waktu yang pas untuk bicara',
            reactions: [
              { speaker: 'Narasi', speakerKey: 'narasi', text: `${istri} memilih diam malam ini, tapi rahasia ini hampir terbuka.`, tone: 'narasi' },
            ],
            toastNote: `${istri} akan mengingat ini sampai Bab 5.`,
          },
          {
            id: '2',
            label: 'Tanya langsung malam ini juga',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Neng... nanti Aa jelasin semuanya ya.', anim: 'shy' },
            ],
            toastNote: `${suami} tampak siap bicara jujur.`,
          },
          {
            id: '3',
            label: `Minta ${suami} jujur soal hari pertama`,
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Maaf ya, Neng. Aa nggak bermaksud nyembunyiin.', anim: 'nod' },
            ],
            toastNote: 'Sebuah pengakuan mulai terbuka.',
          },
        ],
      };

    // HARI 75 · BERDUA — Kalender Laut & Poster PS5 (Pembuka Konflik Bab 5)
    case 'J7':
      return {
        id: 'J7',
        kind: 'story',
        chapter: 4,
        title: 'Laut & Poster PS5',
        subtitle: 'Hari 75 · 17.00 · Jalan Pulang Lewat Kafe Maya',
        chooser: 'berdua',
        cinematic: {
          location: 'Depan Kafe Maya',
          clockMin: 17 * 60,
          cast: [
            { role: 'suami', x: -0.6, z: 3.0, anim: 'idle' },
            { role: 'istri', x: 0.6, z: 3.0, anim: 'think' },
          ],
          initialCamera: { target: 'wide', zoom: 1.15 },
        },
        lines: [
          { speaker: 'Narasi', speakerKey: 'narasi', text: `${istri} berhenti lama di depan kalender bergambar Pantai Pangandaran di Kafe Maya.`, tone: 'narasi' },
          { speaker: 'Narasi', speakerKey: 'narasi', text: `Di kios sebelah, ${suami} berhenti menatap poster promo PS5.`, tone: 'narasi' },
          { speaker: 'Narasi', speakerKey: 'narasi', text: 'Keduanya saling menoleh dan tertawa kecil.', tone: 'narasi' },
        ],
        choices: [
          {
            id: '1',
            label: '"Kapan-kapan kita ke laut dulu, baru PS5."',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Deal! Tapi jangan lupa nabung juga ya.', anim: 'laugh' },
            ],
            toastNote: 'Kalian berjanji mendahulukan liburan laut.',
          },
          {
            id: '2',
            label: '"Kita nabung dua celengan bareng, yuk!"',
            isDefault: true,
            reactions: [
              { speaker: istri, speakerKey: 'istri', text: 'Biar adil, dua-duanya punya celengan sendiri.', anim: 'nod' },
            ],
            toastNote: 'Ide dua celengan mulai direncanakan.',
          },
          {
            id: '3',
            label: '"Yang penting jangan ada yang beli diam-diam ya."',
            reactions: [
              { speaker: suami, speakerKey: 'suami', text: 'Siap komandan! Janji nggak bakal diam-diam.', anim: 'wave' },
            ],
            toastNote: `${istri} akan mengingat janji ini di Bab 5.`,
          },
        ],
      };

    default:
      return null;
  }
}

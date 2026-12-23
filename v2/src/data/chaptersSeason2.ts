import type { ActiveScene, SaveState } from '../types/game';
import type { ChapterMeta } from './chapters';

export const CHAPTERS_SEASON_2: ChapterMeta[] = [
  { no: 7, title: 'Dua Garis / Kapan Nyusul?', daysLabel: 'Hari 105–147', summary: 'Pilih jalur bertiga (hamil, ngidam tengah malam, USG, tujuh bulanan, Tas Lahiran) atau Jalur Berdua (Bab 7B–9B).', rewardText: 'Boks Bayi / Jalur Berdua' },
  { no: 8, title: 'Lahiran / Malam Hujan', daysLabel: 'Hari 148–149', summary: 'Suami dipanggil saat rapat, hujan, SunnyJek 34 menit, pick-up Pak Darto & Pak Budi turun tangan.', rewardText: 'Foto Bertiga + 30 Koin Cinta' },
  { no: 9, title: 'Begadang / Si Oren', daysLabel: 'Hari 150–170', summary: 'Jadwal malam jam 02.00, dimarahi bos, istri kelelahan & Dokter Hadi — atau merawat kucing oren bernama Cicilan.', rewardText: 'Gendongan Batik / Rumah Kucing' },
  { no: 10, title: 'Pinjam Dulu Seratus', daysLabel: 'Hari 176–196', summary: 'Chat Asep, gosip pengurangan orang di kantor, keponakan masuk RS, hingga tawaran investasi Dodi.', rewardText: 'Celengan Ayam + 20 Koin Cinta' },
  { no: 11, title: 'Usaha Keluarga', daysLabel: 'Hari 204–250', summary: 'Buka warung nasi Sunda / kedai Kak Maya / titip Bu Ratna, dilema resign, kisah Nina–Raka, & utang warung.', rewardText: 'Papan Nama Usaha / Lencana Karier' },
  { no: 12, title: 'Semesta Kecil Kita', daysLabel: 'Hari 251–280', summary: 'Beli rumah & bangun lantai 2, syukuran akbar bersama warga (semua pilihan lama disebut!), & 3 Ending Musim 2.', rewardText: 'Lampu Semesta + 3 Ending' },
];

function fillVars2(text: string, s: SaveState): string {
  const baby = s.flags.BABY_NAME || 'Dedek';
  return text
    .replaceAll('{SUAMI}', s.suami.name)
    .replaceAll('{ISTRI}', s.istri.name)
    .replaceAll('{BAYI}', baby)
    .replaceAll('{KERJA_SUAMI}', s.suami.career.companyName || 'Kantor')
    .replaceAll('{KERJA_ISTRI}', s.istri.career.companyName || 'Tempat Kerja');
}

export function buildSeason2Scene(sceneId: string, s: SaveState): ActiveScene | null {
  const f = (t: string) => fillVars2(t, s);
  const baby = s.flags.BABY_NAME || 'Dedek';

  switch (sceneId) {
    // ================= BAB 7: DUA GARIS =================
    case '7.0':
      return {
        id: '7.0',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Ngobrol di Kasur',
        subtitle: `Hari ${s.day}, 21.00 · Awal Musim 2: Bertiga`,
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: 'A, menurut Aa, kita siap nggak kalau bertiga?' },
        ],
        choices: [
          { id: '1', label: 'Siap. Mari mulai babak baru bertiga.', sub: 'PUNYA_BAYI = YA · Lanjut Bab 7–9 (hamil, ngidam, lahiran)' },
          { id: '2', label: 'Belum siap dulu.', sub: '(*) Lanjut Jalur Berdua (7B–9B) · Ditanya lagi tiap 28 hari', isDefault: true },
          { id: '3', label: 'Tanpa anak, kita fokus berdua.', sub: 'Lanjut Jalur Berdua (7B–9B) · Tidak ditanya lagi' },
        ],
      };

    case '7.1':
      return {
        id: '7.1',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Dua Garis',
        subtitle: 'Hari 106, 05.10 · Subuh yang mengubah segalanya',
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: 'A. Bangun. Ini garisnya berapa?' },
          { speaker: s.suami.name, text: 'Dua. Eh, dua itu bagus atau kurang?' },
          { speaker: s.istri.name, text: 'Dua itu bertiga, A.' },
          { speaker: 'Narasi', text: 'RINDU keduanya -20, KESAL keduanya kembali ke 0.', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Kabari orang tua dulu', sub: '(*) Hubungan Mamah +10', isDefault: true },
          { id: '2', label: 'Simpan berdua dulu', sub: 'PERCAYA keduanya +5' },
          { id: '3', label: 'Kabari grup WA warga', sub: '42 chat masuk dalam 3 menit!' },
        ],
      };

    case '7.2':
      return {
        id: '7.2',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Trimester 1',
        subtitle: 'Hari 110, 17.30 · Bau bawang goreng',
        chooser: 'suami',
        lines: [
          { speaker: 'Narasi', text: f('{SUAMI} menumis bawang goreng di dapur.'), tone: 'narasi' },
          { speaker: s.istri.name, text: 'Aa masak apa? Keluarin. Dari rumah.' },
          { speaker: s.suami.name, text: 'Bawangnya?' },
          { speaker: s.istri.name, text: 'Aa-nya juga.' },
        ],
        choices: [
          { id: '1', label: 'Mandi, buka jendela, masak ulang tanpa bawang', sub: 'KESAL istri -10 · Sabar menghadapi mual trimester 1' },
          { id: '2', label: '"Masa bau gini aja nggak kuat?"', sub: 'KESAL istri +20 · Istri makin sensitif' },
        ],
      };

    case '7.3':
      return {
        id: '7.3',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Ngidam Mangga Muda',
        subtitle: 'Hari 122, 23.00 · Batas waktu 60 detik!',
        chooser: 'suami',
        timedSeconds: 60,
        lines: [
          { speaker: s.istri.name, text: 'A, Neng pengen rujak mangga muda.' },
          { speaker: s.suami.name, text: 'Besok pagi, ya?' },
          { speaker: s.istri.name, text: 'Yang pengennya sekarang.' },
        ],
        choices: [
          { id: '1', label: 'Ketuk pintu Bu Sari baik-baik', sub: 'Bu Sari +10, KESAL istri -15' },
          { id: '2', label: 'Petik diam-diam memakai senter', sub: 'KESAL istri -15 · Memicu Drama Mangga di grup WA!' },
          { id: '3', label: 'Pura-pura tidur', sub: 'KESAL istri +25' },
        ],
      };

    case '7.3_wa':
      return {
        id: '7.3_wa',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Drama Mangga (Grup WA)',
        subtitle: 'Hari 123, 07.30 · WA Warga Sunnyvale',
        chooser: 'suami',
        lines: [
          { speaker: 'Bu Sari (WA)', text: 'Punten, mangga saya hilang 4. Ada yang lihat?', tone: 'wa' },
          { speaker: 'Bu Mimin (WA)', text: 'Saya nggak nuduh ya, tapi tadi malem ada yang bawa senter', tone: 'wa' },
          { speaker: 'Pak Darto (WA)', text: 'Paling kalong', tone: 'wa' },
          { speaker: 'Bu Mimin (WA)', text: 'Kalong mah nggak pake sendal jepit, Pak', tone: 'wa' },
        ],
        choices: [
          { id: '1', label: '"Saya, Bu. Istri saya ngidam."', sub: 'Hubungan warga +10 · Bu Sari kirim sekeranjang mangga!' },
          { id: '2', label: 'Japri Bu Sari diam-diam', sub: 'Bu Sari +5 · Urusan selesai halus' },
          { id: '3', label: 'Diam saja', sub: 'Sendal jepit jadi bahan gosip 7 hari' },
        ],
      };

    case '7.4_a':
      return {
        id: '7.4_a',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Ngidam Seblak',
        subtitle: 'Hari 125, 20.00 · Trimester 2',
        chooser: 'suami',
        lines: [
          { speaker: s.istri.name, text: 'A, tiba-tiba pengen seblak pedas...' },
          { speaker: 'Narasi', text: 'Setelah seblak datang ke rumah (Rp15.000):', tone: 'narasi' },
          { speaker: s.istri.name, text: 'Udah nggak pengen, A.' },
          { speaker: s.suami.name, text: '(menatap mangkuk seblak merah menyala)', tone: 'bisik' },
        ],
        choices: [
          { id: '1', label: 'Makan sendiri sampai kepedesan & menangis (Rp15.000)', sub: 'KESAL istri -10 · Pengorbanan suami sejati', cost: 15000 },
          { id: '2', label: 'Tolak beli karena mubazir', sub: 'KESAL istri +10' },
        ],
      };

    case '7.4_b':
      return {
        id: '7.4_b',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Ngidam Baju Pink',
        subtitle: 'Hari 131, 06.45 · Sebelum berangkat kerja',
        chooser: 'suami',
        lines: [
          { speaker: s.istri.name, text: 'Pake ini ke kantor, ya. Dedeknya yang minta.' },
          { speaker: 'Pak Bos', text: 'Presentasinya bagus. Bajunya juga.' },
        ],
        choices: [
          { id: '1', label: 'Turuti pakai baju pink ke kantor', sub: 'KESAL istri -10 · Jadi legenda di kantor' },
          { id: '2', label: 'Tolak, pakai kemeja biasa', sub: 'KESAL istri +10' },
        ],
      };

    case '7.4_c':
      return {
        id: '7.4_c',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Ngidam Bengkel Pak Darto',
        subtitle: 'Hari 133, 15.30 · Trimester 2',
        chooser: 'suami',
        lines: [
          { speaker: s.istri.name, text: 'Neng cuma mau cium bau olinya.' },
          { speaker: 'Pak Darto', text: 'Silakan. Gratis. Yang bayar mah ganti olinya.' },
        ],
        choices: [
          { id: '1', label: 'Temani istri mampir ke bengkel Pak Darto', sub: 'KESAL istri -10, Pak Darto +5' },
          { id: '2', label: 'Ajak langsung pulang saja', sub: 'KESAL istri +10' },
        ],
      };

    case '7.5':
      return {
        id: '7.5',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · USG Bersama Dokter Hadi',
        subtitle: 'Hari 128, 16.30 · Klinik Sunnyvale',
        chooser: 'berdua',
        lines: [
          { speaker: 'Dokter Hadi', text: 'Ini kepalanya, ini tangannya. Sehat.' },
          { speaker: s.suami.name, text: 'Yang goyang-goyang itu apa, Dok?' },
          { speaker: 'Dokter Hadi', text: 'Itu tangan Bapak, kena layar.' },
        ],
        choices: [
          { id: '1', label: 'Tebak & Pilih Nama Si Kecil Sekarang', sub: '(*) Membuka kotak pemilihan nama bayi berdua', isDefault: true },
        ],
      };

    case '7.6':
      return {
        id: '7.6',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Syukuran Tujuh Bulanan',
        subtitle: 'Hari 139, 10.00 · Ramai warga datang',
        chooser: 'berdua',
        lines: [
          { speaker: 'Bu Mimin', text: 'Perutnya lancip, pasti laki-laki.' },
          { speaker: 'Bu Ratna', text: 'Kemarin Ibu bilang bulat, pasti perempuan.' },
          { speaker: 'Narasi', text: 'Biaya syukuran tujuh bulanan Rp150.000 dari Uang Bersama. Hubungan semua warga +10!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Aamiin, yang penting sehat dua-duanya!', sub: '(*) UANG -150.000, warga +10', isDefault: true },
        ],
      };

    case '7.7':
      return {
        id: '7.7',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7 · Siapkan Tas Lahiran',
        subtitle: 'Hari 145, 19.00 · Pilih 5 dari 8 barang!',
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: 'A, yuk beresin tas lahiran sekarang. Jangan sampai lupa barang penting!' },
          { speaker: 'Narasi', text: 'Pilih tepat 5 dari 8 barang. Hadiah Akhir Bab 7: Boks Bayi!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Buka Tas Lahiran (Pilih 5 dari 8)', sub: '(*) Menentukan skor SIAP_LAHIRAN (0–4)', isDefault: true },
        ],
      };

    // ================= BAB 8: LAHIRAN =================
    case '8.1':
      return {
        id: '8.1',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8 · Dipanggil Saat Rapat',
        subtitle: 'Hari 148, 13.40 · Ruang Rapat',
        chooser: 'suami',
        lines: [
          { speaker: 'Pak Bos', text: 'Jadi target bulan depan...' },
          { speaker: 'Narasi', text: 'HP suami bergetar 6 kali di atas meja.', tone: 'narasi' },
          { speaker: `${s.istri.name} (WA)`, text: 'A', tone: 'wa' },
          { speaker: `${s.istri.name} (WA)`, text: 'Kayaknya sekarang', tone: 'wa' },
        ],
        choices: [
          { id: '1', label: 'Berdiri: "Pak, istri saya mau lahiran!"', sub: 'PERCAYA istri +10 · Pak Bos: "Terus kenapa masih di sini? Lari!"' },
          { id: '2', label: 'Izin pelan-pelan', sub: 'PERCAYA istri +5' },
          { id: '3', label: 'Tunggu rapat selesai', sub: 'KESAL istri +25, Pak Bos ikut kaget' },
        ],
      };

    case '8.2':
      return {
        id: '8.2',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8 · Hujan & SunnyJek Telat',
        subtitle: 'Hari 148, 14.00 · Di rumah saat hujan deras',
        chooser: 'istri',
        lines: [
          { speaker: 'SunnyJek', text: 'Pengemudi Anda 34 menit lagi.' },
          { speaker: s.istri.name, text: 'Tiga puluh empat menit?!' },
        ],
        choices: [
          { id: '1', label: 'Kirim ke grup WA warga', sub: 'Lanjut warga turun tangan!' },
          { id: '2', label: 'Telepon Bu Sari', sub: 'Bu Sari +10 · Warga langsung siaga!' },
          { id: '3', label: 'Telepon Dokter Hadi', sub: 'Panduan tenang · LELAH -5' },
        ],
      };

    case '8.3':
      return {
        id: '8.3',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8 · Pick-Up Pak Darto',
        subtitle: 'Hari 148, 14.10 · Warga Sunnyvale bersatu!',
        chooser: 'suami',
        lines: [
          { speaker: 'Bu Sari (WA)', text: 'Neng udah mau lahiran! Siapa yang ada mobil?', tone: 'wa' },
          { speaker: 'Pak Darto (WA)', text: 'Pake pick-up saya, 2 menit', tone: 'wa' },
          { speaker: 'Pak Budi (WA)', text: 'Saya ikut jaga', tone: 'wa' },
          { speaker: 'Bu Ratna (WA)', text: 'Akur juga akhirnya', tone: 'wa' },
          { speaker: 'Pak Budi', text: 'Pelan, To! Ada lubang!' },
          { speaker: 'Pak Darto', text: 'Saya hafal lubangnya, Di. Separuhnya kamu yang lapor.' },
          { speaker: s.istri.name, text: 'BAPAK-BAPAK. JALAN.' },
        ],
        choices: [
          { id: '1', label: 'Langsung ke klinik', sub: 'Tiba lebih dulu menyambut' },
          { id: '2', label: 'Pulang dulu mengambil tas lahiran', sub: 'SIAP_LAHIRAN +1' },
          { id: '3', label: 'Susul pick-up di jalan', sub: 'RINDU istri -10' },
        ],
      };

    case '8.4': {
      const ready = (s.flags.SIAP_LAHIRAN ?? 0) >= 3;
      return {
        id: '8.4',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8 · Ruang Bersalin',
        subtitle: `Hari 148, 15.30 · Skor Siap Lahiran: ${s.flags.SIAP_LAHIRAN ?? 0}/4`,
        chooser: 'suami',
        lines: [
          {
            speaker: 'Narasi',
            text: ready
              ? 'Tas lahiran lengkap! Semua kebutuhan siap, suasana ruang bersalin tenang.'
              : 'Persiapan tas agak kurang — Bu Ratna berlari membawa kain dari toko! (Ibu dan bayi selalu selamat.)',
            tone: 'narasi',
          },
          { speaker: s.istri.name, text: 'Aa jangan pingsan.' },
          { speaker: s.suami.name, text: 'Aa nggak pingsan. Aa duduk mendadak.' },
        ],
        choices: [
          { id: '1', label: 'Genggam tangan istri erat', sub: 'RINDU istri -20' },
          { id: '2', label: '"Neng hebat. Sedikit lagi."', sub: 'PERCAYA istri +10' },
          { id: '3', label: 'Melucu untuk mencairkan suasana', sub: 'KESAL istri +5, lalu tertawa' },
        ],
      };
    }

    case '8.5':
      return {
        id: '8.5',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8 · Bertiga',
        subtitle: 'Hari 148, 17.05 · Hujan berhenti',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Suara tangis pertama terdengar. Hujan di luar berhenti.', tone: 'narasi' },
          { speaker: 'Dokter Hadi', text: 'Selamat. Sehat dua-duanya.' },
          { speaker: s.suami.name, text: f('Assalamualaikum, {BAYI}.') },
          { speaker: s.istri.name, text: 'A, kamu nangis.' },
          { speaker: s.suami.name, text: 'Ini air hujan, Neng.' },
          { speaker: s.istri.name, text: 'Kita di dalam, A.' },
          { speaker: 'Narasi', text: 'Biaya klinik Rp300.000. Hadiah Akhir Bab 8: Foto Bertiga + 30 Koin Cinta!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: f('Selamat datang di dunia, {BAYI} ❤️'), sub: '(*) KESAL keduanya = 0, PERCAYA +10, +30 Koin Cinta', isDefault: true },
        ],
      };

    // ================= BAB 9: BEGADANG =================
    case '9.1':
      return {
        id: '9.1',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9 · Jam Dua Pagi',
        subtitle: 'Hari 152, 02.00 · Aturan baru: popok & susu Rp300.000/bln',
        chooser: 'berdua',
        lines: [
          { speaker: baby, text: '(menangis)' },
          { speaker: s.istri.name, text: 'A...' },
          { speaker: s.suami.name, text: 'Hmm.' },
          { speaker: s.istri.name, text: 'Giliran Aa.' },
          { speaker: s.suami.name, text: 'Tadi kan Aa.' },
          { speaker: s.istri.name, text: 'Tadi itu kemarin.' },
        ],
        choices: [
          { id: '1', label: 'Bagi jadwal malam bergantian', sub: '(*) LELAH keduanya +3 tiap malam', isDefault: true },
          { id: '2', label: 'Istri jaga semua malam', sub: 'LELAH istri +10 tiap malam' },
          { id: '3', label: 'Suami jaga semua malam', sub: 'LELAH suami +10 tiap malam, risiko telat' },
        ],
      };

    case '9.2':
      return {
        id: '9.2',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9 · Dimarahi Bos',
        subtitle: 'Hari 158, 10.00 · Efek kurang tidur',
        chooser: 'suami',
        lines: [
          { speaker: 'Pak Bos', text: 'Laporan ini kenapa ada tulisan "popok ukuran S"?' },
          { speaker: s.suami.name, text: 'Itu... daftar belanja, Pak.' },
        ],
        choices: [
          { id: '1', label: '"Maaf, Pak. Anak saya baru lahir, saya perbaiki hari ini."', sub: 'Diberi waktu · LELAH +5' },
          { id: '2', label: '"Maaf, Pak."', sub: 'KESAL suami +10' },
          { id: '3', label: 'Salahkan printer kantor', sub: 'Peluang 50% ketahuan' },
        ],
      };

    case '9.3':
      return {
        id: '9.3',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9 · Istri Kelelahan',
        subtitle: 'Hari 161, 17.30 · Pulang kerja',
        chooser: 'suami',
        lines: [
          { speaker: 'Narasi', text: 'Cucian menumpuk. Istri duduk lemas di lantai dapur.', tone: 'narasi' },
          { speaker: s.suami.name, text: 'Neng, belum masak?' },
          { speaker: s.istri.name, text: '...' },
          { speaker: s.istri.name, text: 'Neng belum mandi dari kemarin, A.' },
        ],
        choices: [
          { id: '1', label: f('Ambil {BAYI}: "Neng mandi, tidur. Sisanya Aa."'), sub: 'LELAH istri -25, KESAL istri -20' },
          { id: '2', label: '"Aa juga capek di kantor."', sub: 'KESAL istri +25 · Adegan marah' },
          { id: '3', label: 'Panggil Bu Sari untuk menemani', sub: 'LELAH istri -15, Bu Sari +10' },
        ],
      };

    case '9.4':
      return {
        id: '9.4',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9 · Tidak Harus Kuat',
        subtitle: 'Hari 163, 20.00 · Ruang tamu',
        chooser: 'suami',
        lines: [
          { speaker: s.istri.name, text: f('Neng sayang {BAYI}. Tapi kadang Neng pengen nangis aja.') },
        ],
        choices: [
          { id: '1', label: '"Makasih udah cerita. Besok kita ke Dokter Hadi, ya."', sub: 'PERCAYA istri +15, LELAH istri -15 · Dokter Hadi memberi dukungan' },
          { id: '2', label: 'Peluk dan dengarkan sampai tenang', sub: 'RINDU istri -20 · Bu Sari menyarankan periksa ke Dokter Hadi' },
        ],
      };

    case '9.5':
      return {
        id: '9.5',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9 · Senyum Pertama',
        subtitle: 'Hari 170, 05.30 · Pagi yang indah',
        chooser: 'berdua',
        lines: [
          { speaker: s.suami.name, text: f('Neng! {BAYI} senyum ke Aa!') },
          { speaker: s.istri.name, text: 'Itu lagi pup, A.' },
          { speaker: s.suami.name, text: 'Pup sambil senyum. Anak kita multitasking.' },
          { speaker: 'Narasi', text: 'Hadiah Akhir Bab 9: Gendongan Batik + 20 Koin Cinta!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Lanjut ke Bab 10: Pinjam Dulu Seratus', sub: '(*) +20 Koin Cinta', isDefault: true },
        ],
      };

    // ================= JALUR BERDUA (7B - 9B) =================
    case '7B':
      return {
        id: '7B',
        kind: 'story',
        chapter: 7,
        title: 'Bab 7B · Kapan Nyusul?',
        subtitle: 'Hari 112 · Jalur Berdua · Kondangan warga',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Pertanyaan yang sama untuk ketujuh kalinya bulan ini.', tone: 'narasi' },
          { speaker: 'Bu Mimin', text: 'Kapan nih nyusul punya momongan?' },
          ...(s.flags.TEMAN_MIMIN
            ? [{ speaker: 'Bu Mimin', text: 'Maaf ya, Neng. Ibu juga dulu paling sebel ditanya begitu.' }]
            : []),
        ],
        choices: [
          { id: '1', label: '"Doanya aja, Bu. Itu urusan kami berdua."', sub: '(*) PERCAYA keduanya +10', isDefault: true },
          { id: '2', label: '"Nanti kalau harga popok turun."', sub: 'Hubungan warga +5' },
          { id: '3', label: 'Diam saja menahan kesal', sub: 'KESAL keduanya +10' },
        ],
      };

    case '8B':
      return {
        id: '8B',
        kind: 'story',
        chapter: 8,
        title: 'Bab 8B · Malam Hujan',
        subtitle: 'Hari 148 · Jalur Berdua · Bu Sari jatuh',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Bu Sari jatuh di kamar mandi. SunnyJek 34 menit lagi.', tone: 'narasi' },
          { speaker: 'Pak Darto (WA)', text: 'Pake pick-up saya, 2 menit', tone: 'wa' },
          { speaker: 'Pak Budi (WA)', text: 'Saya ikut jaga', tone: 'wa' },
          { speaker: 'Bu Ratna (WA)', text: 'Akur juga akhirnya', tone: 'wa' },
          { speaker: 'Bu Sari', text: 'Ibu punya anak satu di Jakarta, dua di sebelah rumah.' },
        ],
        choices: [
          { id: '1', label: 'Temani Bu Sari semalaman di klinik', sub: '(*) LELAH +15, Bu Sari +20', isDefault: true },
          { id: '2', label: 'Hubungi anaknya di Jakarta', sub: 'Anak Bu Sari langsung pulang menjenguk' },
        ],
      };

    case '9B':
      return {
        id: '9B',
        kind: 'story',
        chapter: 9,
        title: 'Bab 9B · Si Oren (Cicilan)',
        subtitle: 'Hari 160 · Jalur Berdua · Pakan Rp50.000/bulan',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Kucing oren masuk rumah dan tidak mau pergi.', tone: 'narasi' },
          { speaker: s.suami.name, text: 'Jangan dikasih nama, nanti betah.' },
          { speaker: s.istri.name, text: 'Namanya Cicilan. Soalnya datang tiap bulan.' },
          { speaker: 'Narasi', text: 'Jam dua pagi, Cicilan mengeong. Hadiah: Rumah Kucing + 60 Koin Cinta!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Bagi tugas merawat Cicilan', sub: '(*) LELAH -10, PERCAYA +10, +60 Koin Cinta', isDefault: true },
          { id: '2', label: '"Kan kamu yang mau kucing."', sub: 'KESAL keduanya +15, +60 Koin Cinta' },
        ],
      };

    // ================= BAB 10: PINJAM DULU SERATUS =================
    case '10.1':
      return {
        id: '10.1',
        kind: 'story',
        chapter: 10,
        title: 'Bab 10 · Chat Asep',
        subtitle: 'Hari 176, 12.10 · WA Pribadi',
        chooser: 'suami',
        lines: [
          { speaker: 'Asep (WA)', text: 'A, sehat?', tone: 'wa' },
          { speaker: s.suami.name, text: '(menutup HP) Kalau nanya sehat, pasti pinjam.' },
          { speaker: 'Asep (WA)', text: 'Pinjam dulu seratus', tone: 'wa' },
        ],
        choices: [
          { id: '1', label: 'Pinjamkan Rp100.000 setelah bilang ke istri', sub: 'UANG -100.000, PERCAYA istri +5', cost: 100000 },
          { id: '2', label: 'Pinjamkan Rp100.000 diam-diam', sub: 'UANG -100.000, PERCAYA istri -10', cost: 100000 },
          { id: '3', label: 'Tolak baik-baik', sub: 'KESAL Asep +10' },
        ],
      };

    case '10.2':
      return {
        id: '10.2',
        kind: 'story',
        chapter: 10,
        title: 'Bab 10 · Kantor Goyah',
        subtitle: 'Hari 183, 10.00 · Gosip kantor',
        chooser: 'suami',
        lines: [
          { speaker: 'Rekan', text: 'Katanya ada pengurangan orang. Lima.' },
          { speaker: s.suami.name, text: 'Kita di ruangan ini berapa?' },
          { speaker: 'Rekan', text: 'Enam.' },
        ],
        choices: [
          { id: '1', label: 'Cerita ke istri malam ini', sub: 'PERCAYA istri +10' },
          { id: '2', label: 'Pendam sendiri', sub: 'LELAH +15 · Ditagih di Adegan 10.4!' },
          { id: '3', label: 'Lembur seminggu penuh', sub: 'UANG +100.000, RINDU istri +20' },
        ],
      };

    case '10.3':
      return {
        id: '10.3',
        kind: 'story',
        chapter: 10,
        title: 'Bab 10 · Sekarang Lima Ratus',
        subtitle: 'Hari 189, 16.00 · Asep datang langsung',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Asep datang langsung ke rumah. Tidak bercanda kali ini.', tone: 'narasi' },
          { speaker: 'Asep', text: 'Anak saya masuk rumah sakit, A. Kurang lima ratus.' },
          { speaker: s.istri.name, text: 'Itu tabungan kita, A.', tone: 'bisik' },
          { speaker: s.suami.name, text: 'Itu keponakan kita, Neng.', tone: 'bisik' },
        ],
        choices: [
          { id: '1', label: 'Beri Rp500.000', sub: 'UANG -500.000, TOLONG_ASEP = YA', cost: 500000 },
          { id: '2', label: 'Beri Rp250.000 & ajak warga patungan', sub: '(*) UANG -250.000, TOLONG_ASEP = YA, warga +10', isDefault: true, cost: 250000 },
          { id: '3', label: 'Tolak uang, bantu urus administrasi RS', sub: 'LELAH +10, TOLONG_ASEP = YA' },
          { id: '4', label: 'Tolak sepenuhnya', sub: 'Hubungan Mamah -10' },
        ],
      };

    case '10.4':
      return {
        id: '10.4',
        kind: 'story',
        chapter: 10,
        title: 'Bab 10 · Pengumuman Kantor',
        subtitle: 'Hari 194, 15.00 · Rapat darurat',
        chooser: 'berdua',
        lines: [
          { speaker: 'Pak Bos', text: 'Tidak ada yang dikeluarkan. Tapi lembur dihapus.' },
          ...(s.flags.KANTOR_PENDAM
            ? [
                { speaker: s.istri.name, text: 'Jadi seminggu ini Aa takut sendirian?' },
                { speaker: s.suami.name, text: 'Aa nggak mau Neng ikut kepikiran.' },
                { speaker: s.istri.name, text: 'Neng udah kepikiran. Cuma nggak tahu mikirin apa.' },
              ]
            : [{ speaker: 'Narasi', text: 'Alhamdulillah, pekerjaan aman karena kalian saling terbuka.', tone: 'narasi' as const }]),
        ],
        choices: [
          { id: '1', label: 'Alhamdulillah, tarik napas lega', sub: s.flags.KANTOR_PENDAM ? '(*) KESAL istri +15' : '(*) Lega bersama', isDefault: true },
        ],
      };

    case '10.5':
      return {
        id: '10.5',
        kind: 'story',
        chapter: 10,
        title: 'Bab 10 · Tawaran Teman Lama',
        subtitle: 'Hari 196, 20.00 · WA Dodi',
        chooser: 'suami',
        lines: [
          { speaker: 'Dodi (WA)', text: 'Bro, modal sejuta, sebulan jadi tiga juta. Pasti.', tone: 'wa' },
          { speaker: 'Narasi', text: 'Hadiah Akhir Bab 10: Celengan Ayam + 20 Koin Cinta!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: '"Yang pasti cuma tagihan, Dod."', sub: 'PERCAYA istri +5, +20 Koin Cinta' },
          { id: '2', label: 'Tanya istri dulu (istri menolak)', sub: 'PERCAYA istri +10, +20 Koin Cinta' },
          { id: '3', label: 'Ikut modal Rp1.000.000 (Dodi menghilang!)', sub: 'UANG -1.000.000, PERCAYA istri -20', cost: 1000000 },
        ],
      };

    // ================= BAB 11: USAHA KELUARGA =================
    case '11.1':
      return {
        id: '11.1',
        kind: 'story',
        chapter: 11,
        title: 'Bab 11 · Ide Usaha Keluarga',
        subtitle: 'Hari 204, 20.00 · Meja makan',
        chooser: 'berdua',
        lines: [
          { speaker: s.istri.name, text: 'A, kata Bu Ratna sayur asem Neng bisa dijual.' },
          { speaker: s.suami.name, text: 'Bu Ratna bilang begitu?' },
          { speaker: s.istri.name, text: 'Dia bilang, "Daripada dikasih ke saya terus."' },
        ],
        choices: [
          { id: '1', label: 'Buka Warung Nasi Sunda (Rp1.500.000)', sub: 'PUNYA_WARUNG = YA · Usaha sendiri penuh', cost: 1500000 },
          { id: '2', label: 'Kedai kecil bersama Kak Maya (Rp1.000.000)', sub: 'PUNYA_WARUNG = YA · Kafe Maya ikut selamat!', cost: 1000000 },
          { id: '3', label: 'Titip jual di toko Bu Ratna (Rp300.000)', sub: '(*) PUNYA_WARUNG = YA · Laba Rp75.000/minggu', isDefault: true, cost: 300000 },
          { id: '4', label: 'Tidak usaha dulu (fokus karier)', sub: 'Lanjut langsung ke kisah Nina & Raka' },
        ],
      };

    case '11.2':
      return {
        id: '11.2',
        kind: 'story',
        chapter: 11,
        title: 'Bab 11 · Hari Pertama Warung',
        subtitle: 'Hari 212, 07.00 · Pembukaan perdana',
        chooser: 'berdua',
        lines: [
          { speaker: 'Narasi', text: 'Satu jam berlalu. Belum ada pembeli datang.', tone: 'narasi' },
          { speaker: s.suami.name, text: 'Mungkin tulisannya kurang besar.' },
          { speaker: s.istri.name, text: 'Tulisannya "TUTUP", A. Balik.' },
        ],
        choices: [
          { id: '1', label: 'Balik papan jadi "BUKA" & masak 3 pesanan!', sub: '(*) Pembeli langsung antre · Laba perdana +Rp100.000', isDefault: true },
        ],
      };

    case '11.3':
      return {
        id: '11.3',
        kind: 'story',
        chapter: 11,
        title: 'Bab 11 · Resign atau Tetap Ngantor?',
        subtitle: 'Hari 225, 21.00 · Pilihan besar keluarga',
        chooser: 'berdua',
        lines: [
          { speaker: s.suami.name, text: 'Kalau Aa resign, kita bisa jaga warung berdua.' },
          { speaker: s.istri.name, text: 'Kalau warungnya sepi?' },
          { speaker: s.suami.name, text: 'Ya sepi berdua.' },
        ],
        choices: [
          { id: '1', label: 'Satu orang resign menjaga warung', sub: 'Laba Rp350.000/minggu, RINDU -20' },
          { id: '2', label: 'Tetap ngantor, warung buka akhir pekan', sub: '(*) Laba Rp150.000/minggu, LELAH +10/minggu', isDefault: true },
          ...(s.flags.TOLONG_ASEP
            ? [{ id: '3', label: 'Gaji Asep untuk menjaga warung', sub: 'Syarat TOLONG_ASEP · Laba Rp200.000/minggu, LELAH aman' }]
            : []),
        ],
      };

    case '11.4':
      return {
        id: '11.4',
        kind: 'story',
        chapter: 11,
        title: 'Bab 11 · Nina dan Raka',
        subtitle: 'Hari 232, 16.00 · Di depan Toko Bunga',
        chooser: 'berdua',
        lines: [
          { speaker: 'Nina', text: 'Minggu depan keluarga calon itu datang.' },
          { speaker: 'Raka', text: 'Tabungan saya belum cukup. Saya bisa apa?' },
        ],
        choices: [
          { id: '1', label: 'Bantu Raka bicara jujur ke orang tua Nina', sub: '(*) BANTU_NINA_RAKA = YA', isDefault: true },
          { id: '2', label: 'Pinjamkan Rp300.000 untuk lamaran sederhana', sub: 'UANG -300.000, BANTU_NINA_RAKA = YA', cost: 300000 },
          { id: '3', label: 'Jangan ikut campur', sub: 'Nina menunda perjodohan sendiri' },
        ],
      };

    case '11.5':
      return {
        id: '11.5',
        kind: 'story',
        chapter: 11,
        title: 'Bab 11 · Utang Warung',
        subtitle: 'Hari 246, 08.00 · Pelajaran dari Bu Ratna',
        chooser: 'istri',
        lines: [
          { speaker: 'Bu Ratna', text: 'Sekarang kamu ngerti perasaan saya.' },
          { speaker: s.istri.name, text: 'Pak Darto utangnya tujuh piring, Bu.' },
          { speaker: 'Bu Ratna', text: 'Di saya mah sejak 2019.' },
          { speaker: 'Narasi', text: 'Hadiah Akhir Bab 11: Papan Nama Usaha!', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Pasang tulisan "Utang maksimal 2 piring"', sub: 'Laba warung +10%!' },
          { id: '2', label: 'Tagih lewat grup WA', sub: 'UANG +50.000 · Dibaca 9, dibalas 0' },
          { id: '3', label: 'Biarkan saja demi rukun', sub: 'Hubungan warga +10' },
        ],
      };

    // ================= BAB 12: SEMESTA KECIL KITA =================
    case '12.1':
      return {
        id: '12.1',
        kind: 'story',
        chapter: 12,
        title: 'Bab 12 · Rencana Besar Rumah',
        subtitle: 'Hari 251, 20.00 · Pemilik kontrakan menawarkan',
        chooser: 'berdua',
        lines: [
          { speaker: s.suami.name, text: 'Pemilik rumah mau jual ke kita. Bisa dicicil.' },
          { speaker: s.istri.name, text: 'Rumah yang pintunya macet itu?' },
          { speaker: s.suami.name, text: 'Rumah yang pintunya macet itu.' },
        ],
        choices: [
          { id: '1', label: 'Beli & bangun lantai 2 (Rp3.000.000)', sub: 'Membuka syarat Ending A: Rumah Impian', cost: 3000000 },
          { id: '2', label: 'Beli, rapikan pelan-pelan (Rp1.000.000)', sub: '(*) Pilihan aman & hangat', isDefault: true, cost: 1000000 },
          { id: '3', label: 'Tetap mengontrak dulu', sub: 'Menabung lebih dulu tanpa beban' },
        ],
      };

    case '12.2':
      return {
        id: '12.2',
        kind: 'story',
        chapter: 12,
        title: 'Bab 12 · Pak Budi Jadi Mandor',
        subtitle: 'Hari 258, 08.00 · Renovasi rumah kita',
        chooser: 'berdua',
        lines: [
          { speaker: 'Pak Budi', text: 'Saya bantu, tapi pinggang saya...' },
          { speaker: s.suami.name, text: 'Bapak mandor aja. Yang angkat, saya.' },
          { speaker: 'Pak Budi', text: 'Udah lama saya pengen ditanya begitu.' },
          { speaker: 'Narasi', text: 'Pak Budi akhirnya bersedia periksa ke Dokter Hadi.', tone: 'narasi' },
        ],
        choices: [
          { id: '1', label: 'Lanjut menuju Syukuran Akbar!', sub: '(*) Menuju Hari 279', isDefault: true },
        ],
      };

    case '12.3': {
      const lines: ActiveScene['lines'] = [
        { speaker: 'Narasi', text: 'Semua warga Sunnyvale hadir. Kenangan pilihan lamamu hidup kembali!', tone: 'narasi' },
        { speaker: 'Bu Sari', text: 'Fotonya masih miring, Neng.' },
        { speaker: s.suami.name, text: 'Iya, miring.' },
        { speaker: s.istri.name, text: 'Nah, belajar juga akhirnya.' },
      ];
      if (s.flags.DAMAI_PAGAR) {
        lines.push({ speaker: 'Pak Darto', text: 'Patoknya kita cabut, ganti pohon mangga.' });
        lines.push({ speaker: 'Pak Budi', text: 'Asal miringnya ke rumah kamu.' });
      } else {
        lines.push({ speaker: 'Pak Darto', text: 'Pagar masih miring.' });
        lines.push({ speaker: 'Pak Budi', text: 'Tapi kamu duduk di sebelah saya.' });
      }
      if (s.flags.TEMAN_MIMIN) lines.push({ speaker: 'Bu Mimin', text: 'Sekarang teh dua cangkir Ibu habis terus.' });
      if (s.flags.PS5_RAHASIA) {
        lines.push({ speaker: 'Bu Mimin', text: 'Saya masih simpan foto paketnya.' });
        lines.push({ speaker: s.suami.name, text: 'Bu, tolong dihapus.' });
      }
      if (s.flags.PANGANDARAN) lines.push({ speaker: s.istri.name, text: 'Pasir Pangandaran masih ada di koper kita.' });
      if (s.flags.BELA_PASANGAN) lines.push({ speaker: 'Mamah', text: 'Mamah bangga waktu kamu bela istri di depan Mamah.' });
      if (s.flags.BANTU_NINA_RAKA) lines.push({ speaker: 'Raka', text: 'Bulan depan giliran kami. Kasurnya boleh dibalikin?' });
      if (s.flags.TOLONG_ASEP) {
        lines.push({ speaker: 'Asep', text: 'A, ini seratus yang dulu. Lunas.' });
        lines.push({ speaker: s.suami.name, text: '(menatap uang itu) Sehat, Sep?' });
      }
      if (s.flags.PUNYA_WARUNG) lines.push({ speaker: 'Pak Darto', text: 'Makanannya enak. Dicatat dulu, ya.' });
      if (s.flags.PUNYA_BAYI) lines.push({ speaker: 'Narasi', text: f('(Suara tangis {BAYI}. Sembilan orang berdiri bersamaan.)'), tone: 'narasi' });
      else lines.push({ speaker: 'Narasi', text: '(Cicilan si kucing tidur di atas kue syukuran.)', tone: 'narasi' });

      return {
        id: '12.3',
        kind: 'story',
        chapter: 12,
        title: 'Bab 12 · Syukuran Akbar Warga',
        subtitle: 'Hari 279, 16.00 · Seluruh Sunnyvale berkumpul',
        chooser: 'berdua',
        lines,
        choices: [
          { id: '1', label: 'Menuju Malam Penutup Musim 2 ✨', sub: '(*) Membuka Ending Musim 2 (Hari 280)', isDefault: true },
        ],
      };
    }

    case '12.4': {
      const bothTrust70 = s.suami.emotions.percaya >= 70 && s.istri.emotions.percaya >= 70;
      const bothTrust50 = s.suami.emotions.percaya >= 50 && s.istri.emotions.percaya >= 50;
      const endingType: 'A' | 'B' | 'C' = s.flags.BAB12_PLAN === 1 && bothTrust70 ? 'A' : bothTrust50 ? 'B' : 'C';

      const endingLines: ActiveScene['lines'] =
        endingType === 'A'
          ? [
              { speaker: 'Narasi', text: 'ENDING A — RUMAH IMPIAN · Balkon lantai 2. Lampu desa menyala.', tone: 'narasi' },
              { speaker: s.istri.name, text: 'Dari sini kelihatan semua, ya.' },
              { speaker: s.suami.name, text: 'Kelihatan kasur lipat kita dulu nggak?' },
              { speaker: s.istri.name, text: 'Kelihatan. Kita yang masih takut nggak punya gaji juga kelihatan.' },
              { speaker: s.suami.name, text: 'Mereka hebat, ya.' },
            ]
          : endingType === 'B'
          ? [
              { speaker: 'Narasi', text: 'ENDING B — SEDERHANA TAPI HANGAT · Teras rumah. Teh dua cangkir.', tone: 'narasi' },
              { speaker: s.suami.name, text: 'Rumah kita belum jadi-jadi, Neng.' },
              { speaker: s.istri.name, text: 'Kitanya udah.' },
            ]
          : [
              { speaker: 'Narasi', text: 'ENDING C — MULAI LAGI BARENG · Duduk di lantai, seperti hari pertama.', tone: 'narasi' },
              { speaker: s.istri.name, text: 'Kita banyak salahnya ya, A.' },
              { speaker: s.suami.name, text: 'Banyak. Aa boleh mulai dari yang paling besar?' },
              { speaker: s.istri.name, text: 'Boleh. Habis itu giliran Neng.' },
            ];

      endingLines.push(
        { speaker: 'Bu Mimin (WA)', text: 'Lampunya masih nyala ya jam segini', tone: 'wa' },
        { speaker: 'Bu Ratna (WA)', text: 'Bu Mimin...', tone: 'wa' },
        { speaker: `${s.istri.name} (WA)`, text: 'Iya, Bu. Masih nyala.', tone: 'wa' }
      );

      return {
        id: '12.4',
        kind: 'story',
        chapter: 12,
        title: `Bab 12 · Ending ${endingType}`,
        subtitle: 'Hari 280, 21.00 · Akhir Musim 2: Semesta Kecil Kita',
        chooser: 'berdua',
        lines: endingLines,
        choices: [
          { id: '1', label: 'Tamatkan Musim 2 & Terima Lampu Semesta ✨', sub: '(*) Mode Bebas Terbuka!', isDefault: true },
        ],
      };
    }

    default:
      return null;
  }
}

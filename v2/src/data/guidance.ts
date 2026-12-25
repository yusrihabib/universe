import type { ActiveModal, MissionItem, SaveState } from '../types/game';
import { getCalendarInfo } from '../store/useGameStore';

export type GuideActionType =
  | { type: 'modal'; modal: ActiveModal }
  | { type: 'advance_phase' }
  | { type: 'sleep' }
  | { type: 'skip_story' }
  | { type: 'do_mission'; missionId: string };

export interface NextStepGuide {
  shortLabel: string; // Ultra-short 1-line label for compact mobile .v2-bar
  title: string;      // Clear title inside MissionsModal "Fokus Sekarang" card
  detail: string;     // Friendly Indonesian explanation of what & why
  ctaLabel: string;   // Button text
  tone: 'story' | 'mission' | 'urgent' | 'reward';
  claimMissionId?: string;
  action: GuideActionType;
}

const STORY_KEY_DAYS = [
  1, 2, 3, 4, 7, 8, 12, 17, 22, 26, 27, 29, 31, 34, 35, 38, 40, 42, 47, 54, 61, 68, 70, 75, 83, 85, 86, 87, 90, 91, 92, 93, 95, 96, 98,
  105, 106, 110, 112, 122, 123, 125, 128, 131, 133, 139, 145, 148, 152, 158, 160, 161, 163, 170,
  176, 183, 189, 194, 196, 204, 212, 225, 232, 246, 251, 258, 279, 280,
];

export function getNextStoryUnlockDay(day: number): number | null {
  return STORY_KEY_DAYS.find((d) => d > day) ?? null;
}

export interface SleepBlockInfo {
  reason: string;
  ctaLabel: string;
  action: GuideActionType;
}

export function getPendingDailyMissions(s: SaveState): MissionItem[] {
  return s.missions.filter(
    (m) =>
      m.scope === 'harian' &&
      m.progress < m.target &&
      (!m.roleOnly || m.roleOnly === 'berdua' || m.roleOnly === s.activeRole)
  );
}

export function getSleepBlockInfo(s: SaveState): SleepBlockInfo | null {
  if (s.activeScene) {
    return {
      reason: 'Selesaikan adegan cerita yang sedang berjalan dulu sebelum tidur.',
      ctaLabel: 'Lanjut Cerita',
      action: { type: 'advance_phase' },
    };
  }
  if (s.day === 1 && !s.completedSceneIds.includes('1.5')) {
    return {
      reason: 'Belum bisa tidur! Selesaikan semua adegan Bab 1 hari ini dulu.',
      ctaLabel: 'Lanjut Cerita',
      action: { type: 'advance_phase' },
    };
  }
  if (s.billsDueNow) {
    return {
      reason: 'Belum bisa tidur! Bayar tagihan bulan ini di menu Kas dulu.',
      ctaLabel: 'Bayar Tagihan',
      action: { type: 'modal', modal: 'budget' },
    };
  }
  const pending = getPendingDailyMissions(s);
  if (pending.length > 0) {
    const first = pending[0];
    const extra = pending.length > 1 ? ` (+${pending.length - 1} misi lagi)` : '';
    const direct = getMissionDirectAction(first, s);
    return {
      reason: `Belum bisa tidur! Kerjakan dulu: "${first.title}"${extra}.`,
      ctaLabel: direct?.label ?? 'Buka Jurnal',
      action: direct?.action ?? { type: 'modal', modal: 'missions' },
    };
  }
  return null;
}

export function getNextStepGuide(s: SaveState): NextStepGuide {
  const cal = getCalendarInfo(s.day);
  const me = s[s.activeRole];
  const claimable = s.missions.find(
    (m) => !m.claimed && m.progress >= m.target && (!m.roleOnly || m.roleOnly === 'berdua' || m.roleOnly === s.activeRole)
  );

  // 1. Urgent: Monthly bill due
  if (s.billsDueNow) {
    return {
      shortLabel: `Bayar Tagihan Bln ${cal.month}!`,
      title: `Tagihan Bulan ${cal.month} Jatuh Tempo`,
      detail: 'Buka menu Kas → Tab Tagihan untuk membayar listrik, air, iuran & arisan dari Uang Bersama.',
      ctaLabel: 'Bayar Tagihan',
      tone: 'urgent',
      action: { type: 'modal', modal: 'budget' },
    };
  }

  // 2. Ready to claim reward!
  if (claimable) {
    return {
      shortLabel: `Klaim "${claimable.title}"`,
      title: 'Ada Hadiah Misi Siap Diklaim!',
      detail: `Misi "${claimable.title}" sudah selesai. Klaim sekarang agar Koin Cinta / hadiah uang langsung masuk.`,
      ctaLabel: 'Klaim Sekarang',
      tone: 'reward',
      claimMissionId: claimable.id,
      action: { type: 'modal', modal: 'missions' },
    };
  }

  // 3. Birthday surprise promise
  if (s.flags.JANJI_KEJUTAN_BESOK === s.day) {
    return {
      shortLabel: 'Siapkan Kejutan Ultah!',
      title: 'Janji Kejutan Ulang Tahun Hari Ini',
      detail: 'Kemarin kamu berjanji memberi kejutan hari ini. Buka Kas untuk menyiapkannya sebelum tidur.',
      ctaLabel: 'Siapkan Kejutan',
      tone: 'urgent',
      action: { type: 'modal', modal: 'budget' },
    };
  }

  // 4. Day 1 onboarding story scenes (1.1 -> 1.5)
  if (s.day === 1 && !s.completedSceneIds.includes('1.5')) {
    return {
      shortLabel: 'Lanjut Cerita H1',
      title: 'Bab 1: Kunci Rumah Pertama',
      detail: 'Ikuti adegan awal dulu (buka pintu, amplop, pilih kasur, foto nikah, & hitung anggaran) agar rumah mulai terasa hidup.',
      ctaLabel: 'Lanjut Cerita',
      tone: 'story',
      action: { type: 'advance_phase' },
    };
  }

  // 4b. Season 1 completed -> prompt to start Season 2!
  if (s.season1Completed && !s.season2Completed && s.day < 105) {
    return {
      shortLabel: 'Mulai Musim 2 (Bab 7)!',
      title: 'Musim 2: Bertiga Siap Dimulai!',
      detail: 'Semua pilihan Musim 1 tersimpan. Lanjut ke Bab 7 (Hari 105) untuk memilih jalur Bertiga atau Jalur Berdua.',
      ctaLabel: 'Mulai Musim 2',
      tone: 'story',
      action: { type: 'modal', modal: 'season1_end' },
    };
  }

  // 5. Interview ready in Bab 2
  if (s.day >= 5 && me.career.pendingInterviewJobId) {
    return {
      shortLabel: 'Ikuti Interview Kerja!',
      title: 'Panggilan Interview Sudah Masuk',
      detail: 'Buka menu Karier untuk menjawab 4 pertanyaan interview HRD agar bisa diterima kerja.',
      ctaLabel: 'Buka Karier',
      tone: 'urgent',
      action: { type: 'modal', modal: 'career' },
    };
  }

  // 6. Bab 2: Need to send CV & apply job
  if (s.day >= 3 && s.day <= 7 && !me.career.jobId && !me.career.pendingInterviewJobId) {
    return {
      shortLabel: 'Kirim CV Kerja (Bab 2)',
      title: 'Bab 2: Cari Pekerjaan Pertama',
      detail: 'Buka menu Karier → buat CV & kirim lamaran kerja (maksimal 3 tempat) supaya dapat gaji tiap Jumat minggu ke-4.',
      ctaLabel: 'Buat & Kirim CV',
      tone: 'story',
      action: { type: 'modal', modal: 'career' },
    };
  }

  // 7. Actionable daily mission not yet completed (must be done before sleeping!)
  const pendingDaily = getPendingDailyMissions(s);
  if (pendingDaily.length > 0) {
    const first = pendingDaily[0];
    const direct = getMissionDirectAction(first, s);
    return {
      shortLabel: `${first.actionLabel ?? first.title} (${first.progress}/${first.target})`,
      title: `Misi Hari Ini: ${first.title}`,
      detail: `${first.desc} (${pendingDaily.length} misi belum beres sebelum bisa tidur.)`,
      ctaLabel: direct?.label ?? 'Buka Jurnal',
      tone: 'mission',
      action: direct?.action ?? { type: 'modal', modal: 'missions' },
    };
  }

  // 8. Need to advance day / sleep (only after all daily missions are done!)
  const isSleepTime = s.phase === 'malam' || (s.day === 1 && s.completedSceneIds.includes('1.5'));
  if (isSleepTime) {
    const nextStory = getNextStoryUnlockDay(s.day);
    return {
      shortLabel: `Tidur → Hari ${s.day + 1}`,
      title: 'Waktunya Istirahat & Lanjut Hari Baru',
      detail:
        nextStory === s.day + 1
          ? `Semua misi hari ini beres! Tidur untuk membuka adegan cerita di Hari ${nextStory}.`
          : `Semua misi hari ini beres! Tidur untuk lanjut ke Hari ${s.day + 1}${nextStory ? ` (cerita utama berikutnya: Hari ${nextStory})` : ''}.`,
      ctaLabel: `Tidur → Hari ${s.day + 1}`,
      tone: 'story',
      action: { type: 'sleep' },
    };
  }

  // 9. Active workday / weekend progression (Musim 1 & Musim 2)
  if (!s.season2Completed && s.day < 280) {
    const nextStory = getNextStoryUnlockDay(s.day);
    const hasJob = Boolean(me.career.jobId);
    let stageBadge = 'Karier Aktif';
    let nextLabel = 'Lanjut Waktu';
    let detailText = '';

    if (cal.isWeekend) {
      stageBadge = 'Akhir Pekan';
      nextLabel = 'Aktivitas Akhir Pekan';
      detailText = 'Pilih kegiatan akhir pekan (pasar pagi, kerja bakti, taman, atau istirahat) untuk kurangi lelah & rindu.';
    } else if (s.day <= 2) {
      stageBadge = 'Adaptasi & Kenalan';
      nextLabel =
        s.phase === 'pagi'
          ? 'Keliling Desa'
          : s.phase === 'berangkat'
          ? 'Aktivitas Siang'
          : s.phase === 'kerja'
          ? 'Pulang ke Rumah'
          : 'Obrolan Sore';
      detailText =
        'Hari 1–2 fokus adaptasi rumah & kenalan warga. Lowongan kerja resmi dibuka mulai Hari 3!';
    } else if (s.day <= 7) {
      stageBadge = hasJob ? 'Siap Masuk H8' : 'Cari Kerja (H3–7)';
      nextLabel =
        s.phase === 'pagi'
          ? hasJob
            ? 'Persiapan Kerja'
            : 'Ke Kantor Desa'
          : s.phase === 'berangkat'
          ? hasJob
            ? 'Siang di Desa'
            : 'Lamar / Interview'
          : s.phase === 'kerja'
          ? 'Pulang ke Rumah'
          : 'Obrolan Sore';
      detailText = hasJob
        ? 'Kamu sudah diterima kerja! Hari pertama masuk kerja resmi dimulai di Hari 8 — jelajahi desa atau selesaikan misi.'
        : 'Hari 3–7 adalah masa kirim CV & interview di Kantor Desa. Masuk kerja resmi dimulai di Hari 8!';
    } else {
      stageBadge = hasJob ? 'Karier Aktif' : 'Cari Kerja';
      nextLabel =
        s.phase === 'pagi'
          ? hasJob
            ? 'Berangkat Kerja'
            : 'Keliling Desa'
          : s.phase === 'berangkat'
          ? hasJob
            ? 'Mulai Shift Kerja'
            : 'Aktivitas Siang'
          : s.phase === 'kerja'
          ? 'Pulang Kerja'
          : 'Obrolan Sore';
      detailText = hasJob
        ? `Jalani kerja kantor atau Shift Kerja 3D langsung di lokasi${nextStory ? `. Cerita utama berikutnya di Hari ${nextStory}.` : '.'}`
        : `Buka menu Karier untuk melamar kerja, atau lanjutkan rutinitas hari ini${nextStory ? `. Cerita berikutnya: Hari ${nextStory}.` : '.'}`;
    }

    return {
      shortLabel: cal.isWeekend ? 'Aktivitas Akhir Pekan' : `${nextLabel} · ${stageBadge}`,
      title: cal.isWeekend ? 'Akhir Pekan Bersama' : `Bab ${s.chapter} (${stageBadge}) · Hari ${s.day}`,
      detail: detailText,
      ctaLabel: `${nextLabel} →`,
      tone: 'story',
      action: { type: 'advance_phase' },
    };
  }

  const endLabel = s.flags.ENDING_TYPE ? `Ending ${s.flags.ENDING_TYPE}` : 'Tamat';
  return {
    shortLabel: `Mode Bebas (${endLabel})`,
    title: `Musim 2 Selesai (${endLabel}) — Mode Bebas!`,
    detail: 'Kalian bebas mendekorasi rumah, masak 7 resep Sunda, atau tingkatkan hubungan warga sambil menyimpan Lampu Semesta.',
    ctaLabel: 'Lihat Ending',
    tone: 'reward',
    action: { type: 'modal', modal: 'season2_end' },
  };
}

export function getMissionDirectAction(
  m: MissionItem,
  s?: SaveState
): { label: string; action: GuideActionType } | null {
  if (m.claimed || m.progress >= m.target) return null;
  if (m.actionLabel) {
    return { label: m.actionLabel, action: { type: 'do_mission', missionId: m.id } };
  }
  if (m.id.startsWith('d_tepat_')) {
    if (s) {
      const cal = getCalendarInfo(s.day);
      if (cal.isWeekend) return { label: 'Akhir Pekan', action: { type: 'modal', modal: 'npcs' } };
      if (!s[s.activeRole].career.jobId) {
        return s.day >= 3
          ? { label: 'Buka Karier', action: { type: 'modal', modal: 'career' } }
          : { label: 'Keliling Desa', action: { type: 'advance_phase' } };
      }
      if (s.phase === 'pagi') return { label: 'Berangkat Kerja', action: { type: 'advance_phase' } };
      if (s.phase === 'berangkat' || s.phase === 'kerja') return { label: 'Mulai Kerja', action: { type: 'advance_phase' } };
    }
    return { label: 'Lanjut Waktu', action: { type: 'advance_phase' } };
  }
  if (m.id.startsWith('w_kerja_')) {
    return { label: 'Buka Karier', action: { type: 'modal', modal: 'career' } };
  }
  if (m.id.startsWith('d_masak_') || m.id.startsWith('w_masak_')) {
    return { label: 'Buka Dapur', action: { type: 'modal', modal: 'cooking' } };
  }
  if (m.id.startsWith('d_chat_') || m.id.startsWith('d_warga_')) {
    return { label: 'Buka WA', action: { type: 'modal', modal: 'phone' } };
  }
  if (m.id.startsWith('w_weekend_')) {
    return { label: 'Akhir Pekan', action: { type: 'modal', modal: 'npcs' } };
  }
  if (m.id.startsWith('m_tagihan_')) {
    return { label: 'Buka Tagihan', action: { type: 'modal', modal: 'budget' } };
  }
  if (m.id.startsWith('m_harmonis_')) {
    return { label: 'Lanjut Waktu', action: { type: 'advance_phase' } };
  }
  return null;
}

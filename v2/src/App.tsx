import { useEffect } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  FastForward,
  Home,
  Moon,
  RefreshCw,
  Smartphone,
  Sparkles,
  Sun,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { formatClock, formatRp, getCalendarInfo, useGameStore } from './store/useGameStore';
import { CHAPTERS_SEASON_1 } from './data/chapters';
import { Scene3D } from './components/Scene3D';
import { TitleCreator } from './components/TitleCreator';
import { StoryModal } from './components/StoryModal';
import { SpotlightTour } from './components/SpotlightTour';
import { SunnyPhone } from './components/SunnyPhone';
import { CareerModal } from './components/CareerModal';
import { CookingModal } from './components/CookingModal';
import { MissionsModal } from './components/MissionsModal';
import { FurnitureModal } from './components/FurnitureModal';
import { BudgetModal } from './components/BudgetModal';
import { NpcModal } from './components/NpcModal';

export default function App() {
  const started = useGameStore((s) => s.started);
  const playMode = useGameStore((s) => s.playMode);
  const activeRole = useGameStore((s) => s.activeRole);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const day = useGameStore((s) => s.day);
  const phase = useGameStore((s) => s.phase);
  const clockMinutes = useGameStore((s) => s.clockMinutes);
  const weather = useGameStore((s) => s.weather);
  const chapter = useGameStore((s) => s.chapter);
  const money = useGameStore((s) => s.money);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const billsDueNow = useGameStore((s) => s.billsDueNow);
  const waUnread = useGameStore((s) => s.waUnread);
  const missions = useGameStore((s) => s.missions);
  const flags = useGameStore((s) => s.flags);
  const completedSceneIds = useGameStore((s) => s.completedSceneIds);
  const activeModal = useGameStore((s) => s.activeModal);
  const toast = useGameStore((s) => s.toast);

  const tickClock = useGameStore((s) => s.tickClock);
  const advancePhase = useGameStore((s) => s.advancePhase);
  const sleepNextDay = useGameStore((s) => s.sleepNextDay);
  const skipToNextStoryDay = useGameStore((s) => s.skipToNextStoryDay);
  const setModal = useGameStore((s) => s.setModal);
  const switchActiveRole = useGameStore((s) => s.switchActiveRole);
  const startSpotlight = useGameStore((s) => s.startSpotlight);
  const brushTeeth = useGameStore((s) => s.brushTeeth);
  const clearToast = useGameStore((s) => s.clearToast);
  const resetSave = useGameStore((s) => s.resetSave);

  // Smooth 12-minute real-time day clock (paused automatically inside modals/scenes)
  useEffect(() => {
    const id = setInterval(() => tickClock(1.5), 1000);
    return () => clearInterval(id);
  }, [tickClock]);

  // Auto-dismiss toast after 4.2s
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 4200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  const activeChar = activeRole === 'suami' ? suami : istri;
  const cal = getCalendarInfo(day);
  const chapterMeta = CHAPTERS_SEASON_1[Math.min(CHAPTERS_SEASON_1.length - 1, Math.max(0, chapter - 1))];
  const claimableCount = missions.filter((m) => !m.claimed && m.progress >= m.target).length;
  const hasJengkolBreath = suami.jengkolBreathUntilDay > day || istri.jengkolBreathUntilDay > day;

  const weatherEmoji = weather === 'hujan' ? '🌧️' : weather === 'mendung' ? '⛅' : '☀️';

  // Context-aware primary phase action button label
  const day1NeedsNextScene = day === 1 && !completedSceneIds.includes('1.5');
  const isSleepTime = phase === 'malam' || (day === 1 && completedSceneIds.includes('1.5'));

  const phaseActionLabel = day1NeedsNextScene
    ? 'Lanjut Cerita Hari 1 →'
    : isSleepTime
    ? `Tidur → Hari ${day + 1}`
    : phase === 'pagi'
    ? cal.isWeekend
      ? 'Mulai Akhir Pekan →'
      : 'Sarapan & Berangkat →'
    : phase === 'berangkat'
    ? 'Masuk Jam Kerja →'
    : phase === 'kerja'
    ? cal.isWeekend
      ? 'Lanjut Sore →'
      : 'Selesai Kerja / Pulang →'
    : phase === 'pulang'
    ? 'Obrolan Pulang Kerja →'
    : 'Masuk Malam (21.00) →';

  return (
    <div className="game-root">
      {/* Live 3D Soft-Clay Isometric World */}
      <Scene3D />

      {!started ? (
        <TitleCreator />
      ) : (
        <div className="hud-layer">
          {/* Top Bar */}
          <div className="hud-top">
            {/* Profile + 4 Emotions */}
            <div className="hud-pill hud-profile" data-tour="emotions">
              <div className="hud-profile-head">
                <span>
                  {activeRole === 'suami' ? '👨' : '👩'} {activeChar.name}
                </span>
                <button
                  className="btn sm ghost"
                  style={{ minHeight: 22, padding: '2px 5px', fontSize: 11 }}
                  onClick={switchActiveRole}
                  title="Ganti peran Suami / Istri"
                >
                  <RefreshCw size={11} /> {playMode === 'berdua_lokal' ? 'Ganti' : activeRole === 'suami' ? 'Istri' : 'Suami'}
                </button>
              </div>
              <div className="emo-mini-grid">
                <div className="emo-mini">
                  <span>Lelah {activeChar.emotions.lelah}</span>
                  <div className="emo-bar">
                    <i style={{ width: `${activeChar.emotions.lelah}%`, background: '#E6A93B' }} />
                  </div>
                </div>
                <div className="emo-mini">
                  <span>Kesal {activeChar.emotions.kesal}</span>
                  <div className="emo-bar">
                    <i style={{ width: `${activeChar.emotions.kesal}%`, background: '#DF5A5A' }} />
                  </div>
                </div>
                <div className="emo-mini">
                  <span>Rindu {activeChar.emotions.rindu}</span>
                  <div className="emo-bar">
                    <i style={{ width: `${activeChar.emotions.rindu}%`, background: '#DF7A84' }} />
                  </div>
                </div>
                <div className="emo-mini">
                  <span>Percaya {activeChar.emotions.percaya}</span>
                  <div className="emo-bar">
                    <i style={{ width: `${activeChar.emotions.percaya}%`, background: '#6C9A5E' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Clock & 28-Day Calendar */}
            <div className="hud-pill hud-clock" data-tour="clock">
              <strong>
                {weatherEmoji} {formatClock(clockMinutes)}
              </strong>
              <small>
                Hari {day} · {cal.dayName} (Bln {cal.month})
              </small>
            </div>

            {/* Wallet & Love Coins */}
            <button
              className="hud-pill hud-wallet"
              data-tour="wallet"
              onClick={() => setModal('budget')}
              style={{ position: 'relative', textAlign: 'right' }}
            >
              {billsDueNow && <span className="badge-dot">!</span>}
              <span className="hud-money">{formatRp(money)}</span>
              <span className="hud-coins">💛 {loveCoins} Koin Cinta</span>
            </button>
          </div>

          {/* Left Mission Box */}
          <div className="hud-mission-box" data-tour="mission">
            <h4>
              <span>📖 Bab {chapter}: {chapterMeta.title}</span>
              <button
                className="btn sm"
                style={{ minHeight: 24, padding: '2px 7px', fontSize: 11 }}
                onClick={startSpotlight}
                title="Ulangi Panduan Interaktif"
              >
                <Compass size={12} />
              </button>
            </h4>
            <p>{chapterMeta.summary}</p>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              <button className="btn sm gold" style={{ flex: 1 }} onClick={() => setModal('missions')}>
                <Sparkles size={12} /> Misi{claimableCount > 0 ? ` (${claimableCount} KLAIM!)` : ''}
              </button>
              {day >= 8 && day < 98 && (
                <button
                  className="btn sm"
                  onClick={skipToNextStoryDay}
                  title="Lompat cepat ke hari adegan cerita berikutnya (otomatis hitung kerja harian)"
                >
                  <FastForward size={12} /> Cerita
                </button>
              )}
            </div>
            {hasJengkolBreath && (
              <button className="btn sm rose full" onClick={brushTeeth}>
                🪥 Sikat Gigi (Bau Semur Jengkol!)
              </button>
            )}
          </div>

          {/* Toast Notification */}
          {toast && (
            <div className={`toast-banner ${toast.tone ?? 'info'}`} role="status">
              {toast.text}
            </div>
          )}

          {/* Phase Fast-Forward Action Bar */}
          <div className="hud-phase-bar">
            <button
              className={`btn ${isSleepTime ? 'sage' : 'primary'}`}
              onClick={() => (isSleepTime ? sleepNextDay() : advancePhase())}
            >
              {isSleepTime ? <Moon size={16} /> : <Sun size={16} />}
              {phaseActionLabel}
            </button>
          </div>

          {/* Right Quick Actions (HP SunnyPhone) */}
          <div className="hud-right-stack">
            <button
              className="fab phone-fab"
              data-tour="phone"
              onClick={() => setModal('phone')}
              aria-label="Buka HP SunnyPhone"
            >
              <Smartphone size={22} />
              {waUnread > 0 && <span className="badge-dot">{waUnread}</span>}
            </button>
          </div>

          {/* Bottom Dock */}
          <nav className="hud-dock" data-tour="dock" aria-label="Menu Utama">
            <button
              className={`dock-btn ${activeModal === 'furniture' ? 'active' : ''}`}
              onClick={() => setModal('furniture')}
            >
              <Home size={19} />
              <span>Rumah</span>
            </button>
            <button
              className={`dock-btn ${activeModal === 'cooking' ? 'active' : ''}`}
              onClick={() => setModal('cooking')}
            >
              <UtensilsCrossed size={19} />
              <span>Masak</span>
            </button>
            <button
              className={`dock-btn ${activeModal === 'career' ? 'active' : ''}`}
              onClick={() => setModal('career')}
            >
              <Briefcase size={19} />
              <span>Karier</span>
            </button>
            <button
              className={`dock-btn ${activeModal === 'npcs' ? 'active' : ''}`}
              onClick={() => setModal('npcs')}
            >
              <Users size={19} />
              <span>Warga</span>
            </button>
            <button
              className={`dock-btn ${activeModal === 'missions' ? 'active' : ''}`}
              onClick={() => setModal('missions')}
            >
              <BookOpen size={19} />
              <span>Jurnal</span>
              {claimableCount > 0 && <span className="badge-dot">{claimableCount}</span>}
            </button>
          </nav>

          {/* Modals */}
          <SunnyPhone />
          <CareerModal />
          <CookingModal />
          <MissionsModal />
          <FurnitureModal />
          <BudgetModal />
          <NpcModal />

          {/* Akhir Musim 1 Celebration Modal */}
          {activeModal === 'season1_end' && (
            <div className="modal-backdrop" onClick={() => setModal(null)}>
              <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Akhir Musim 1">
                <div className="modal-head">
                  <h3>✨ Akhir Musim 1: Pengantin Baru</h3>
                  <button className="btn sm" onClick={() => setModal(null)}>
                    <X size={15} />
                  </button>
                </div>
                <div className="modal-body" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 42 }}>🏡💛🪨</div>
                  <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 4px' }}>
                    Rumah Terasa Milik Berdua
                  </h2>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--muted)', fontWeight: 700 }}>
                    Mamah sudah pulang meninggalkan <b>Cobek Warisan</b>. Dari pintu kontrakan macet di Hari 1 sampai melewati semua drama kecil bersama, kalian resmi menamatkan <b>Musim 1 (Bab 1–6)</b>!
                  </p>

                  <div className="sub-card" style={{ textAlign: 'left' }}>
                    <b style={{ fontFamily: 'var(--font-display)', fontSize: 14 }}>
                      Penanda Cerita Tersimpan untuk Musim 2 (Bab 7–12):
                    </b>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)', display: 'grid', gap: 3 }}>
                      <div>• Pagar Damai Pak Darto &amp; Pak Budi: <b>{flags.DAMAI_PAGAR ? 'YA ✓' : 'TIDAK'}</b></div>
                      <div>• Teman Minum Teh Bu Mimin: <b>{flags.TEMAN_MIMIN ? 'YA ✓' : 'TIDAK'}</b></div>
                      <div>• Liburan Pangandaran: <b>{flags.PANGANDARAN ? 'YA ✓' : 'TIDAK'}</b></div>
                      <div>• PS5: <b>{flags.PS5 ? (flags.PS5_RAHASIA ? 'YA (Rahasia!)' : 'YA ✓') : 'TIDAK'}</b></div>
                      <div>• Membela Pasangan di Depan Mamah: <b>{flags.BELA_PASANGAN ? 'YA ✓' : 'TIDAK'}</b></div>
                      <div>• Saldo Akhir: <b>{formatRp(money)}</b> · Percaya: <b>{suami.emotions.percaya}/{istri.emotions.percaya}</b></div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn primary" style={{ flex: 1 }} onClick={() => setModal(null)}>
                      Lanjut Mode Bebas (Menunggu Musim 2)
                    </button>
                    <button className="btn sm" onClick={resetSave}>
                      Main Ulang
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Story / Card / Drama / After-Work Choice Overlay */}
          <StoryModal />

          {/* Interactive Spotlight Tour Overlay */}
          <SpotlightTour />
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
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
  Wallet,
  X,
} from 'lucide-react';
import { formatRp, getCalendarInfo, useGameStore } from './store/useGameStore';
import {
  getV1Bridge,
  syncEmptyDay1HouseToV1,
  syncV2FurnitureToV1,
  syncV2KitchenToV1,
  syncV2MoneyToV1,
  syncV2YardToV1,
} from './bridge/v1Bridge';
import { CHAPTERS_SEASON_1, buildStoryScene } from './data/chapters';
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
  const [inV1Game, setInV1Game] = useState(false);
  const [barExpanded, setBarExpanded] = useState(true);

  const activeRole = useGameStore((s) => s.activeRole);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const day = useGameStore((s) => s.day);
  const phase = useGameStore((s) => s.phase);
  const chapter = useGameStore((s) => s.chapter);
  const money = useGameStore((s) => s.money);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const billsDueNow = useGameStore((s) => s.billsDueNow);
  const missions = useGameStore((s) => s.missions);
  const flags = useGameStore((s) => s.flags);
  const house = useGameStore((s) => s.house);
  const completedSceneIds = useGameStore((s) => s.completedSceneIds);
  const activeModal = useGameStore((s) => s.activeModal);
  const toast = useGameStore((s) => s.toast);

  const advancePhase = useGameStore((s) => s.advancePhase);
  const sleepNextDay = useGameStore((s) => s.sleepNextDay);
  const skipToNextStoryDay = useGameStore((s) => s.skipToNextStoryDay);
  const setModal = useGameStore((s) => s.setModal);
  const switchActiveRole = useGameStore((s) => s.switchActiveRole);
  const startSpotlight = useGameStore((s) => s.startSpotlight);
  const brushTeeth = useGameStore((s) => s.brushTeeth);
  const clearToast = useGameStore((s) => s.clearToast);
  const resetSave = useGameStore((s) => s.resetSave);

  // Subscribe to v1 bridge so v2 overlay activates ONLY when inside the live v1 3D world!
  useEffect(() => {
    let unsubH: (() => void) | null = null;
    const attach = () => {
      const b = getV1Bridge();
      if (!b) return false;

      const checkScreen = () => {
        const isGame = b.H.getState().screen === 'game';
        setInV1Game(isGame);
        if (isGame) {
          const st = useGameStore.getState();
          const me = b.cj.getState().me;
          const partner = b.lj.getState().partner;

          // Pull real v1 player & partner names cleanly!
          const updates: Partial<typeof st> = { started: true };
          if (me?.nick && st.suami.name === 'Aa' && st.activeRole === 'suami') {
            updates.suami = { ...st.suami, name: me.nick };
          } else if (me?.nick && st.istri.name === 'Neng' && st.activeRole === 'istri') {
            updates.istri = { ...st.istri, name: me.nick };
          }
          if (partner?.nick && st.istri.name === 'Neng' && st.activeRole === 'suami') {
            updates.istri = { ...st.istri, name: partner.nick };
          }

          // Launch Scene 1.1 immediately on first entry into v1 3D house & ensure house starts empty!
          if (!st.completedSceneIds.includes('1.1') && !st.activeScene) {
            const merged = { ...st, ...updates };
            const s11 = buildStoryScene('1.1', merged);
            if (s11) updates.activeScene = s11;
            syncEmptyDay1HouseToV1();
          }
          useGameStore.setState(updates);
          syncV2MoneyToV1(st.money);
        }
      };

      checkScreen();
      unsubH = b.H.subscribe(checkScreen);
      return true;
    };

    if (!attach()) {
      const iv = setInterval(() => {
        if (attach()) clearInterval(iv);
      }, 200);
      return () => {
        clearInterval(iv);
        unsubH?.();
      };
    }
    return () => unsubH?.();
  }, []);

  // Live sync v2 money -> v1 real coin HUD!
  useEffect(() => {
    if (!inV1Game) return;
    syncV2MoneyToV1(money);
  }, [inV1Game, money]);

  // Live sync v2 kitchen stove -> v1 real 3D kitchen!
  useEffect(() => {
    if (!inV1Game || !house.stove) return;
    syncV2KitchenToV1();
  }, [inV1Game, house.stove]);

  // Live sync v2 yard -> v1 real 3D yard!
  useEffect(() => {
    if (!inV1Game || house.yard === 'kosong') return;
    syncV2YardToV1(house.yard);
  }, [inV1Game, house.yard]);

  // Live sync v2 consensus furniture -> v1 real 3D house!
  useEffect(() => {
    if (!inV1Game) return;
    for (const fid of house.furnitureOwned) {
      syncV2FurnitureToV1(fid);
    }
  }, [inV1Game, house.furnitureOwned]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 4200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  // Do NOT interfere with v1 Title Screen or Character Creator!
  if (!inV1Game) return null;

  const activeChar = activeRole === 'suami' ? suami : istri;
  const cal = getCalendarInfo(day);
  const chapterMeta = CHAPTERS_SEASON_1[Math.min(CHAPTERS_SEASON_1.length - 1, Math.max(0, chapter - 1))];
  const claimableCount = missions.filter((m) => !m.claimed && m.progress >= m.target).length;
  const hasJengkolBreath = suami.jengkolBreathUntilDay > day || istri.jengkolBreathUntilDay > day;

  const day1NeedsNextScene = day === 1 && !completedSceneIds.includes('1.5');
  const isSleepTime = phase === 'malam' || (day === 1 && completedSceneIds.includes('1.5'));

  const phaseActionLabel = day1NeedsNextScene
    ? 'Lanjut Cerita Hari 1 →'
    : isSleepTime
    ? `Tidur → Hari ${day + 1}`
    : phase === 'pagi'
    ? cal.isWeekend
      ? 'Akhir Pekan →'
      : 'Berangkat Kerja →'
    : phase === 'berangkat'
    ? 'Masuk Kantor →'
    : phase === 'kerja'
    ? cal.isWeekend
      ? 'Lanjut Sore →'
      : 'Pulang Kerja →'
    : phase === 'pulang'
    ? 'Obrolan Pulang →'
    : 'Masuk Malam →';

  return (
    <div className="v2-layer">
      {/* Toast Notification */}
      {toast && (
        <div className={`v2-toast ${toast.tone ?? 'info'}`} role="status">
          {toast.text}
        </div>
      )}

      {/* Compact v2 Musim 1 Dock Bar (floats neatly above v1 bottom dock, collapsible!) */}
      <div className="v2-bar">
        <div className="v2-bar-top">
          <button
            className="v2-chip"
            onClick={switchActiveRole}
            title="Ganti peran Suami / Istri"
          >
            {activeRole === 'suami' ? '👨' : '👩'} <b>{activeChar.name}</b>
            <RefreshCw size={11} />
          </button>

          <span className="v2-chip-day">
            Bab {chapter} · Hari {day} ({cal.dayName}) · 💛 {loveCoins}
          </span>

          <div style={{ display: 'flex', gap: 4 }}>
            <button
              className="v2-icon-btn"
              onClick={startSpotlight}
              title="Panduan Interaktif (Spotlight Tour)"
              aria-label="Panduan Interaktif"
            >
              <Compass size={14} />
            </button>
            <button
              className="v2-icon-btn"
              onClick={() => setBarExpanded((e) => !e)}
              title={barExpanded ? 'Ciutkan Panel v2' : 'Buka Panel v2'}
              aria-label="Toggle Panel v2"
            >
              {barExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
          </div>
        </div>

        {barExpanded && (
          <>
            {/* 4 Emotions Live Strip */}
            <div className="v2-emo-row">
              <span>Lelah <b>{activeChar.emotions.lelah}</b></span>
              <span style={{ color: activeChar.emotions.kesal >= 40 ? '#C63636' : undefined }}>
                Kesal <b>{activeChar.emotions.kesal}</b>
              </span>
              <span>Rindu <b>{activeChar.emotions.rindu}</b></span>
              <span style={{ color: '#3F7A38' }}>Percaya <b>{activeChar.emotions.percaya}</b></span>
            </div>

            {/* Primary Story / Phase CTA Row */}
            <div className="v2-cta-row">
              <button
                className={`btn sm ${isSleepTime ? 'sage' : 'primary'}`}
                style={{ flex: 1 }}
                onClick={() => (isSleepTime ? sleepNextDay() : advancePhase())}
              >
                {isSleepTime ? <Moon size={14} /> : <Sun size={14} />}
                {phaseActionLabel}
              </button>
              {day >= 8 && day < 98 && (
                <button
                  className="btn sm"
                  onClick={skipToNextStoryDay}
                  title="Lompat cepat ke hari adegan cerita berikutnya"
                >
                  <FastForward size={13} /> Cerita
                </button>
              )}
              {hasJengkolBreath && (
                <button className="btn sm rose" onClick={brushTeeth}>
                  🪥 Sikat Gigi!
                </button>
              )}
            </div>

            {/* Quick v2 Feature Buttons */}
            <div className="v2-quick-row">
              <button className="v2-qbtn" onClick={() => setModal('missions')}>
                <BookOpen size={13} /> Misi{claimableCount > 0 ? ` (${claimableCount})` : ''}
              </button>
              <button className="v2-qbtn" onClick={() => setModal('cooking')}>
                <UtensilsCrossed size={13} /> Masak 7
              </button>
              <button className="v2-qbtn" onClick={() => setModal('career')}>
                <Briefcase size={13} /> Karier
              </button>
              <button className="v2-qbtn v2-furn-btn" onClick={() => setModal('furniture')}>
                <Home size={13} /> Furnitur
              </button>
              <button className="v2-qbtn" onClick={() => setModal('budget')}>
                <Wallet size={13} /> Kas{billsDueNow ? ' !' : ''}
              </button>
              <button className="v2-qbtn" onClick={() => setModal('phone')}>
                <Smartphone size={13} /> WA v2
              </button>
              <button className="v2-qbtn" onClick={() => setModal('npcs')}>
                <Users size={13} /> 9 NPC
              </button>
            </div>
          </>
        )}
      </div>

      {/* All v2 Modals (Synced to v1 3D World & Coins!) */}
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
              <h3>
                <Sparkles size={18} /> Akhir Musim 1: Pengantin Baru
              </h3>
              <button className="btn sm" onClick={() => setModal(null)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 40 }}>🏡💛🪨</div>
              <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 4px' }}>
                Rumah Terasa Milik Berdua
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--muted)', fontWeight: 700 }}>
                Mamah sudah pulang meninggalkan <b>Cobek Warisan</b>. Kalian resmi menamatkan <b>Musim 1 ({chapterMeta.title})</b>! Semua pilihan tersimpan untuk Musim 2 (Bab 7–12).
              </p>
              <div className="sub-card" style={{ textAlign: 'left', fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
                <div>• Pagar Damai: <b>{flags.DAMAI_PAGAR ? 'YA ✓' : 'TIDAK'}</b> · Teman Bu Mimin: <b>{flags.TEMAN_MIMIN ? 'YA ✓' : 'TIDAK'}</b></div>
                <div>• Pangandaran: <b>{flags.PANGANDARAN ? 'YA ✓' : 'TIDAK'}</b> · PS5: <b>{flags.PS5 ? 'YA ✓' : 'TIDAK'}</b></div>
                <div>• Bela Pasangan: <b>{flags.BELA_PASANGAN ? 'YA ✓' : 'TIDAK'}</b> · Saldo: <b>{formatRp(money)}</b></div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn primary" style={{ flex: 1 }} onClick={() => setModal(null)}>
                  Lanjut Main Bebas di Desa Sunnyvale
                </button>
                <button className="btn sm" onClick={resetSave}>
                  Reset v2
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story / 20 Event Cards / Emotion Drama / After-Work Chats */}
      <StoryModal />

      {/* Interactive Spotlight Tour over v1's REAL HUD */}
      <SpotlightTour />
    </div>
  );
}

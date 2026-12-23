import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  FastForward,
  Home,
  Moon,
  Smartphone,
  Sparkles,
  Sun,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import { formatRp, getCalendarInfo, useGameStore } from './store/useGameStore';
import {
  getV1Bridge,
  openV1Panel,
  syncEmptyDay1HouseToV1,
  syncV2FurnitureToV1,
  syncV2KitchenToV1,
  syncV2MoneyToV1,
  syncV2YardToV1,
} from './bridge/v1Bridge';
import { CHAPTERS_ALL, buildStoryScene } from './data/chapters';
import { StoryModal } from './components/StoryModal';
import { SpotlightTour } from './components/SpotlightTour';
import { SunnyPhone } from './components/SunnyPhone';
import { CareerModal } from './components/CareerModal';
import { CookingModal } from './components/CookingModal';
import { MissionsModal } from './components/MissionsModal';
import { FurnitureModal } from './components/FurnitureModal';
import { BudgetModal } from './components/BudgetModal';
import { NpcModal } from './components/NpcModal';
import { Season2Modals } from './components/Season2Modals';
import { FloatingJoystick } from './components/FloatingJoystick';
import { getNextStepGuide, type GuideActionType } from './data/guidance';

export default function App() {
  const [inV1Game, setInV1Game] = useState(false);
  const [v1UiBlocking, setV1UiBlocking] = useState(false);
  const [barExpanded, setBarExpanded] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 561 : false
  );
  const [v1PlayerNick, setV1PlayerNick] = useState('');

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
  const activeScene = useGameStore((s) => s.activeScene);
  const toast = useGameStore((s) => s.toast);

  const advancePhase = useGameStore((s) => s.advancePhase);
  const sleepNextDay = useGameStore((s) => s.sleepNextDay);
  const skipToNextStoryDay = useGameStore((s) => s.skipToNextStoryDay);
  const startSeason2 = useGameStore((s) => s.startSeason2);
  const setModal = useGameStore((s) => s.setModal);
  const brushTeeth = useGameStore((s) => s.brushTeeth);
  const clearToast = useGameStore((s) => s.clearToast);
  const resetSave = useGameStore((s) => s.resetSave);

  // Subscribe to v1 bridge so v2 overlay activates ONLY when inside the live v1 3D world!
  useEffect(() => {
    let unsubH: (() => void) | null = null;
    let unsubCj: (() => void) | null = null;
    const attach = () => {
      const b = getV1Bridge();
      if (!b) return false;

      const syncPlayerFromV1 = () => {
        const me = b.cj.getState().me as {
          nick?: string;
          name?: string;
          look?: { role?: 'suami' | 'istri'; hijab?: boolean; outfit?: string };
        } | null;
        const partner = b.lj.getState().partner;
        const worldCode = b.V.getState().code;
        if (!me) return;

        const realNick = (me.nick || me.name || '').trim();
        if (realNick) setV1PlayerNick(realNick);

        // Lock single character role from v1 character creator (role field -> localStorage -> appearance fallback)
        let savedRole: 'suami' | 'istri' | null = null;
        try {
          const raw = localStorage.getItem('olu_v2_locked_role');
          if (raw === 'suami' || raw === 'istri') savedRole = raw;
        } catch {
          // ignore
        }
        const detectedRole: 'suami' | 'istri' =
          me.look?.role === 'suami' || me.look?.role === 'istri'
            ? me.look.role
            : savedRole ??
              (me.look?.hijab || me.look?.outfit === 'gaun' || me.look?.outfit === 'tunik' ? 'istri' : 'suami');
        try {
          localStorage.setItem('olu_v2_locked_role', detectedRole);
        } catch {
          // ignore
        }

        const st = useGameStore.getState();

        // Brand-new v1 world code -> wipe ALL history, empty house, Rp1.000.000 Uang Bersama, Rp0 Suami/Istri!
        if (worldCode && st.worldCode !== worldCode) {
          useGameStore.getState().initFreshWorld(worldCode, detectedRole, realNick, partner?.nick);
          syncEmptyDay1HouseToV1(worldCode);
          return;
        }

        const updates: Partial<typeof st> = {
          started: true,
          playMode: 'solo',
          activeRole: detectedRole,
          worldCode: worldCode || st.worldCode,
        };

        if (detectedRole === 'istri') {
          updates.istri = { ...st.istri, name: realNick || st.istri.name };
          if (partner?.nick) updates.suami = { ...st.suami, name: partner.nick };
        } else {
          updates.suami = { ...st.suami, name: realNick || st.suami.name };
          if (partner?.nick) updates.istri = { ...st.istri, name: partner.nick };
        }

        // Launch Scene 1.1 immediately on first entry into v1 3D house & ensure house starts empty!
        if (!st.completedSceneIds.includes('1.1') && !st.activeScene) {
          const merged = { ...st, ...updates };
          const s11 = buildStoryScene('1.1', merged);
          if (s11) updates.activeScene = s11;
          syncEmptyDay1HouseToV1(worldCode);
        }
        useGameStore.setState(updates);
        useGameStore.getState().syncRoleMissions(detectedRole);
      };

      const checkScreen = () => {
        const h = b.H.getState() as {
          screen: string;
          panel: string | null;
          menu?: unknown;
          dialog?: unknown;
          build?: { on?: boolean };
          shift?: unknown;
          cook?: unknown;
          chapter?: unknown;
          fishing?: unknown;
          travel?: boolean;
          view?: string;
        };
        const isGame = h.screen === 'game';
        const blocking = !!(
          h.panel ||
          h.build?.on ||
          h.dialog ||
          h.shift ||
          h.cook ||
          h.chapter ||
          h.fishing ||
          h.travel ||
          h.menu ||
          h.view === 'photo'
        );
        setInV1Game(isGame);
        setV1UiBlocking(blocking);
        if (isGame) {
          syncPlayerFromV1();
          const st = useGameStore.getState();
          const pBal = st.activeRole === 'suami' ? st.suami.personalMoney ?? 0 : st.istri.personalMoney ?? 0;
          syncV2MoneyToV1(st.money, pBal);
        }
      };

      checkScreen();
      unsubH = b.H.subscribe(checkScreen);
      unsubCj = b.cj.subscribe(() => {
        if (b.H.getState().screen === 'game') syncPlayerFromV1();
      });
      return true;
    };

    if (!attach()) {
      const iv = setInterval(() => {
        if (attach()) clearInterval(iv);
      }, 200);
      return () => {
        clearInterval(iv);
        unsubH?.();
        unsubCj?.();
      };
    }
    return () => {
      unsubH?.();
      unsubCj?.();
    };
  }, []);

  // Live sync v2 Uang Bersama & Dompet Pribadi -> v1 real coin HUD!
  const activePersonalMoney = activeRole === 'suami' ? suami.personalMoney ?? 0 : istri.personalMoney ?? 0;
  useEffect(() => {
    if (!inV1Game) return;
    syncV2MoneyToV1(money, activePersonalMoney);
  }, [inV1Game, money, activePersonalMoney]);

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
  const displayName = v1PlayerNick || activeChar.name;
  const cal = getCalendarInfo(day);
  const chapterMeta = CHAPTERS_ALL[Math.min(CHAPTERS_ALL.length - 1, Math.max(0, chapter - 1))];
  const claimableCount = missions.filter((m) => !m.claimed && m.progress >= m.target).length;
  const hasJengkolBreath = suami.jengkolBreathUntilDay > day || istri.jengkolBreathUntilDay > day;

  const day1NeedsNextScene = day === 1 && !completedSceneIds.includes('1.5');
  const isSleepTime = phase === 'malam' || (day === 1 && completedSceneIds.includes('1.5'));

  const phaseActionLabel = day1NeedsNextScene
    ? 'Lanjut Cerita Hari 1'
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

  const fullState = useGameStore.getState();
  const doRoleMissionAction = fullState.doRoleMissionAction;
  const guide = getNextStepGuide(fullState);
  const runGuideAction = (action: GuideActionType) => {
    if (action.type === 'modal') setModal(action.modal);
    else if (action.type === 'do_mission') doRoleMissionAction(action.missionId);
    else if (action.type === 'advance_phase') advancePhase();
    else if (action.type === 'sleep') sleepNextDay();
    else if (action.type === 'skip_story') skipToNextStoryDay();
  };

  // Show the compact reminder strip whenever there's a specific mission/claim/bill/career step
  const showNextStrip = guide.action.type === 'modal' || guide.action.type === 'do_mission';

  return (
    <div className="v2-layer">
      {/* Toast Notification */}
      {toast && (
        <div className={`v2-toast ${toast.tone ?? 'info'}`} role="status">
          {toast.text}
        </div>
      )}

      {/* Compact Top-Left Profile + 4 Emotions + v2 Panel — AUTO-HIDDEN when HP, Mode Tata, or any v1 panel/dialog is open! */}
      {!v1UiBlocking && !activeModal && !activeScene && (
        <div className="v2-bar">
          <div className="v2-bar-top">
            <button
              className="v2-chip"
              onClick={() => openV1Panel('profile')}
              title="Buka Profil, Ganti Baju & Pengaturan"
            >
              <span>{activeRole === 'istri' ? '👩' : '👨'}</span>
              <b style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{displayName}</b>
            </button>

            <button
              className="v2-chip-day"
              onClick={() => openV1Panel('time')}
              title="Atur / Lewati Waktu"
            >
              B{chapter}·H{day}·💛{loveCoins}
            </button>

            <button
              className="v2-icon-btn"
              onClick={() => setBarExpanded((e) => !e)}
              title={barExpanded ? 'Ciutkan Menu' : 'Buka Menu'}
              aria-label="Toggle Menu v2"
            >
              {barExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>

          {/* Ultra-compact single-line 4 Emotions strip */}
          <div className="v2-emo-row" title="Lelah / Kesal / Rindu / Percaya">
            <span>L:<b>{activeChar.emotions.lelah}</b></span>
            <span style={{ color: activeChar.emotions.kesal >= 40 ? '#C63636' : undefined }}>
              K:<b>{activeChar.emotions.kesal}</b>
            </span>
            <span>R:<b>{activeChar.emotions.rindu}</b></span>
            <span style={{ color: '#3F7A38' }}>P:<b>{activeChar.emotions.percaya}</b></span>
          </div>

          {/* 1-Line Clickable Next-Step Reminder (never leaves player lost!) */}
          {showNextStrip && (
            <button
              className={`v2-next-strip ${guide.tone === 'urgent' ? 'urgent' : guide.tone === 'story' ? 'story' : ''}`}
              onClick={() => runGuideAction(guide.action)}
              title={guide.detail}
            >
              <span>🎯 {guide.shortLabel}</span>
            </button>
          )}

          {/* Primary Story / Phase CTA Row */}
          <div className="v2-cta-row">
            <button
              className={`btn sm ${isSleepTime ? 'sage' : 'primary'}`}
              style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}
              onClick={() => (isSleepTime ? sleepNextDay() : advancePhase())}
            >
              {isSleepTime ? <Moon size={12} /> : <Sun size={12} />}
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{phaseActionLabel}</span>
            </button>
            {day >= 8 && day < 280 && (
              <button
                className="btn sm"
                onClick={skipToNextStoryDay}
                title="Lompat cepat ke hari adegan cerita berikutnya"
              >
                <FastForward size={11} />
              </button>
            )}
            {hasJengkolBreath && (
              <button className="btn sm rose" onClick={brushTeeth} title="Sikat Gigi!">
                🪥
              </button>
            )}
          </div>

          {barExpanded && (
            <div className="v2-quick-row">
              <button className="v2-qbtn" onClick={() => setModal('missions')}>
                <BookOpen size={12} /> Misi{claimableCount > 0 ? `(${claimableCount})` : ''}
              </button>
              <button className="v2-qbtn" onClick={() => setModal('cooking')}>
                <UtensilsCrossed size={12} /> Masak
              </button>
              <button className="v2-qbtn" onClick={() => setModal('career')}>
                <Briefcase size={12} /> Karier
              </button>
              <button className="v2-qbtn v2-furn-btn" onClick={() => setModal('furniture')}>
                <Home size={12} /> Furnitur
              </button>
              <button className="v2-qbtn" onClick={() => setModal('budget')}>
                <Wallet size={12} /> Kas{billsDueNow ? '!' : ''}
              </button>
              <button className="v2-qbtn" onClick={() => setModal('phone')}>
                <Smartphone size={12} /> WA
              </button>
            </div>
          )}
        </div>
      )}

      {/* Floating Virtual Analog Joystick — hidden until user touches/drags the 3D canvas */}
      <FloatingJoystick enabled={inV1Game && !v1UiBlocking && !activeModal && !activeScene} />

      {/* All v2 Modals (Synced to v1 3D World & Coins!) */}
      <SunnyPhone />
      <CareerModal />
      <CookingModal />
      <MissionsModal />
      <FurnitureModal />
      <BudgetModal />
      <NpcModal />
      <Season2Modals />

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
              <div style={{ display: 'grid', gap: 8 }}>
                <button className="btn sage" style={{ width: '100%' }} onClick={startSeason2}>
                  <Sparkles size={15} /> Mulai Musim 2: Bertiga (Bab 7 · Hari 105)
                </button>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn primary" style={{ flex: 1 }} onClick={() => setModal(null)}>
                    Main Bebas Dulu
                  </button>
                  <button className="btn sm" onClick={resetSave}>
                    Reset v2
                  </button>
                </div>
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

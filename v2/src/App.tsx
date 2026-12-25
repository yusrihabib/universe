import { Component, useEffect, useState, type ReactNode } from 'react';
import { Sparkles, User, X } from 'lucide-react';
import { formatRp, useGameStore } from './store/useGameStore';
import {
  getV1Bridge,
  getV1PanelBypass,
  setV1PanelBypass,
  syncV2FurnitureToV1,
  syncV2KitchenToV1,
  syncV2YardToV1,
} from './bridge/v1Bridge';
import { CHAPTERS_ALL } from './data/chapters';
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
import { EmotionsModal, moodDotColor } from './components/EmotionsModal';
import { FloatingJoystick } from './components/FloatingJoystick';
import { hasSeenIntro, IntroCinematic } from './components/IntroCinematic';
import { getNextStepGuide, type GuideActionType } from './data/guidance';

class ModalErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    useGameStore.getState().setModal(null);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const PHASE_LABEL: Record<string, string> = {
  pagi: 'Pagi',
  berangkat: 'Berangkat',
  kerja: 'Siang',
  pulang: 'Pulang',
  sore: 'Sore',
  malam: 'Malam',
};

export default function App() {
  const [inV1Game, setInV1Game] = useState(false);
  const [v1UiBlocking, setV1UiBlocking] = useState(false);
  const [v1PlayerNick, setV1PlayerNick] = useState('');
  const [showIntro, setShowIntro] = useState(false);

  const activeRole = useGameStore((s) => s.activeRole);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const day = useGameStore((s) => s.day);
  const phase = useGameStore((s) => s.phase);
  const chapter = useGameStore((s) => s.chapter);
  const money = useGameStore((s) => s.money);
  const flags = useGameStore((s) => s.flags);
  const house = useGameStore((s) => s.house);
  const activeModal = useGameStore((s) => s.activeModal);
  const activeScene = useGameStore((s) => s.activeScene);
  const toast = useGameStore((s) => s.toast);
  const waUnread = useGameStore((s) => s.waUnread);
  const worldCode = useGameStore((s) => s.worldCode);

  const advancePhase = useGameStore((s) => s.advancePhase);
  const sleepNextDay = useGameStore((s) => s.sleepNextDay);
  const skipToNextStoryDay = useGameStore((s) => s.skipToNextStoryDay);
  const startSeason2 = useGameStore((s) => s.startSeason2);
  const claimMission = useGameStore((s) => s.claimMission);
  const doRoleMissionAction = useGameStore((s) => s.doRoleMissionAction);
  const setModal = useGameStore((s) => s.setModal);
  const clearToast = useGameStore((s) => s.clearToast);
  const markWaRead = useGameStore((s) => s.markWaRead);
  const resetSave = useGameStore((s) => s.resetSave);

  // Subscribe to v1 bridge so v2 overlay activates ONLY when inside the live v1 3D world!
  useEffect(() => {
    let unsubH: (() => void) | null = null;
    let unsubCj: (() => void) | null = null;
    let unsubV: (() => void) | null = null;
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
        if (!me || !worldCode) return;

        const realNick = (me.name || me.nick || '').trim();
        if (realNick) setV1PlayerNick(realNick);

        // Lock single character role from v1 character creator (role field -> device pref -> appearance fallback)
        let savedRole: 'suami' | 'istri' | null = null;
        try {
          const prefsRaw = localStorage.getItem('olu_v2_prefs');
          const prefs = prefsRaw ? (JSON.parse(prefsRaw) as { lockedRole?: string }) : {};
          if (prefs.lockedRole === 'suami' || prefs.lockedRole === 'istri') savedRole = prefs.lockedRole;
          else {
            const raw = localStorage.getItem('olu_v2_locked_role');
            if (raw === 'suami' || raw === 'istri') savedRole = raw;
          }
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

        // SAFE HYDRATION: NEVER wipes house, garden, memories, tx, or overwrites money!
        useGameStore.getState().hydrateFromSharedWorld(detectedRole, realNick, partner?.nick);
        useGameStore.getState().syncRoleMissions(detectedRole);
      };

      let activeShiftId: string | null = null;
      let activeShiftStartXp = 0;
      let activeDialogNpc: string | null = null;
      let activeCookId: string | null = null;
      let activeCookToastIds = new Set<number>();
      let activePanelName: string | null = null;

      const checkScreen = () => {
        const h = b.H.getState() as {
          screen: string;
          panel: string | null;
          menu?: unknown;
          dialog?: string | null;
          build?: { on?: boolean };
          shift?: string | null;
          cook?: string | null;
          toasts?: Array<{ id?: number; icon?: string }>;
          chapter?: unknown;
          fishing?: unknown;
          travel?: boolean;
          view?: string;
        };
        const isGame = h.screen === 'game';

        // 1) Unified UI: route main HP & Jurnal icons directly into v2 SunnyPhone / Jurnal
        if (isGame) {
          const bypass = getV1PanelBypass();
          if (h.panel === 'phone' && bypass !== 'phone') {
            b.H.setState({ panel: null });
            useGameStore.getState().setModal('phone');
            return;
          }
          if (h.panel === 'missions' && bypass !== 'missions') {
            b.H.setState({ panel: null });
            useGameStore.getState().setModal('missions');
            return;
          }
          if (!h.panel && bypass) {
            setV1PanelBypass(null);
          }

          // 2) Real 3D mission completions (shift, NPC dialog, 3D cooking, fridge check)
          const jobsMap = (b.cj.getState().me as { jobs?: Record<string, number> } | null)?.jobs ?? {};
          const curShift = typeof h.shift === 'string' && h.shift ? h.shift : null;
          if (curShift && curShift !== activeShiftId) {
            activeShiftId = curShift;
            activeShiftStartXp = jobsMap[curShift] ?? 0;
          } else if (!curShift && activeShiftId) {
            const afterXp = jobsMap[activeShiftId] ?? 0;
            if (afterXp > activeShiftStartXp) {
              useGameStore.getState().completeV1WorkShift();
            }
            activeShiftId = null;
            activeShiftStartXp = 0;
          }

          const curDialog = typeof h.dialog === 'string' && h.dialog ? h.dialog : null;
          if (curDialog) {
            activeDialogNpc = curDialog;
          } else if (!curDialog && activeDialogNpc) {
            const finishedNpc = activeDialogNpc;
            activeDialogNpc = null;
            useGameStore.getState().completeV1NpcDialog(finishedNpc);
          }

          const curCook = typeof h.cook === 'string' && h.cook ? h.cook : null;
          const curToasts = Array.isArray(h.toasts) ? h.toasts : [];
          if (curCook && curCook !== activeCookId) {
            activeCookId = curCook;
            activeCookToastIds = new Set(
              curToasts.map((t) => (typeof t.id === 'number' ? t.id : -1))
            );
          } else if (!curCook && activeCookId) {
            const cooked = curToasts.some(
              (t) =>
                (t.icon === 'cook' || t.icon === 'basket') &&
                !activeCookToastIds.has(typeof t.id === 'number' ? t.id : -1)
            );
            activeCookId = null;
            activeCookToastIds = new Set();
            if (cooked) {
              useGameStore.getState().completeV1Cooking();
            }
          }

          if (activePanelName === 'fridge' && h.panel !== 'fridge') {
            useGameStore.getState().completeV1FridgeCheck();
          }
          activePanelName = h.panel ?? null;
        }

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
        }
      };

      checkScreen();
      unsubH = b.H.subscribe(checkScreen);
      unsubCj = b.cj.subscribe(() => {
        if (b.H.getState().screen === 'game') syncPlayerFromV1();
      });
      unsubV = b.V.subscribe(() => {
        if (b.H.getState().screen !== 'game') return;
        // Merge partner WA messages first so incoming ones raise the red-dot notification
        try {
          const vs = b.V.getState() as { v2?: { waMessages?: unknown[] } };
          const incoming = vs.v2?.waMessages;
          if (Array.isArray(incoming) && incoming.length) {
            useGameStore.getState().mergeSharedWaMessages(incoming as never[]);
          }
        } catch {
          // ignore
        }
        syncPlayerFromV1();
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
        unsubV?.();
      };
    }
    return () => {
      unsubH?.();
      unsubCj?.();
      unsubV?.();
    };
  }, []);

  // Live sync kitchen stove -> 3D kitchen
  useEffect(() => {
    if (!inV1Game || !house.stove) return;
    syncV2KitchenToV1();
  }, [inV1Game, house.stove]);

  // Live sync yard -> 3D yard
  useEffect(() => {
    if (!inV1Game || house.yard === 'kosong') return;
    syncV2YardToV1(house.yard);
  }, [inV1Game, house.yard]);

  // Live sync consensus furniture -> 3D house
  useEffect(() => {
    if (!inV1Game) return;
    for (const fid of house.furnitureOwned) {
      syncV2FurnitureToV1(fid);
    }
  }, [inV1Game, house.furnitureOwned]);

  // Auto-dismiss toast quickly so it never lingers over HUD
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  // Manual replay listener (from Jurnal -> Cerita -> Putar Video Intro)
  useEffect(() => {
    if (!inV1Game) return;
    const onReplay = () => setShowIntro(true);
    window.addEventListener('olu:replay-intro', onReplay);
    return () => window.removeEventListener('olu:replay-intro', onReplay);
  }, [inV1Game]);

  // New 15s intro video: plays once per world AFTER invite code / blocking v1 dialogs close
  useEffect(() => {
    if (!inV1Game || v1UiBlocking || !worldCode) return;
    if (!hasSeenIntro(worldCode)) {
      setShowIntro(true);
    }
  }, [inV1Game, v1UiBlocking, worldCode]);

  // Keep bright red circular notification dot synced on HP icon & SunnyPhone WA tile
  useEffect(() => {
    if (!inV1Game) return;
    const root = document.getElementById('root');
    if (!root) return;

    const labelText = waUnread > 9 ? '9+' : String(waUnread);
    const syncRedBadges = () => {
      // 1) Floating HP SunnyPhone button
      const hpBtn = root.querySelector('button[aria-label="HP SunnyPhone"]');
      if (hpBtn) {
        const existingV1 = hpBtn.querySelector(':scope > .badge');
        let ours = hpBtn.querySelector(':scope > .v2-hp-red-badge') as HTMLElement | null;
        if (waUnread > 0 && !existingV1) {
          if (!ours) {
            ours = document.createElement('i');
            ours.className = 'v2-hp-red-badge';
            ours.setAttribute('aria-label', `${waUnread} pesan WA baru`);
            hpBtn.appendChild(ours);
          }
          if (ours.textContent !== labelText) ours.textContent = labelText;
        } else if (ours) {
          ours.remove();
        }
      }

      // 2) WA Sunny app icon inside v1 SunnyPhone home screen
      const apps = root.querySelectorAll('.phone-frame .phone-app');
      apps.forEach((appBtn) => {
        const title = appBtn.querySelector('b')?.textContent?.trim() ?? '';
        if (title !== 'WA Sunny') return;
        const existingV1 = appBtn.querySelector(':scope > .badge');
        let ours = appBtn.querySelector(':scope > .v2-wa-red-badge') as HTMLElement | null;
        if (waUnread > 0 && !existingV1) {
          if (!ours) {
            ours = document.createElement('i');
            ours.className = 'v2-wa-red-badge';
            ours.setAttribute('aria-label', `${waUnread} pesan WA baru`);
            appBtn.appendChild(ours);
          }
          if (ours.textContent !== labelText) ours.textContent = labelText;
        } else if (ours) {
          ours.remove();
        }
        if (!(appBtn as HTMLElement).dataset.v2WaHooked) {
          (appBtn as HTMLElement).dataset.v2WaHooked = '1';
          appBtn.addEventListener('click', () => markWaRead());
        }
      });
    };

    syncRedBadges();
    const mo = new MutationObserver(syncRedBadges);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      root.querySelectorAll('.v2-hp-red-badge, .v2-wa-red-badge').forEach((el) => el.remove());
    };
  }, [inV1Game, waUnread, markWaRead]);

  // Do NOT interfere with Title Screen or Character Creator
  if (!inV1Game) return null;

  const activeChar = activeRole === 'suami' ? suami : istri;
  const displayName = v1PlayerNick || activeChar.name;
  const chapterMeta = CHAPTERS_ALL[Math.min(CHAPTERS_ALL.length - 1, Math.max(0, chapter - 1))];
  const phaseText = PHASE_LABEL[phase] ?? 'Pagi';
  const moodColor = moodDotColor(activeChar.emotions.kesal);

  const fullState = useGameStore.getState();
  const guide = getNextStepGuide(fullState);
  const runGuideAction = (action: GuideActionType) => {
    if (guide.claimMissionId) {
      claimMission(guide.claimMissionId, false);
      return;
    }
    if (action.type === 'modal') setModal(action.modal);
    else if (action.type === 'do_mission') doRoleMissionAction(action.missionId);
    else if (action.type === 'advance_phase') advancePhase();
    else if (action.type === 'sleep') sleepNextDay();
    else if (action.type === 'skip_story') skipToNextStoryDay();
  };

  const compactCta =
    guide.claimMissionId
      ? 'Klaim'
      : guide.action.type === 'sleep'
      ? 'Tidur'
      : guide.action.type === 'advance_phase'
      ? 'Lanjut'
      : guide.action.type === 'do_mission'
      ? 'Mulai'
      : 'Buka';

  const hudVisible = !v1UiBlocking && !activeModal && !activeScene && !showIntro;

  return (
    <div className="v2-layer">
      {/* Toast Notification (tap to dismiss) */}
      {toast && (
        <div
          className={`v2-toast ${toast.tone ?? 'info'} ${activeScene ? 'in-scene' : ''}`}
          role="status"
          onClick={clearToast}
          title="Ketuk untuk tutup"
        >
          {toast.text}
        </div>
      )}

      {/* Clean Minimal Playing HUD: 1 top-left pill + 1 goal card (3D view >= 75%!) */}
      {hudVisible && (
        <div className="v2-hud" aria-label="Ringkasan permainan">
          <button
            type="button"
            className="v2-pill"
            onClick={() => setModal('emotions')}
            aria-label={`${displayName}, Hari ${day} ${phaseText}. Ketuk untuk melihat suasana hati dan menu.`}
          >
            <span className="v2-pill-ava" aria-hidden="true">
              <User size={16} />
            </span>
            <span className="v2-pill-text">
              Hari {day} · {phaseText}
            </span>
            <i
              className="v2-mood-dot"
              style={{ background: moodColor }}
              aria-hidden="true"
            />
          </button>

          <div className={`v2-goal-card ${guide.tone === 'urgent' ? 'urgent' : ''}`}>
            <span className="v2-goal-text">{guide.shortLabel}</span>
            <button
              type="button"
              className="v2-goal-cta"
              onClick={() => runGuideAction(guide.action)}
            >
              {compactCta}
            </button>
          </div>
        </div>
      )}

      {/* Floating Virtual Analog Joystick — hidden until user touches/drags the 3D canvas */}
      <FloatingJoystick enabled={hudVisible} />

      {/* Conditionally Mounted Modals (0 idle render cost while playing 3D, protected by ErrorBoundary) */}
      <ModalErrorBoundary>
        {activeModal === 'emotions' && <EmotionsModal />}
        {activeModal === 'phone' && <SunnyPhone />}
        {activeModal === 'career' && <CareerModal />}
        {activeModal === 'cooking' && <CookingModal />}
        {activeModal === 'missions' && <MissionsModal />}
        {activeModal === 'furniture' && <FurnitureModal />}
        {activeModal === 'budget' && <BudgetModal />}
        {activeModal === 'npcs' && <NpcModal />}
        {(activeModal === 'baby_name' || activeModal === 'birth_bag' || activeModal === 'season2_end') && (
          <Season2Modals />
        )}
      </ModalErrorBoundary>

      {/* Akhir Musim 1 Celebration Modal */}
      {activeModal === 'season1_end' && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Akhir Musim 1">
            <div className="modal-head">
              <h3>
                <Sparkles size={18} /> Akhir Musim 1: Pengantin Baru
              </h3>
              <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
                <X size={18} />
              </button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <h2 style={{ fontFamily: 'var(--v2-display)', margin: '4px 0', fontSize: 20 }}>
                {flags.MUSIM1_ENDING === 'A'
                  ? 'Akhir A · Hangat & Kompak'
                  : flags.MUSIM1_ENDING === 'C'
                  ? 'Akhir C · Mulai Lagi Lebih Terbuka'
                  : 'Akhir B · Sederhana tapi Aman'}
              </h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--muted)', fontWeight: 700 }}>
                {flags.MUSIM1_ENDING === 'A'
                  ? 'Kepercayaan kalian kuat dan penuh keterbukaan. '
                  : flags.MUSIM1_ENDING === 'C'
                  ? 'Kalian sepakat duduk bareng, saling memaafkan, dan memulai lebih jujur. '
                  : 'Pelan-pelan tapi pasti, rumah kecil ini terasa hangat dan aman. '}
                Mamah sudah pulang meninggalkan <b>Cobek Warisan</b>. Kalian resmi menamatkan <b>Musim 1 ({chapterMeta.title})</b>! Semua pilihan tersimpan untuk Musim 2 (Bab 7–12).
              </p>
              <div className="sub-card" style={{ textAlign: 'left', fontSize: 13.5, fontWeight: 700, color: 'var(--muted)' }}>
                <div>Pagar Damai: <b>{flags.DAMAI_PAGAR ? 'Ya' : 'Tidak'}</b> · Teman Bu Mimin: <b>{flags.TEMAN_MIMIN ? 'Ya' : 'Tidak'}</b></div>
                <div>Pangandaran: <b>{flags.PANGANDARAN ? 'Ya' : 'Tidak'}</b> · PS5: <b>{flags.PS5 ? 'Ya' : 'Tidak'}</b></div>
                <div>Bela Pasangan: <b>{flags.BELA_PASANGAN ? 'Ya' : 'Tidak'}</b> · Uang Bersama: <b>{formatRp(money)}</b></div>
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                <button className="btn sage full" onClick={startSeason2}>
                  <Sparkles size={16} /> Mulai Musim 2: Bertiga (Bab 7)
                </button>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn primary" style={{ flex: 1 }} onClick={() => setModal(null)}>
                    Main Bebas Dulu
                  </button>
                  <button className="btn" onClick={resetSave}>
                    Reset Preferensi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story / Event Cards / Drama / After-Work Chats */}
      {!showIntro && !v1UiBlocking && activeScene && <StoryModal />}

      {/* Interactive Spotlight Tour / Progressive Onboarding */}
      {!showIntro && !v1UiBlocking && <SpotlightTour />}

      {/* Opening 15s Cinematic Intro Video */}
      <IntroCinematic open={showIntro} worldCode={worldCode} onFinish={() => setShowIntro(false)} />
    </div>
  );
}

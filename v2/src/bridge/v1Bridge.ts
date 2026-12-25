import type { DayPhase, Emotions, HouseState, MissionItem, PendingFurnitureProposal, PiggyBanks, StoryFlags, WaMessage } from '../types/game';

export interface SharedV2State {
  schemaVersion: number;
  season: 1 | 2;
  chapter: number;
  day: number;
  phase: DayPhase;
  completedSceneIds: string[];
  flags: StoryFlags;
  loveCoins: number;
  emotions: { suami: Emotions; istri: Emotions };
  missions: MissionItem[];
  piggyBank: Partial<PiggyBanks>;
  npcRelations: Record<string, number>;
  furnitureProposals: PendingFurnitureProposal[];
  waMessages: WaMessage[];
  house: Partial<HouseState>;
  season1Completed?: boolean;
  season2Completed?: boolean;
}

interface V1WorldStoreState {
  code: string;
  family: { coins: number; goals: Array<{ id: string; name: string; goal: number }> };
  clock: { min: number; at: number };
  tx: Array<{ id: string; by: string; n: number; why: string; day: number; fam?: boolean }>;
  members?: Record<string, { nick: string; name: string; coins: number }>;
  v2?: SharedV2State | null;
}

interface V1Bridge {
  H: {
    getState: () => { screen: string; panel: string | null };
    setState: (patch: Record<string, unknown>) => void;
    subscribe: (fn: () => void) => () => void;
  };
  V: { getState: () => V1WorldStoreState; subscribe: (fn: () => void) => () => void };
  cj: {
    getState: () => { id: string; me: { id: string; nick: string; name: string; coins: number; look?: { role?: 'suami' | 'istri'; hijab?: boolean; outfit?: string } } | null };
    subscribe: (fn: () => void) => () => void;
  };
  lj: {
    getState: () => { partner: { nick: string; name: string } | null; online?: boolean };
    subscribe: (fn: () => void) => () => void;
  };
  Y: (op: Record<string, unknown>, cb?: (ok: boolean) => void) => void;
  U: (msg: string, icon?: string) => void;
  pj: (panel: string | null, data?: unknown) => void;
  $e?: (npcId: string) => void;
}

declare global {
  interface Window {
    __OLU_BRIDGE__?: V1Bridge;
  }
}

export function getV1Bridge(): V1Bridge | null {
  return window.__OLU_BRIDGE__ ?? null;
}

export type V1ShiftId = 'kantor' | 'barista' | 'florist' | 'kasir';

export const JOB_TO_V1_SHIFT: Record<string, { shiftId: V1ShiftId; bossNpc: string; placeLabel: string }> = {
  sunnyvale: { shiftId: 'kantor', bossNpc: 'raka', placeLabel: 'Kantor Desa / PT Sunnyvale' },
  kantor_desa: { shiftId: 'kantor', bossNpc: 'raka', placeLabel: 'Kantor Desa' },
  kafe_maya: { shiftId: 'barista', bossNpc: 'maya', placeLabel: 'Kafe Maya' },
  toko_nina: { shiftId: 'florist', bossNpc: 'nina', placeLabel: 'Toko Bunga Nina' },
  supermarket: { shiftId: 'kasir', bossNpc: 'ratna', placeLabel: 'Supermarket Bu Ratna' },
};

export function isV1PartnerOnline(): boolean {
  const b = getV1Bridge();
  if (!b) return false;
  try {
    return Boolean(b.lj.getState()?.online);
  } catch {
    return false;
  }
}

/** Walk the live 3D character over to a real village NPC and open their 3D dialog. */
export function walkToV1Npc(npcId: string): boolean {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game' || typeof b.$e !== 'function') return false;
  try {
    b.$e(npcId);
    return true;
  } catch {
    return false;
  }
}

/** Launch a real playable v1 workplace shift mini-game (Kantor/Barista/Florist/Kasir). */
export function startV1Shift(shiftId: V1ShiftId): boolean {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game' || typeof b.H.setState !== 'function') return false;
  try {
    b.H.setState({ shift: shiftId, panel: null, menu: null });
    return true;
  } catch {
    return false;
  }
}

export function phaseFromClockMin(min: number): DayPhase {
  const hour = (((min % 1440) + 1440) % 1440) / 60;
  if (hour < 7) return 'pagi';
  if (hour < 8) return 'berangkat';
  if (hour < 16) return 'kerja';
  if (hour < 17) return 'pulang';
  if (hour < 21) return 'sore';
  return 'malam';
}

export function dayFromClockMin(min: number): number {
  return Math.max(1, Math.floor(min / 1440) + 1);
}

export function getV1WorldSnapshot() {
  const b = getV1Bridge();
  if (!b) return null;
  const v = b.V.getState();
  const me = b.cj.getState().me;
  const clockMin = typeof v.clock?.min === 'number' ? v.clock.min : 510;
  return {
    code: v.code || '',
    familyCoins: typeof v.family?.coins === 'number' ? v.family.coins : 0,
    personalCoins: typeof me?.coins === 'number' ? me.coins : 0,
    clockMin,
    day: dayFromClockMin(clockMin),
    phase: phaseFromClockMin(clockMin),
    v2: v.v2 ?? null,
    tx: v.tx ?? [],
  };
}

const FURNITURE_TO_V1_PLACEMENT: Record<string, { id: string; type: string; x: number; z: number; rot?: number }> = {
  sofa_awan: { id: 'v2_sofa_awan', type: 'sofa_awan', x: -4.25, z: 2.5, rot: 0 },
  meja_makan: { id: 'v2_meja_makan', type: 'meja_makan', x: 4, z: 2.25, rot: 0 },
  karpet_bulat: { id: 'v2_karpet_bulat', type: 'karpet_bulat', x: -4, z: 2.5, rot: 0 },
  rak_tanaman: { id: 'v2_rak_tanaman', type: 'rak_tanaman', x: -6.75, z: 0.75, rot: 0 },
  lampu_bintang: { id: 'v2_lampu_bintang', type: 'lampu_bintang', x: -6.75, z: 4.25, rot: 0 },
  tv_kayu: { id: 'v2_tv_kayu', type: 'tv_kayu', x: -5.75, z: 0.25, rot: 0 },
  lemari_baju: { id: 'v2_lemari_baju', type: 'lemari', x: -2.75, z: -4.75, rot: 0 },
  kursi_goyang: { id: 'v2_kursi_goyang', type: 'kursi_goyang', x: 6.25, z: 2.5, rot: 3 },
};

/**
 * Send money changes ONLY as deltas logged into `doc.tx`.
 * Never overwrites `family.coins` or `member.coins`!
 */
export function applyV1MoneyDelta(opts: {
  familyCoinsDelta?: number;
  coinsDelta?: number;
  reason: string;
}) {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;
  const fDelta = opts.familyCoinsDelta ? Math.round(opts.familyCoinsDelta) : 0;
  const pDelta = opts.coinsDelta ? Math.round(opts.coinsDelta) : 0;
  if (!fDelta && !pDelta) return;
  b.Y({
    t: 'v2Patch',
    ...(fDelta ? { familyCoinsDelta: fDelta } : {}),
    ...(pDelta ? { coinsDelta: pDelta } : {}),
    reason: opts.reason.slice(0, 60),
  });
}

/**
 * Push compact v2 story state patch into the shared world doc (`doc.v2`),
 * optionally advancing the shared 3D world clock (`doc.clock.min`).
 * Keeps payload strictly below the Supabase Edge Function 16 KB limit.
 */
export function pushV2StateToV1(patch: Partial<SharedV2State>, setClockMin?: number) {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;

  const slimPatch: Record<string, unknown> = { ...patch };
  if (Array.isArray(patch.waMessages)) {
    slimPatch.waMessages = patch.waMessages
      .filter((m) => !String(m.senderId ?? '').startsWith('bot_'))
      .slice(-20)
      .map((m) => ({
      id: m.id,
      sender: m.sender,
      senderId: m.senderId,
      text: m.text.slice(0, 180),
      channel: m.channel,
      day: m.day,
      time: m.time,
      ...(m.isSystem ? { isSystem: true } : {}),
      ...(m.japriNpcId ? { japriNpcId: m.japriNpcId } : {}),
      ...(m.sticker ? { sticker: m.sticker } : {}),
    }));
  }
  if (Array.isArray(patch.missions)) {
    slimPatch.missions = patch.missions.slice(0, 20);
  }
  if (Array.isArray(patch.furnitureProposals)) {
    slimPatch.furnitureProposals = patch.furnitureProposals.slice(0, 10);
  }

  const op: Record<string, unknown> = { t: 'v2State', patch: slimPatch };
  if (typeof setClockMin === 'number' && Number.isFinite(setClockMin)) {
    op.setClockMin = Math.round(setClockMin);
  }

  // Respect Supabase Edge Function 16 KB limit
  try {
    const size = JSON.stringify(op).length;
    if (size > 14000) {
      delete slimPatch.waMessages;
      delete slimPatch.missions;
    }
  } catch {
    return;
  }

  b.Y(op);
}

export function syncV2KitchenToV1() {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;
  b.Y({
    t: 'v2Patch',
    placeList: [
      { id: 'v2_kulkas', type: 'kulkas', x: 1.5, z: -4.5, rot: 0 },
      { id: 'v2_konter1', type: 'konter', x: 2.5, z: -4.5, rot: 0 },
      { id: 'v2_kompor', type: 'kompor', x: 3.5, z: -4.5, rot: 0 },
      { id: 'v2_wastafel', type: 'wastafel', x: 4.75, z: -4.5, rot: 0 },
    ],
  });
}

export function syncV2FurnitureToV1(furnitureId: string) {
  const b = getV1Bridge();
  const placement = FURNITURE_TO_V1_PLACEMENT[furnitureId];
  if (!b || !placement || b.H.getState().screen !== 'game') return;
  b.Y({ t: 'v2Patch', placeList: [placement] });
}

export function syncV2YardToV1(yard: 'kebun' | 'taman' | 'teras') {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;
  if (yard === 'kebun' || yard === 'taman') {
    b.Y({ t: 'v2Patch', setYard: yard });
  } else {
    b.Y({
      t: 'v2Patch',
      placeList: [{ id: 'v2_teras_chair', type: 'kursi_santai', x: -5.5, z: 3.5, rot: 1 }],
    });
  }
}

export function openV1Panel(panel: string, data?: unknown) {
  const b = getV1Bridge();
  if (!b) return;
  b.pj(panel, data);
}

/**
 * Gently guides the live 3D canvas camera framing & world lighting during cinematic scenes
 * without modifying or interrupting v1's Three.js renderer.
 */
export function applyCinematicCue(opts: {
  zoom?: number;
  offsetX?: number;
  offsetY?: number;
  clockMin?: number;
  day?: number;
}) {
  const canvas = document.querySelector('#root canvas') as HTMLElement | null;
  if (canvas) {
    const z = opts.zoom ?? 1;
    const x = opts.offsetX ?? 0;
    const y = opts.offsetY ?? 0;
    canvas.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
    canvas.style.transformOrigin = '50% 42%';
    canvas.style.transform = z === 1 && !x && !y ? '' : `scale(${z}) translate(${x}px, ${y}px)`;
  }
  if (typeof opts.clockMin === 'number' && typeof opts.day === 'number') {
    const b = getV1Bridge();
    if (b && b.H.getState().screen === 'game') {
      const targetMin = (Math.max(1, opts.day) - 1) * 1440 + Math.round(opts.clockMin);
      const curMin = b.V.getState().clock?.min ?? 0;
      if (targetMin > curMin) {
        b.Y({ t: 'v2State', patch: {}, setClockMin: targetMin });
      }
    }
  }
  try {
    window.dispatchEvent(new CustomEvent('olu:cinematic-cue', { detail: opts }));
  } catch {
    // ignore
  }
}

export function clearCinematicCue() {
  const canvas = document.querySelector('#root canvas') as HTMLElement | null;
  if (canvas) {
    canvas.style.transform = '';
  }
}

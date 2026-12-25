import { create } from 'zustand';
import type {
  ActiveModal,
  ActiveScene,
  BudgetEntry,
  CharacterLook,
  CharacterState,
  DayPhase,
  Emotions,
  PaySlip,
  Role,
  SaveState,
  WaMessage,
} from '../types/game';
import { buildEmotionScene, buildStoryScene, fillVars } from '../data/chapters';
import { EVENT_CARDS_SEASON_1 } from '../data/eventCards';
import {
  AFTER_WORK_VARIATIONS,
  createDailyMissions,
  createMonthlyMissions,
  createWeeklyMissions,
  WEEKEND_ACTIVITIES,
} from '../data/dailyContent';
import { FURNITURE_MAP } from '../data/furniture';
import { getRankSalary, OFFICE_EVENTS, WORKPLACE_MAP } from '../data/jobs';
import { NPCS } from '../data/npcs';
import { RECIPE_MAP } from '../data/recipes';
import { getSleepBlockInfo } from '../data/guidance';
import {
  applyV1MoneyDelta,
  dayFromClockMin,
  getV1Bridge,
  getV1WorldSnapshot,
  isV1PartnerOnline,
  JOB_TO_V1_SHIFT,
  openV1Panel,
  phaseFromClockMin,
  pushV2StateToV1,
  pushWaMessagesFastToV1,
  walkToV1Npc,
  walkToV1Place,
  type SharedV2State,
} from '../bridge/v1Bridge';

const SAVE_KEY = 'olu_v2_save_s1'; // Read-only legacy migration key
const PREFS_KEY = 'olu_v2_prefs';  // Device-only preferences (spotlight, role lock, UI)
let _hydratingFromWorld = false;
let _lastPushedKey = '';

const clamp = (v: number, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(v)));

export const DAY_NAMES = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export function getCalendarInfo(day: number) {
  const dowIdx = (day - 1) % 7;
  const month = Math.floor((day - 1) / 28) + 1;
  const dayInMonth = ((day - 1) % 28) + 1;
  const weekInMonth = Math.floor((dayInMonth - 1) / 7) + 1;
  const isWeekend = dowIdx >= 5;
  const isPayday = day === 26 || (day > 26 && (day - 26) % 28 === 0);
  const isBillDay = day === 29 || (day > 29 && (day - 29) % 28 === 0);
  return {
    dayName: DAY_NAMES[dowIdx],
    dowIdx,
    month,
    dayInMonth,
    weekInMonth,
    isWeekend,
    isPayday,
    isBillDay,
  };
}

export function formatRp(n: number): string {
  const neg = n < 0;
  return `${neg ? '-' : ''}Rp${Math.abs(Math.round(n)).toLocaleString('id-ID')}`;
}

export function formatClock(minutes: number): string {
  const m = Math.floor(minutes) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}.${mm}`;
}

function makeInitialCareer() {
  return {
    jobId: null,
    jobName: '',
    companyName: '',
    baseSalary: 0,
    rank: 'Staf' as const,
    startDay: 0,
    daysWorkedTotal: 0,
    daysWorkedThisMonth: 0,
    performanceScore: 0,
    lateCountThisMonth: 0,
    overtimeBonusThisMonth: 0,
    probationDone: false,
    cvHonest: null,
    applicationsToday: 0,
    appliedJobIds: [],
    pendingInterviewJobId: null,
    interviewDay: null,
    rejectCount: 0,
    interviewBonus: 0,
    resigned: false,
  };
}

function makeInitialCharacter(role: Role, name: string, look: CharacterLook): CharacterState {
  return {
    role,
    name,
    look,
    personalMoney: 0,
    emotions: { lelah: 20, kesal: 0, rindu: 10, percaya: 60 },
    career: makeInitialCareer(),
    jengkolBreathUntilDay: 0,
    brushedTeethToday: false,
  };
}

function makeFreshState(
  suamiName = 'Arga',
  istriName = 'Dinda',
  activeRole: Role = 'suami',
  playMode: 'solo' | 'berdua_lokal' = 'solo',
  suamiLook?: CharacterLook,
  istriLook?: CharacterLook
): SaveState {
  const defaultSuamiLook: CharacterLook = suamiLook ?? {
    skin: '#E6B28A',
    hairColor: '#2B211C',
    outfitColor: '#6D9DC5',
    hijab: false,
    hijabColor: '#FFF3DF',
  };
  const defaultIstriLook: CharacterLook = istriLook ?? {
    skin: '#F3C7A3',
    hairColor: '#3B2820',
    outfitColor: '#E8A2A8',
    hijab: true,
    hijabColor: '#F6E2C8',
  };

  const npcRelations: Record<string, number> = { mamah: 35 };
  for (const n of NPCS) npcRelations[n.id] = 20;

  return {
    version: 2,
    started: false,
    playMode,
    activeRole,
    day: 1,
    phase: 'pagi',
    clockMinutes: 420, // 07.00
    weather: 'cerah',
    chapter: 1,
    season: 1,
    season1Completed: false,
    freePlay: false,
    spotlightDone: false,
    spotlightStep: -1,

    money: 1000000, // Uang Bersama awal Rp1.000.000
    loveCoins: 0,
    monthlyCardCostSpent: 0,
    monthlyMissionMoneyEarned: 0,
    rantangCount: 0,
    billsPaidMonth: 1,
    billsDueNow: false,
    payLater: null,
    piggyBanks: { lautTarget: 900000, lautSaved: 0, ps5Target: 3500000, ps5Saved: 0 },

    suami: makeInitialCharacter('suami', suamiName, defaultSuamiLook),
    istri: makeInitialCharacter('istri', istriName, defaultIstriLook),
    flags: {
      RAHASIA_AMPLOP: false,
      PS5: false,
      PS5_RAHASIA: false,
      PANGANDARAN: false,
      BELA_PASANGAN: false,
      DAMAI_PAGAR: false,
      BANTU_NINA_RAKA: false,
      TEMAN_MIMIN: false,
      PUNYA_BAYI: false,
      TOLONG_ASEP: false,
      PUNYA_WARUNG: false,
      TENANG_ADA_AA: false,
      DISKON_KOMPOR: false,
      FOTO_MIRING_IYA: false,
      KAFE_MAYA_INFO_MISSED: false,
      SIMPAN_ARISAN_SENDIRI: false,
      JANJI_KEJUTAN_BESOK: 0,
      ATAP_BOCOR_EMBER: false,
      LAYAR_RETAK_UNTIL_DAY: 0,
      UANG_JAJAN_OPEN: false,
      SISTEM_AMPLOP_OPEN: false,
      BUKU_KAS_OPEN: false,
      COBEK_WARISAN: false,
      DUA_CELENGAN_ACTIVE: false,
      PS5_BEKAS_RISK_DAY: 0,
      WARGA_TETAP: false,
    },
    house: {
      doorOpened: false,
      bed: 'none',
      weddingPhoto: false,
      weddingPhotoStraight: false,
      stove: false,
      yard: 'kosong',
      furnitureOwned: [],
      ps5Installed: false,
      beachFrame: false,
      psMiniDecor: false,
      wallColor: '#FFF3DF',
      floorColor: '#D6B185',
      houseTier: 0,
    },
    npcRelations,
    unlockedRecipes: ['karedok', 'sayur_asem', 'ulukutek_leunca', 'semur_jengkol'],
    cookedRecipesCount: 0,
    cookedToday: false,
    workedToday: false,
    afterWorkDoneToday: false,
    weekendActivityDoneToday: false,

    completedSceneIds: [],
    pendingSceneQueue: [],
    activeScene: null,
    lastCardDay: 0,
    cardLastSeenDay: {},
    lastDramaDay: -10,
    kesalReasons: { suami: [], istri: [] },
    afterWorkHistory: {},

    waMessages: [
      {
        id: 'wa_init_1',
        day: 1,
        time: '06.45',
        sender: 'Sunnyvale Info',
        senderId: 'system',
        text: 'Selamat datang di Desa Sunnyvale! Grup WA Warga akan ramai mulai Hari 2.',
        isSystem: true,
        channel: 'warga',
      },
    ],
    waMuted: false,
    waUnread: 1,

    missions: [
      ...createDailyMissions(1, activeRole),
      ...createWeeklyMissions(1, activeRole),
      ...createMonthlyMissions(1, activeRole),
    ],
    mailbox: [],
    ledger: [],
    paySlips: [],
    pendingFurniture: null,

    officeEventsRemaining: 0,
    officeMoodToday: 'biasa',
    officeSummaryToday: '',

    storyCookRecipeId: null,
    storyCookContext: null,

    toast: null,
    activeModal: null,
  };
}

function loadPrefs(): { spotlightDone?: boolean; lockedRole?: Role } {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as { spotlightDone?: boolean; lockedRole?: Role };
  } catch {
    return {};
  }
}

function savePrefs(prefs: { spotlightDone?: boolean; lockedRole?: Role }) {
  try {
    const prev = loadPrefs();
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...prev, ...prefs }));
  } catch {
    // ignore storage errors
  }
}

function loadLegacySaveForWorld(worldCode: string): SaveState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SaveState;
    if (parsed && parsed.version === 2 && (!worldCode || parsed.worldCode === worldCode)) {
      return parsed;
    }
  } catch {
    // ignore corrupt save
  }
  return null;
}

function loadSaved(): SaveState {
  const base = makeFreshState();
  const prefs = loadPrefs();
  if (prefs.lockedRole === 'suami' || prefs.lockedRole === 'istri') {
    base.activeRole = prefs.lockedRole;
  }
  if (prefs.spotlightDone) base.spotlightDone = true;
  return base;
}

function toSharedV2(state: SaveState | GameStore): Partial<SharedV2State> {
  return {
    schemaVersion: 2,
    season: state.season === 2 ? 2 : 1,
    chapter: state.chapter,
    day: state.day,
    phase: state.phase,
    completedSceneIds: state.completedSceneIds,
    flags: state.flags,
    loveCoins: state.loveCoins,
    emotions: {
      suami: { ...state.suami.emotions },
      istri: { ...state.istri.emotions },
    },
    missions: state.missions,
    piggyBank: { ...state.piggyBanks },
    npcRelations: { ...state.npcRelations },
    furnitureProposals: state.pendingFurniture ? [state.pendingFurniture] : [],
    waMessages: state.waMessages.slice(-20),
    house: { ...state.house },
    season1Completed: state.season1Completed,
    ...(state.season2Completed ? { season2Completed: true } : {}),
  };
}

function cloneState(prev: GameStore | SaveState): SaveState {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(prev)) {
    if (typeof v !== 'function') out[k] = v;
  }
  return structuredClone(out) as unknown as SaveState;
}

function persist(state: SaveState | GameStore) {
  // 1. Save ONLY device preferences in localStorage
  savePrefs({
    spotlightDone: !!state.spotlightDone,
    lockedRole: state.activeRole,
  });

  // 2. Push compact story state + world clock to the shared world doc (never echo back during hydration)
  if (_hydratingFromWorld || !state.worldCode) return;
  const patch = toSharedV2(state);
  const clockMin = (Math.max(1, state.day) - 1) * 1440 + Math.round(state.clockMinutes ?? 420);
  const lastWaId = state.waMessages[state.waMessages.length - 1]?.id ?? '';
  const sig = JSON.stringify({ w: state.worldCode, c: state.chapter, d: state.day, p: state.phase, m: clockMin, s: state.completedSceneIds.length, lc: state.loveCoins, f: state.flags, wa: state.waMessages.length, waId: lastWaId, em: patch.emotions, hs: state.house, fp: !!state.pendingFurniture, s1: state.season1Completed, s2: state.season2Completed });
  if (sig === _lastPushedKey) return;
  _lastPushedKey = sig;
  pushV2StateToV1(patch, clockMin);
}

let toastSeq = 1;

function addLedger(
  s: SaveState,
  label: string,
  amount: number,
  category: BudgetEntry['category']
) {
  if (!amount) return;
  const delta = Math.round(amount);
  s.money = Math.max(0, s.money + delta);
  s.ledger = [
    {
      id: `tx_${s.day}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      day: s.day,
      label,
      amount: delta,
      category,
    },
    ...s.ledger,
  ].slice(0, 120);
  // Single source of truth: send money changes as DELTA logged to shared `doc.tx`!
  if (!_hydratingFromWorld) {
    applyV1MoneyDelta({ familyCoinsDelta: delta, reason: label });
  }
}

function modEmotions(
  char: CharacterState,
  delta: Partial<Emotions>,
  kesalReason?: string,
  kesalReasons?: Record<Role, string[]>
) {
  if (delta.lelah) char.emotions.lelah = clamp(char.emotions.lelah + delta.lelah);
  if (delta.kesal) {
    char.emotions.kesal = clamp(char.emotions.kesal + delta.kesal);
    if (delta.kesal > 0 && kesalReason && kesalReasons) {
      kesalReasons[char.role] = [...kesalReasons[char.role].slice(-4), kesalReason];
    }
  }
  if (delta.rindu) char.emotions.rindu = clamp(char.emotions.rindu + delta.rindu);
  if (delta.percaya) char.emotions.percaya = clamp(char.emotions.percaya + delta.percaya);
}

function pushWa(
  s: SaveState,
  msg: Omit<WaMessage, 'id' | 'day' | 'time'> & { time?: string }
) {
  const m: WaMessage = {
    id: `wa_${s.day}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    day: s.day,
    time: msg.time ?? formatClock(s.clockMinutes),
    ...msg,
  };
  s.waMessages = [...s.waMessages.slice(-80), m];
  if (!s.waMuted && !msg.isPlayer) s.waUnread += 1;
}

function bumpMission(s: SaveState, predicate: (mId: string) => boolean, by = 1) {
  s.missions = s.missions.map((m) =>
    !m.claimed && predicate(m.id) ? { ...m, progress: Math.min(m.target, m.progress + by) } : m
  );
}

function enqueueScene(s: SaveState, scene: ActiveScene | null) {
  if (!scene) return;
  if (!s.activeScene) {
    s.activeScene = scene;
  } else {
    s.pendingSceneQueue = [...s.pendingSceneQueue, scene];
  }
}

function triggerEmotionDramaIfNeeded(s: SaveState) {
  if (s.day - s.lastDramaDay < 3) return;
  for (const role of ['istri', 'suami'] as Role[]) {
    const k = s[role].emotions.kesal;
    if (k >= 90) {
      s.lastDramaDay = s.day;
      enqueueScene(s, buildEmotionScene(90, role, s));
      return;
    }
    if (k >= 70) {
      s.lastDramaDay = s.day;
      enqueueScene(s, buildEmotionScene(70, role, s));
      return;
    }
    if (k >= 40 && Math.random() < 0.45) {
      s.lastDramaDay = s.day;
      enqueueScene(s, buildEmotionScene(40, role, s));
      return;
    }
  }
}

function maybeTriggerEventCard(s: SaveState) {
  if (s.activeScene || s.pendingSceneQueue.length > 0) return;
  // Rule: 1 card every 2-3 story-free days
  if (s.day <= 2 || s.day - s.lastCardDay < 2) return;
  const eligible = EVENT_CARDS_SEASON_1.filter((c) => {
    const lastSeen = s.cardLastSeenDay[c.id] ?? -999;
    if (c.oncePerSeason && lastSeen > 0) return false;
    // Card 15 ember exception: allowed on next rainy night
    const cooldownOk =
      c.id === 'card_15' && s.flags.ATAP_BOCOR_EMBER ? s.day - lastSeen >= 3 : s.day - lastSeen >= 28;
    if (!cooldownOk) return false;
    if (c.isCost && (s.day < 27 || s.monthlyCardCostSpent >= 150000)) return false;
    if (c.isDrama && s.day - s.lastDramaDay < 3) return false;
    return c.canTrigger(s);
  });
  if (eligible.length === 0) return;
  const picked = eligible[Math.floor(Math.random() * eligible.length)];
  s.lastCardDay = s.day;
  s.cardLastSeenDay = { ...s.cardLastSeenDay, [picked.id]: s.day };
  if (picked.isDrama) s.lastDramaDay = s.day;
  enqueueScene(s, picked.build(s));
}

function pickAfterWorkScene(s: SaveState): ActiveScene {
  const angry = s.istri.emotions.kesal >= 30 || s.suami.emotions.kesal >= 30;
  const cal = getCalendarInfo(s.day);
  let targetCond: 'baik' | 'buruk' | 'kesal' | 'hujan' | 'gajian' | 'umum' = 'umum';
  if (cal.isPayday) targetCond = 'gajian';
  else if (angry) targetCond = 'kesal';
  else if (s.weather === 'hujan') targetCond = 'hujan';
  else if (s.officeMoodToday === 'baik') targetCond = 'baik';
  else if (s.officeMoodToday === 'buruk') targetCond = 'buruk';

  const notRecent = (id: string) => s.day - (s.afterWorkHistory[id] ?? -99) >= 14;
  let pool = AFTER_WORK_VARIATIONS.filter((v) => v.condition === targetCond && notRecent(v.id));
  if (pool.length === 0) pool = AFTER_WORK_VARIATIONS.filter((v) => notRecent(v.id));
  if (pool.length === 0) pool = AFTER_WORK_VARIATIONS;

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  s.afterWorkHistory = { ...s.afterWorkHistory, [chosen.id]: s.day };

  return {
    id: `aw_${chosen.id}_${s.day}`,
    kind: 'afterwork',
    title: 'Obrolan Pulang Kerja',
    subtitle: `Hari ${s.day} · 17.30 · ${s.officeSummaryToday || 'Tiba di rumah'}`,
    chooser: s.activeRole,
    hint: chosen.hint,
    lines: chosen.lines.map((l) => ({
      speaker: l.speaker === 'suami' ? s.suami.name : s.istri.name,
      text: fillVars(l.text, s),
    })),
    choices: chosen.choices.map((c, idx) => ({
      id: `${chosen.id}_${idx}`,
      label: c.label,
      cost: c.moneyDelta && c.moneyDelta < 0 ? Math.abs(c.moneyDelta) : undefined,
    })),
  };
}

function scheduleDayStoryScenes(s: SaveState) {
  const done = (id: string) => s.completedSceneIds.includes(id);

  // Bab 1 (Hari 1-2)
  if (s.day >= 1 && !done('1.1')) {
    enqueueScene(s, buildStoryScene('1.1', s));
    return;
  }
  if (s.day >= 2 && !done('1.6')) {
    enqueueScene(s, buildStoryScene('1.6', s));
    return;
  }

  // Bab 2 (Hari 3-22)
  if (s.day >= 3 && !done('2.1')) {
    s.chapter = Math.max(s.chapter, 2);
    enqueueScene(s, buildStoryScene('2.1', s));
    return;
  }
  if (s.day >= 4 && !done('2.2')) {
    enqueueScene(s, buildStoryScene('2.2', s));
    return;
  }
  if (s.day >= 7 && !done('2.5')) {
    // Auto-ensure partner also got placed if player only interviewed themselves
    if (!s.suami.career.jobId && !s.istri.career.jobId) {
      // Raka helps!
    } else if (!s.istri.career.jobId && s.playMode === 'solo' && s.activeRole === 'suami') {
      const wp = WORKPLACE_MAP.toko_nina;
      s.istri.career = { ...s.istri.career, jobId: wp.id, jobName: wp.position, companyName: wp.company, baseSalary: wp.salary, startDay: 8 };
    } else if (!s.suami.career.jobId && s.playMode === 'solo' && s.activeRole === 'istri') {
      const wp = WORKPLACE_MAP.kantor_desa;
      s.suami.career = { ...s.suami.career, jobId: wp.id, jobName: wp.position, companyName: wp.company, baseSalary: wp.salary, startDay: 8 };
    }
    enqueueScene(s, buildStoryScene('2.5', s));
    return;
  }
  if (s.day >= 8 && !done('2.6')) {
    // Guarantee at least 1 job if somehow still jobless
    if (!s.suami.career.jobId && !s.istri.career.jobId) {
      const wp = WORKPLACE_MAP.kafe_maya;
      s[s.activeRole].career = { ...s[s.activeRole].career, jobId: wp.id, jobName: wp.position, companyName: wp.company, baseSalary: wp.salary, startDay: 8 };
    }
    enqueueScene(s, buildStoryScene('2.6', s));
    return;
  }
  // Adegan jembatan Bab 2 (menjaga jarak <= 5 hari sebelum gajian H26)
  if (s.day >= 12 && !done('J1')) {
    enqueueScene(s, buildStoryScene('J1', s));
    return;
  }
  if (s.day >= 17 && !done('J2')) {
    enqueueScene(s, buildStoryScene('J2', s));
    return;
  }
  if (s.day >= 22 && !done('J3')) {
    enqueueScene(s, buildStoryScene('J3', s));
    return;
  }

  // Bab 3 (Hari 26-31)
  if (s.day >= 26 && !done('3.1')) {
    s.chapter = Math.max(s.chapter, 3);
    enqueueScene(s, buildStoryScene('3.1', s));
    return;
  }
  if (s.day >= 27 && !done('3.2')) {
    enqueueScene(s, buildStoryScene('3.2', s));
    return;
  }
  if (s.day >= 29 && !done('3.4')) {
    enqueueScene(s, buildStoryScene('3.4', s));
    return;
  }
  if (s.day >= 31 && !done('3.5')) {
    enqueueScene(s, buildStoryScene('3.5', s));
    return;
  }

  // Bab 4 (Hari 34-75)
  if (s.day >= 34 && !done('4.1')) {
    s.chapter = Math.max(s.chapter, 4);
    enqueueScene(s, buildStoryScene('4.1', s));
    return;
  }
  if (s.day >= 35 && !done('4.2')) {
    enqueueScene(s, buildStoryScene('4.2', s));
    return;
  }
  if (s.day >= 38 && s.flags.RAHASIA_AMPLOP && !done('C1')) {
    enqueueScene(s, buildStoryScene('C1', s));
    return;
  }
  if (s.day >= 40 && !done('4.3')) {
    enqueueScene(s, buildStoryScene('4.3', s));
    return;
  }
  if (s.day >= 42 && !done('4.4')) {
    enqueueScene(s, buildStoryScene('4.4', s));
    return;
  }
  if (s.day >= 47 && !done('4.5')) {
    enqueueScene(s, buildStoryScene('4.5', s));
    return;
  }
  // Adegan jembatan Bab 4 (menjaga jarak <= 8 hari sebelum Bab 5 H83)
  if (s.day >= 54 && !done('J4')) {
    enqueueScene(s, buildStoryScene('J4', s));
    return;
  }
  if (s.day >= 61 && !done('J5')) {
    enqueueScene(s, buildStoryScene('J5', s));
    return;
  }
  if (s.day >= 68 && !done('J6')) {
    enqueueScene(s, buildStoryScene('J6', s));
    return;
  }
  if (s.day >= 70 && s.flags.RAHASIA_AMPLOP && !done('C2')) {
    enqueueScene(s, buildStoryScene('C2', s));
    return;
  }
  if (s.day >= 75 && !done('J7')) {
    enqueueScene(s, buildStoryScene('J7', s));
    return;
  }

  // Bab 5 (Hari 83-91)
  if (s.day >= 83 && !done('5.1')) {
    s.chapter = Math.max(s.chapter, 5);
    enqueueScene(s, buildStoryScene('5.1', s));
    return;
  }
  if (s.day >= 85 && s.flags.PS5_RAHASIA && !done('5.2A')) {
    enqueueScene(s, buildStoryScene('5.2A', s));
    return;
  }
  if (s.day >= 86 && done('5.1') && !s.flags.PS5 && !s.flags.DUA_CELENGAN_ACTIVE && !done('5.2B')) {
    enqueueScene(s, buildStoryScene('5.2B', s));
    return;
  }
  if (s.day >= 87 && (s.flags.PS5_BEKAS_RISK_DAY === 87 || s.flags.PS5_BEKAS_RISK_DAY === 88) && !done('5.2D_rusak')) {
    const riskChance = s.flags.PS5_BEKAS_RISK_DAY === 88 ? 0.1 : 0.3;
    s.flags.PS5_BEKAS_RISK_DAY = 0;
    if (Math.random() < riskChance) {
      enqueueScene(s, buildStoryScene('5.2D_rusak', s));
      return;
    }
  }
  if (s.day >= 90 && !done('5.3')) {
    enqueueScene(s, buildStoryScene('5.3', s));
    return;
  }
  if (s.day >= 91 && s.flags.RAHASIA_AMPLOP && !done('5.4')) {
    enqueueScene(s, buildStoryScene('5.4', s));
    return;
  }

  // Bab 6 (Hari 92-98)
  if (s.day >= 92 && !done('6.1')) {
    s.chapter = Math.max(s.chapter, 6);
    enqueueScene(s, buildStoryScene('6.1', s));
    return;
  }
  if (s.day >= 93 && !done('6.2')) {
    enqueueScene(s, buildStoryScene('6.2', s));
    return;
  }
  if (s.day >= 95 && !done('6.3')) {
    enqueueScene(s, buildStoryScene('6.3', s));
    return;
  }
  if (s.day >= 96 && !done('6.4')) {
    enqueueScene(s, buildStoryScene('6.4', s));
    return;
  }
  if (s.day >= 98 && !done('6.5')) {
    enqueueScene(s, buildStoryScene('6.5', s));
    return;
  }

  // ===== MUSIM 2: BERTIGA & JALUR BERDUA (Hari 105–280) =====
  if (s.day === 105 && !done('7.0')) {
    s.chapter = Math.max(s.chapter, 7);
    s.season = 2;
    enqueueScene(s, buildStoryScene('7.0', s));
    return;
  }
  // Re-ask every 28 days until Bab 11 if player chose "Belum siap"
  if (
    s.flags.NEXT_BABY_ASK_DAY &&
    s.day === s.flags.NEXT_BABY_ASK_DAY &&
    s.day < 204 &&
    !s.flags.PUNYA_BAYI &&
    !s.flags.TANPA_ANAK_PERMANEN
  ) {
    enqueueScene(s, buildStoryScene('7.0', s));
    return;
  }

  if (s.flags.PUNYA_BAYI) {
    // Bab 7 (Dua Garis)
    if (s.day === 106 && !done('7.1')) { enqueueScene(s, buildStoryScene('7.1', s)); return; }
    if (s.day === 110 && !done('7.2')) { enqueueScene(s, buildStoryScene('7.2', s)); return; }
    if (s.day === 122 && !done('7.3')) { enqueueScene(s, buildStoryScene('7.3', s)); return; }
    if (s.day === 123 && s.flags.MANGGA_CURI && !done('7.3_wa')) { enqueueScene(s, buildStoryScene('7.3_wa', s)); return; }
    if (s.day === 125 && !done('7.4_a')) { enqueueScene(s, buildStoryScene('7.4_a', s)); return; }
    if (s.day === 128 && !done('7.5')) { enqueueScene(s, buildStoryScene('7.5', s)); return; }
    if (s.day === 131 && !done('7.4_b')) { enqueueScene(s, buildStoryScene('7.4_b', s)); return; }
    if (s.day === 133 && !done('7.4_c')) { enqueueScene(s, buildStoryScene('7.4_c', s)); return; }
    if (s.day === 139 && !done('7.6')) { enqueueScene(s, buildStoryScene('7.6', s)); return; }
    if (s.day === 145 && !done('7.7')) { enqueueScene(s, buildStoryScene('7.7', s)); return; }
    // Bab 8 (Lahiran)
    if (s.day === 148 && !done('8.1')) {
      s.chapter = Math.max(s.chapter, 8);
      enqueueScene(s, buildStoryScene('8.1', s));
      return;
    }
    // Bab 9 (Begadang)
    if (s.day === 152 && !done('9.1')) { s.chapter = Math.max(s.chapter, 9); enqueueScene(s, buildStoryScene('9.1', s)); return; }
    if (s.day === 158 && !done('9.2')) { enqueueScene(s, buildStoryScene('9.2', s)); return; }
    if (s.day === 161 && !done('9.3')) { enqueueScene(s, buildStoryScene('9.3', s)); return; }
    if (s.day === 163 && !done('9.4')) { enqueueScene(s, buildStoryScene('9.4', s)); return; }
    if (s.day === 170 && !done('9.5')) { enqueueScene(s, buildStoryScene('9.5', s)); return; }
  } else if (s.flags.JALUR_BERDUA) {
    // Jalur Berdua (7B–9B)
    if (s.day === 112 && !done('7B')) { s.chapter = Math.max(s.chapter, 7); enqueueScene(s, buildStoryScene('7B', s)); return; }
    if (s.day === 148 && !done('8B')) { s.chapter = Math.max(s.chapter, 8); enqueueScene(s, buildStoryScene('8B', s)); return; }
    if (s.day === 160 && !done('9B')) { s.chapter = Math.max(s.chapter, 9); enqueueScene(s, buildStoryScene('9B', s)); return; }
  }

  // Bab 10 (Pinjam Dulu Seratus)
  if (s.day === 176 && !done('10.1')) { s.chapter = Math.max(s.chapter, 10); enqueueScene(s, buildStoryScene('10.1', s)); return; }
  if (s.day === 183 && !done('10.2')) { enqueueScene(s, buildStoryScene('10.2', s)); return; }
  if (s.day === 189 && !done('10.3')) { enqueueScene(s, buildStoryScene('10.3', s)); return; }
  if (s.day === 194 && !done('10.4')) { enqueueScene(s, buildStoryScene('10.4', s)); return; }
  if (s.day === 196 && !done('10.5')) { enqueueScene(s, buildStoryScene('10.5', s)); return; }

  // Bab 11 (Usaha Keluarga)
  if (s.day === 204 && !done('11.1')) { s.chapter = Math.max(s.chapter, 11); enqueueScene(s, buildStoryScene('11.1', s)); return; }
  if (s.day === 212 && s.flags.PUNYA_WARUNG && !done('11.2')) { enqueueScene(s, buildStoryScene('11.2', s)); return; }
  if (s.day === 225 && s.flags.PUNYA_WARUNG && !done('11.3')) { enqueueScene(s, buildStoryScene('11.3', s)); return; }
  if (s.day === 232 && !done('11.4')) { enqueueScene(s, buildStoryScene('11.4', s)); return; }
  if (s.day === 246 && s.flags.PUNYA_WARUNG && !done('11.5')) { enqueueScene(s, buildStoryScene('11.5', s)); return; }

  // Bab 12 (Semesta Kecil Kita & 3 Endings)
  if (s.day === 251 && !done('12.1')) { s.chapter = Math.max(s.chapter, 12); enqueueScene(s, buildStoryScene('12.1', s)); return; }
  if (s.day === 258 && (s.flags.BAB12_PLAN === 1 || s.flags.BAB12_PLAN === 2) && !done('12.2')) { enqueueScene(s, buildStoryScene('12.2', s)); return; }
  if (s.day === 279 && !done('12.3')) { enqueueScene(s, buildStoryScene('12.3', s)); return; }
  if (s.day === 280 && !done('12.4')) { enqueueScene(s, buildStoryScene('12.4', s)); }
}

interface GameActions {
  startNewGame: (opts: {
    suamiName: string;
    istriName: string;
    activeRole: Role;
    playMode: 'solo' | 'berdua_lokal';
    suamiLook: CharacterLook;
    istriLook: CharacterLook;
  }) => void;
  resetSave: () => void;
  switchActiveRole: () => void;
  setModal: (m: ActiveModal) => void;
  showToast: (text: string, tone?: 'info' | 'good' | 'warn' | 'drama') => void;
  clearToast: () => void;

  // Spotlight tour
  startSpotlight: () => void;
  nextSpotlight: () => void;
  skipSpotlight: () => void;

  // Time & Phase flow
  tickClock: (deltaMinutes: number) => void;
  advancePhase: () => void;
  sleepNextDay: () => void;
  skipToNextStoryDay: () => void;
  startSeason2: () => void;
  setBabyName: (name: string) => void;
  finishBirthBag: (score: number) => void;

  // Scene & Choices
  chooseSceneOption: (optionId: string) => void;

  // Career & Office
  setCvHonesty: (honest: boolean) => void;
  applyJob: (jobId: string) => void;
  completeInterview: (jobId: string, score: number) => void;
  resolveOfficeEvent: (eventIdx: number, choiceIdx: number) => void;
  completeV1WorkShift: () => void;

  // Cooking
  completeCooking: (recipeId: string, stars: 1 | 2 | 3) => void;
  brushTeeth: () => void;

  // Budget & Taxes & PiggyBanks
  payMonthlyBills: () => void;
  depositPiggyBank: (which: 'laut' | 'ps5', amount: number) => void;
  transferMoney: (from: 'bersama' | Role, to: 'bersama' | Role, amount: number) => void;
  clearPurchaseHistory: () => void;
  initFreshWorld: (worldCode: string, role: Role, playerNick: string, partnerNick?: string) => void;
  hydrateFromSharedWorld: (role: Role, playerNick: string, partnerNick?: string) => void;

  // WA Sunny
  sendWaMessage: (text: string, channel: 'warga' | 'pasangan' | 'japri', japriNpcId?: string, sticker?: string) => void;
  mergeSharedWaMessages: (incoming: WaMessage[]) => void;
  toggleWaMute: () => void;
  markWaRead: () => void;

  // Missions & Mailbox
  syncRoleMissions: (role: Role) => void;
  doRoleMissionAction: (missionId: string) => void;
  completeV1NpcDialog: (npcId: string) => void;
  completeV1Cooking: () => void;
  completeV1FridgeCheck: () => void;
  completeChoreMission: (missionId: string) => void;
  claimMission: (missionId: string, dualClaim?: boolean) => void;
  collectMailbox: (mailId: string) => void;

  // Furniture [PILIH: BERDUA]
  proposeFurniture: (furnitureId: string, note: string) => void;
  respondFurnitureProposal: (approve: boolean) => void;

  // NPC & Weekend
  visitNpc: (npcId: string, choiceIdx: number) => void;
  doWeekendActivity: (activityId: string) => void;
  preparePromisedSurprise: () => void;
}

export type GameStore = SaveState & GameActions;

export const useGameStore = create<GameStore>((set, get) => ({
  ...loadSaved(),

  showToast: (text, tone = 'info') => {
    set({ toast: { id: ++toastSeq, text, tone } });
  },
  clearToast: () => set({ toast: null }),

  setModal: (m) => {
    set((prev) => {
      const next = { ...prev, activeModal: m };
      if (m === 'phone') next.waUnread = 0;
      return next;
    });
  },

  switchActiveRole: () => {
    set((prev) => {
      const nextRole: Role = prev.activeRole === 'suami' ? 'istri' : 'suami';
      const next = {
        ...prev,
        activeRole: nextRole,
        toast: {
          id: ++toastSeq,
          text: `Sekarang bermain sebagai ${nextRole === 'suami' ? prev.suami.name + ' (Suami)' : prev.istri.name + ' (Istri)'}`,
          tone: 'info' as const,
        },
      };
      persist(next);
      return next;
    });
  },

  startNewGame: ({ suamiName, istriName, activeRole, playMode, suamiLook, istriLook }) => {
    const fresh = makeFreshState(
      suamiName.trim() || 'Arga',
      istriName.trim() || 'Dinda',
      activeRole,
      playMode,
      suamiLook,
      istriLook
    );
    fresh.started = true;
    scheduleDayStoryScenes(fresh);
    persist(fresh);
    set(fresh);
  },

  resetSave: () => {
    try {
      localStorage.removeItem(PREFS_KEY);
    } catch {
      // ignore
    }
    const snap = getV1WorldSnapshot();
    const cur = get();
    if (snap && snap.code) {
      get().hydrateFromSharedWorld(cur.activeRole, cur[cur.activeRole].name);
      set({ toast: { id: ++toastSeq, text: 'Preferensi perangkat direset. Data dunia bersama tetap aman!', tone: 'good' } });
    } else {
      set({ spotlightDone: false, spotlightStep: -1, toast: { id: ++toastSeq, text: 'Preferensi perangkat direset.', tone: 'good' } });
    }
  },

  startSpotlight: () => set({ spotlightStep: 0, activeModal: null }),
  nextSpotlight: () =>
    set((prev) => {
      const nextStep = prev.spotlightStep + 1;
      if (nextStep >= 5) {
        const doneState = { ...prev, spotlightStep: -1, spotlightDone: true };
        persist(doneState);
        return doneState;
      }
      return { ...prev, spotlightStep: nextStep };
    }),
  skipSpotlight: () =>
    set((prev) => {
      const doneState = { ...prev, spotlightStep: -1, spotlightDone: true };
      persist(doneState);
      return doneState;
    }),

  tickClock: (deltaMinutes) => {
    const s = get();
    if (!s.started || s.activeScene || s.activeModal || s.spotlightStep >= 0) return;
    const nextMin = Math.min(1380, s.clockMinutes + deltaMinutes);
    let phase: DayPhase = s.phase;
    if (nextMin < 420) phase = 'pagi';
    else if (nextMin < 480) phase = 'berangkat';
    else if (nextMin < 960) phase = 'kerja';
    else if (nextMin < 1020) phase = 'pulang';
    else if (nextMin < 1260) phase = 'sore';
    else phase = 'malam';
    set({ clockMinutes: nextMin, phase });
  },

  advancePhase: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const cal = getCalendarInfo(s.day);

      // Day 1 special story sequence across phases
      if (s.day === 1) {
        if (!s.completedSceneIds.includes('1.1')) {
          enqueueScene(s, buildStoryScene('1.1', s));
        } else if (!s.completedSceneIds.includes('1.2')) {
          s.clockMinutes = 600;
          s.phase = 'kerja';
          enqueueScene(s, buildStoryScene('1.2', s));
        } else if (!s.completedSceneIds.includes('1.3')) {
          s.clockMinutes = 780;
          s.phase = 'kerja';
          enqueueScene(s, buildStoryScene('1.3', s));
        } else if (!s.completedSceneIds.includes('1.4')) {
          s.clockMinutes = 960;
          s.phase = 'pulang';
          enqueueScene(s, buildStoryScene('1.4', s));
        } else if (!s.completedSceneIds.includes('1.5')) {
          s.clockMinutes = 1260;
          s.phase = 'malam';
          enqueueScene(s, buildStoryScene('1.5', s));
        } else {
          // Day 1 main story completed — mark Day 1 main work mission done so player can sleep
          bumpMission(s, (id) => id.startsWith('d_tepat_'));
          persist(s);
          return s;
        }
        persist(s);
        return s;
      }

      if (s.phase === 'pagi') {
        bumpMission(s, (id) => id.startsWith('d_sarapan_'));
        if (cal.isWeekend) {
          s.phase = 'kerja';
          s.clockMinutes = 540; // 09.00 weekend
          s.toast = { id: ++toastSeq, text: 'Hari libur! Pilih aktivitas akhir pekan atau sapa tetangga.', tone: 'good' };
        } else {
          s.phase = 'berangkat';
          s.clockMinutes = 435; // 07.15
          // Transport cost (anti-macet if money < 7.000)
          const hasAnyJob = Boolean(s.suami.career.jobId || s.istri.career.jobId);
          if (hasAnyJob && s.day >= 8) {
            if (s.money >= 7000) {
              addLedger(s, 'Transport berangkat kerja berdua', -7000, 'transport');
            } else {
              modEmotions(s.suami, { lelah: 10 });
              modEmotions(s.istri, { lelah: 10 });
              s.toast = {
                id: ++toastSeq,
                text: 'Uang menipis! Berangkat jalan kaki & nebeng Raka (LELAH +10, gratis).',
                tone: 'warn',
              };
            }
          }
          // Random commute flavor
          if (s.weather === 'hujan') {
            modEmotions(s[s.activeRole], { lelah: 4 });
          }
          // Walk the 3D character outside toward their real destination!
          const myJobId = s[s.activeRole].career.jobId;
          const jobMeta = myJobId ? JOB_TO_V1_SHIFT[myJobId] : null;
          if (jobMeta) {
            const walked = walkToV1Npc(jobMeta.bossNpc);
            s.toast = {
              id: ++toastSeq,
              text: walked
                ? `🚶 Berangkat ke ${jobMeta.placeLabel}! Karakter berjalan keluar rumah…`
                : `Menuju ${jobMeta.placeLabel}. Tekan Lanjut untuk mulai kerja.`,
              tone: 'good',
            };
          } else if (s.day >= 3 && s.day <= 7) {
            const walked = walkToV1Npc('raka');
            s.toast = {
              id: ++toastSeq,
              text: walked
                ? '🚶 Berjalan ke Kantor Desa untuk melamar kerja / interview…'
                : 'Waktunya melamar kerja! Tekan Lanjut untuk buka Karier.',
              tone: 'info',
            };
          } else {
            const walked = walkToV1Npc('sari');
            s.toast = {
              id: ++toastSeq,
              text: walked
                ? '🚶 Keluar rumah menyapa warga & keliling Desa Sunnyvale…'
                : 'Selamat pagi! Keliling desa atau lanjutkan aktivitas harianmu.',
              tone: 'good',
            };
          }
        }
      } else if (s.phase === 'berangkat') {
        s.phase = 'kerja';
        s.clockMinutes = 510; // 08.30
        const hasJob = Boolean(s.suami.career.jobId || s.istri.career.jobId);
        if (hasJob && s.day >= 8 && !s.workedToday) {
          s.officeEventsRemaining = 3;
          s.officeMoodToday = 'biasa';
          s.officeSummaryToday = 'Sedang menjalani jam kerja';
          s.activeModal = 'career';
        } else if (s.day >= 3 && s.day <= 7 && (!s.suami.career.jobId || !s.istri.career.jobId)) {
          s.activeModal = 'career';
          s.toast = { id: ++toastSeq, text: 'Buka menu Karier untuk kirim CV atau jalani interview!', tone: 'info' };
        } else {
          // Stay in siang/kerja (11:00) instead of teleporting straight to sore!
          s.clockMinutes = 660;
          s.toast = {
            id: ++toastSeq,
            text: hasJob && s.day < 8
              ? '☀️ Siang di Sunnyvale! Hari pertama masuk kerja mulai Hari 8 — jelajahi desa atau selesaikan misi.'
              : '☀️ Siang di Sunnyvale! Selesaikan misi harian, jalan-jalan di desa, atau tekan Lanjut saat siap pulang.',
            tone: 'info',
          };
        }
      } else if (s.phase === 'kerja') {
        if (!cal.isWeekend && (s.suami.career.jobId || s.istri.career.jobId) && s.day >= 8 && !s.workedToday) {
          s.officeEventsRemaining = Math.max(1, s.officeEventsRemaining || 3);
          s.activeModal = 'career';
        } else {
          s.phase = 'pulang';
          s.clockMinutes = 980; // 16.20
          const walkedHome = walkToV1Place('rumah');
          s.toast = {
            id: ++toastSeq,
            text: walkedHome
              ? '🏠 Waktunya pulang! Karakter berjalan kembali ke rumah…'
              : '🏠 Jam pulang tiba! Saatnya pulang dan bersantai di rumah.',
            tone: 'good',
          };
        }
      } else if (s.phase === 'pulang') {
        s.phase = 'sore';
        s.clockMinutes = 1040; // 17.20
        if (!cal.isWeekend && (s.day < 8 || !s[s.activeRole].career.jobId)) {
          bumpMission(s, (id) => id.startsWith('d_tepat_'));
        }
        if (!cal.isWeekend && s.workedToday && !s.afterWorkDoneToday && !s.activeScene) {
          s.afterWorkDoneToday = true;
          enqueueScene(s, pickAfterWorkScene(s));
        } else {
          maybeTriggerEventCard(s);
        }
      } else if (s.phase === 'sore') {
        s.phase = 'malam';
        s.clockMinutes = 1260; // 21.00
        triggerEmotionDramaIfNeeded(s);
        if (!s.activeScene) maybeTriggerEventCard(s);
      }

      persist(s);
      return s;
    });
  },

  sleepNextDay: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);

      // Strict mission & story gate before sleeping
      const block = getSleepBlockInfo(s);
      if (block) {
        s.toast = { id: ++toastSeq, text: block.reason, tone: 'warn' };
        return s;
      }

      // Move unclaimed daily missions to Mailbox so nothing is lost!
      for (const m of s.missions) {
        if (m.scope === 'harian' && m.progress >= m.target && !m.claimed) {
          s.mailbox = [
            {
              id: `mail_${m.id}`,
              day: s.day,
              title: `Hadiah Misi: ${m.title}`,
              desc: 'Dikirim otomatis ke Kotak Surat karena belum sempat diklaim.',
              coins: m.rewardCoins,
              money: m.rewardMoney,
              collected: false,
            },
            ...s.mailbox,
          ];
        }
      }

      // Daily food cost + Anti-Macet Rantang Bu Sari!
      let foodCost = s.house.stove ? 15000 : 25000;
      if (s.house.yard === 'kebun') foodCost = Math.max(10000, foodCost - 1000);
      if (s.money < 25000 && s.day < 26) {
        s.rantangCount += 1;
        pushWa(s, {
          sender: 'Bu Sari',
          senderId: 'sari',
          text: 'Punten Neng, Aa, Ibu anter rantang sayur bening sama tempe goreng ya. Jangan sungkan, dimakan hangat-hangat!',
          channel: 'warga',
        });
        s.toast = { id: ++toastSeq, text: 'Uang tipis! Bu Sari mengantar rantang makan gratis.', tone: 'good' };
      } else if (s.money >= foodCost) {
        addLedger(s, s.house.stove ? 'Belanja bahan masak harian' : 'Makan di luar berdua', -foodCost, 'makan');
      } else {
        s.rantangCount += 1;
        s.toast = { id: ++toastSeq, text: 'Bu Sari mengantar rantang hangat biar kalian tetap makan!', tone: 'good' };
      }

      // Promised birthday surprise check (Card 17 option 3)
      if (s.flags.JANJI_KEJUTAN_BESOK === s.day) {
        modEmotions(s.istri, { kesal: 25 }, 'lupa menepati janji kejutan ulang tahun', s.kesalReasons);
        s.flags.JANJI_KEJUTAN_BESOK = 0;
        s.toast = { id: ++toastSeq, text: 'Aduh! Lupa menyiapkan kejutan ulang tahun yang dijanjikan kemarin (KESAL +25)!', tone: 'drama' };
      }

      // Advance Day!
      s.day += 1;
      s.phase = 'pagi';
      s.clockMinutes = 330; // 05.30
      s.workedToday = false;
      s.cookedToday = false;
      s.afterWorkDoneToday = false;
      s.weekendActivityDoneToday = false;
      s.suami.brushedTeethToday = false;
      s.istri.brushedTeethToday = false;
      s.suami.career.applicationsToday = 0;
      s.istri.career.applicationsToday = 0;

      // Weather roll
      const r = Math.random();
      s.weather = r < 0.58 ? 'cerah' : r < 0.82 ? 'mendung' : 'hujan';

      // Sleep recovery & bed/yard passive effects
      const bedLelah = s.house.bed === 'lipat' ? 5 : s.house.bed === 'baru' ? -15 : -10;
      const sofaBonus = s.house.furnitureOwned.includes('sofa_awan') ? -2 : 0;
      const yardLelah = s.house.yard === 'teras' ? -2 : 0;
      const yardRindu = s.house.yard === 'taman' ? -2 : 0;

      modEmotions(s.suami, { lelah: bedLelah + sofaBonus + yardLelah, rindu: 2 + yardRindu });
      modEmotions(s.istri, { lelah: bedLelah + sofaBonus + yardLelah, rindu: 2 + yardRindu });

      const cal = getCalendarInfo(s.day);

      // Season 2 nightly rules: Baby night shift fatigue (Bab 9+)
      if (s.flags.PUNYA_BAYI && s.day >= 150 && s.day <= 175) {
        const sched = s.flags.BAYI_BAGI_JADWAL || '';
        if (sched === 'bagi') {
          modEmotions(s.suami, { lelah: 3 });
          modEmotions(s.istri, { lelah: 3 });
        } else if (sched === 'istri') {
          modEmotions(s.istri, { lelah: 10 });
        } else if (sched === 'suami') {
          modEmotions(s.suami, { lelah: 10 });
        } else {
          modEmotions(s.suami, { lelah: 5 });
          modEmotions(s.istri, { lelah: 5 });
        }
      }

      // Weekly mission refresh (every Senin) + Bab 11 Warung weekly profits
      const keepMissions = s.missions.filter((m) => m.scope !== 'harian');
      let updatedMissions = [...createDailyMissions(s.day, s.activeRole), ...keepMissions];
      if (cal.dowIdx === 0 && s.day > 1) {
        if (s.flags.PUNYA_WARUNG && s.day >= 212) {
          let profit =
            s.flags.WARUNG_TYPE === 'ratna'
              ? 75000
              : s.flags.WARUNG_PLAN === 'resign'
              ? 350000
              : s.flags.WARUNG_PLAN === 'asep'
              ? 200000
              : 150000;
          if (s.flags.WARUNG_UTANG_RULE) profit = Math.round(profit * 1.1);
          addLedger(s, 'Laba mingguan usaha keluarga', profit, 'gaji');
          if (s.flags.WARUNG_PLAN === 'weekend') {
            modEmotions(s.suami, { lelah: 10 });
            modEmotions(s.istri, { lelah: 10 });
          }
        }
        // Send unclaimed weekly rewards to mailbox
        for (const m of keepMissions.filter((x) => x.scope === 'mingguan' && x.progress >= x.target && !x.claimed)) {
          s.mailbox = [
            {
              id: `mail_${m.id}`,
              day: s.day,
              title: `Hadiah Mingguan: ${m.title}`,
              desc: 'Hadiah mingguan yang belum diklaim dikirim ke Kotak Surat.',
              coins: m.rewardCoins,
              money: m.rewardMoney,
              recipeId: m.rewardRecipeId,
              collected: false,
            },
            ...s.mailbox,
          ];
        }
        const weekNum = Math.floor((s.day - 1) / 7) + 1;
        updatedMissions = [
          ...updatedMissions.filter((m) => m.scope !== 'mingguan'),
          ...createWeeklyMissions(weekNum, s.activeRole),
        ];
      }

      // Monthly refresh on Day 29, 57, 85...
      if (cal.isBillDay) {
        s.monthlyCardCostSpent = 0;
        s.monthlyMissionMoneyEarned = 0;
        if (s.flags.PUNYA_BAYI && s.day >= 150) {
          addLedger(s, 'Popok & susu bulanan si kecil', -Math.min(s.money, 300000), 'tagihan');
        }
        if (s.flags.KUCING_CICILAN && s.day >= 160) {
          addLedger(s, 'Pakan bulanan Cicilan si kucing', -Math.min(s.money, 50000), 'tagihan');
        }
        if (s.day > 29) {
          s.billsDueNow = true;
          pushWa(s, {
            sender: 'Bu Ratna',
            senderId: 'ratna',
            text: `Pengingat bulan ke-${cal.month}: Tagihan listrik, air, iuran (Rp125.000) & arisan/orang tua (Rp250.000) sudah jatuh tempo di Buku Kas ya!`,
            channel: 'warga',
          });
        }
        updatedMissions = [
          ...updatedMissions.filter((m) => m.scope !== 'bulanan'),
          ...createMonthlyMissions(cal.month, s.activeRole),
        ];
      }
      s.missions = updatedMissions;

      // Payday on Day 26, 54, 82...
      if (cal.isPayday) {
        const roles: Role[] = ['suami', 'istri'];
        let totalNet = 0;
        for (const role of roles) {
          const ch = s[role];
          if (!ch.career.jobId || ch.career.resigned) continue;
          const fullPay = getRankSalary(ch.career.baseSalary, ch.career.rank);
          const worked = Math.max(1, ch.career.daysWorkedThisMonth || (s.day === 26 ? 14 : 20));
          const basePay = s.day === 26 ? Math.round((fullPay * Math.min(20, worked)) / 20) : fullPay;
          const overtime = ch.career.overtimeBonusThisMonth;
          const lateDed = ch.career.lateCountThisMonth * 15000;
          const net = Math.max(100000, basePay + overtime - lateDed);
          totalNet += net;
          const slip: PaySlip = {
            month: cal.month,
            day: s.day,
            role,
            name: ch.name,
            company: ch.career.companyName,
            rank: ch.career.rank,
            daysWorked: worked,
            basePay,
            overtime,
            lateDeduction: lateDed,
            netPay: net,
          };
          s.paySlips = [slip, ...s.paySlips];
          ch.personalMoney = (ch.personalMoney ?? 0) + net;
          s.ledger = [
            {
              id: `tx_pay_${s.day}_${role}_${Date.now()}`,
              day: s.day,
              label: `Gaji ${ch.name} → Dompet ${role === 'suami' ? 'Suami' : 'Istri'} (${ch.career.companyName})`,
              amount: net,
              category: 'gaji' as const,
            },
            ...s.ledger,
          ].slice(0, 120);

          // Reset monthly counters & check promotion
          ch.career.daysWorkedThisMonth = 0;
          ch.career.overtimeBonusThisMonth = 0;
          ch.career.lateCountThisMonth = 0;
          if (ch.career.daysWorkedTotal >= 14) ch.career.probationDone = true;
          if (ch.career.rank === 'Staf' && ch.career.daysWorkedTotal >= 20 && ch.career.performanceScore >= 15) {
            ch.career.rank = 'Senior';
            pushWa(s, {
              sender: ch.career.companyName,
              senderId: 'system',
              text: `Selamat! ${ch.name} resmi naik jabatan menjadi Senior (Gaji Rp1.500.000/bulan)!`,
              isSystem: true,
              channel: 'pasangan',
            });
          } else if (ch.career.rank === 'Senior' && ch.career.daysWorkedTotal >= 45 && ch.career.performanceScore >= 35) {
            ch.career.rank = 'Supervisor';
            pushWa(s, {
              sender: ch.career.companyName,
              senderId: 'system',
              text: `Luar biasa! ${ch.name} naik jabatan menjadi Supervisor (Gaji Rp1.800.000/bulan)!`,
              isSystem: true,
              channel: 'pasangan',
            });
          }
        }
        if (totalNet > 0) {
          s.toast = { id: ++toastSeq, text: `Hore Gajian! Total masuk ${formatRp(totalNet)} (cek Slip Gaji di HP).`, tone: 'good' };
        }
      }

      // Ambient WA group flavor every couple of days
      if (s.day > 2 && s.day % 3 === 0) {
        const ambientChats = [
          { sender: 'Bu Ratna', senderId: 'ratna', text: 'Mohon yang punya catatan utang di toko segera diselesaikan 🙏', readBy: 9 },
          { sender: 'Bu Mimin', senderId: 'mimin', text: 'Kok sepi banget grupnya abis Bu Ratna chat 😁' },
          { sender: 'Pak Budi', senderId: 'budi', text: 'Pagi warga! Yang mau bibit cabai mampir ke kebun ya.' },
          { sender: 'Kak Maya', senderId: 'maya', text: 'Hari ini di Kafe Maya ada kopi susu gula aren segar ☕' },
          { sender: 'Raka', senderId: 'raka', text: 'Semangat cari cuan semuanya, jangan lupa makan siang!' },
        ];
        const pick = ambientChats[s.day % ambientChats.length];
        pushWa(s, { ...pick, channel: 'warga' });
      }

      // Schedule story scenes for the new day
      scheduleDayStoryScenes(s);

      // Day 5 interview reminder
      if (s.day === 5 && (s.suami.career.pendingInterviewJobId || s.istri.career.pendingInterviewJobId)) {
        s.toast = { id: ++toastSeq, text: 'Hari ini jadwal Interview kerja! Buka menu Karier sekarang.', tone: 'good' };
      }

      persist(s);
      return s;
    });
  },

  skipToNextStoryDay: () => {
    get().showToast(
      'Tidak bisa melewati hari. Selesaikan misi hari ini & tidur untuk lanjut cerita!',
      'warn'
    );
  },

  startSeason2: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      s.season = 2;
      s.season1Completed = true;
      s.chapter = 7;
      s.day = Math.max(s.day, 105);
      s.phase = 'malam';
      s.clockMinutes = 1260;
      s.activeModal = null;
      s.freePlay = false;
      enqueueScene(s, buildStoryScene('7.0', s));
      persist(s);
      return s;
    });
  },

  setBabyName: (name) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      s.flags.BABY_NAME = name.trim() || 'Nara';
      s.activeModal = null;
      s.toast = { id: ++toastSeq, text: `Nama si kecil disepakati: ${s.flags.BABY_NAME}! ❤️`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  finishBirthBag: (score) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      s.flags.SIAP_LAHIRAN = score;
      s.activeModal = null;
      s.loveCoins += 15;
      s.toast = {
        id: ++toastSeq,
        text: `Tas Lahiran siap (Skor penting: ${score}/4)! Hadiah Akhir Bab 7: Boks Bayi + 15 Koin Cinta!`,
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  chooseSceneOption: (optionId) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const scene = s.activeScene;
      if (!scene) return prev;

      const opt = scene.choices.length > 0 ? scene.choices.find((c) => c.id === optionId) : undefined;
      if (scene.choices.length > 0 && !opt) return prev;
      if (opt?.cost && s.money < opt.cost) {
        s.toast = { id: ++toastSeq, text: 'Uang belum cukup untuk pilihan ini.', tone: 'warn' };
        return s;
      }

      // Mark completed if story scene
      if (scene.kind === 'story' && !s.completedSceneIds.includes(scene.id)) {
        s.completedSceneIds = [...s.completedSceneIds, scene.id];
      }
      bumpMission(s, (id) => id.startsWith('m_harmonis_'));

      // Track monthly card [BIAYA] spend
      const cardDef = scene.cardId ? EVENT_CARDS_SEASON_1.find((c) => c.id === scene.cardId) : undefined;
      if (cardDef?.isCost && opt?.cost) {
        s.monthlyCardCostSpent += opt.cost;
      }

      // Clear active scene before potential follow-ups
      s.activeScene = null;
      if (opt?.toastNote) {
        s.toast = {
          id: ++toastSeq,
          text: opt.toastNote,
          tone: opt.isMajorMemory ? 'info' : 'good',
        };
      }

      // ===== HANDLE STORY SCENES =====
      if (scene.kind === 'story') {
        switch (scene.id) {
          case '1.1':
            s.house.doorOpened = true;
            if (optionId === '1') {
              modEmotions(s.suami, { lelah: 5 });
              modEmotions(s.istri, { rindu: -5 });
            } else if (optionId === '2') {
              modEmotions(s.istri, { percaya: 3 });
            } else {
              s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) + 5);
            }
            s.spotlightDone = true;
            s.spotlightStep = -1;
            break;

          case '1.2':
            addLedger(s, 'Amplop kondangan tamu', 300000, 'hadiah');
            if (optionId === '1') {
              modEmotions(s.istri, { percaya: 5 });
            } else {
              addLedger(s, 'Amplop Mamah disimpan diam-diam', -100000, 'kejadian');
              s.flags.RAHASIA_AMPLOP = true;
            }
            break;

          case '1.3':
            if (optionId === '1') {
              addLedger(s, 'Beli Kasur Lipat', -150000, 'belanja');
              s.house.bed = 'lipat';
            } else if (optionId === '2') {
              addLedger(s, 'Beli Springbed Bekas Raka', -300000, 'belanja');
              s.house.bed = 'bekas_raka';
            } else {
              addLedger(s, 'Beli Springbed Baru', -450000, 'belanja');
              s.house.bed = 'baru';
              modEmotions(s.suami, { lelah: -10 });
              modEmotions(s.istri, { lelah: -10 });
            }
            break;

          case '1.4':
            s.house.weddingPhoto = true;
            if (optionId === '1') {
              s.house.weddingPhotoStraight = true;
              s.flags.FOTO_MIRING_IYA = true;
              modEmotions(s.istri, { kesal: -5 });
            } else {
              s.house.weddingPhotoStraight = false;
              modEmotions(s.istri, { kesal: 5 }, 'mengukur foto nikah pakai penggaris', s.kesalReasons);
            }
            break;

          case '1.5':
            bumpMission(s, (id) => id.startsWith('d_tepat_'));
            if (optionId === '1') {
              modEmotions(s.istri, { percaya: 5 });
              s.flags.BUKU_KAS_OPEN = true;
            } else if (optionId === '2') {
              modEmotions(s.istri, { rindu: -5 });
              s.flags.TENANG_ADA_AA = true;
            } else {
              modEmotions(s.istri, { kesal: 5 }, 'pura-pura tidur saat diajak bahas keuangan', s.kesalReasons);
            }
            s.toast = { id: ++toastSeq, text: 'Malam pertama selesai! Selesaikan misi harian lalu Tidur ke Hari 2.', tone: 'good' };
            break;

          case '1.6':
            pushWa(s, { sender: 'Pak Budi', senderId: 'budi', text: 'Wilujeng sumping warga baru 🙏', channel: 'warga' });
            pushWa(s, { sender: 'Bu Sari', senderId: 'sari', text: 'Kalau butuh apa-apa ketuk aja ya, Neng, Aa', channel: 'warga' });
            pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Pengantin baru ya? Semalem lampunya nyala sampe jam 1 😁', channel: 'warga' });
            pushWa(s, { sender: 'Bu Ratna', senderId: 'ratna', text: 'Bu Mimin... 🤦‍♀️', channel: 'warga' });
            pushWa(s, { sender: 'Raka', senderId: 'raka', text: 'Selamat datang bro, siap-siap aja grupnya rame', channel: 'warga' });
            if (optionId === '1') {
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 5);
              pushWa(s, { sender: s.istri.name, senderId: 'player', text: 'Terima kasih banyak Bapak Ibu semua, mohon bimbingannya 🙏', isPlayer: true, channel: 'warga' });
            } else if (optionId === '2') {
              s.npcRelations.mimin = clamp((s.npcRelations.mimin ?? 20) + 5);
              pushWa(s, { sender: s.istri.name, senderId: 'player', text: '🙈 Stiker malu', sticker: '🙈', isPlayer: true, channel: 'warga' });
            } else {
              s.waMuted = true;
              s.flags.KAFE_MAYA_INFO_MISSED = true;
            }
            // Akhir Bab 1 rewards!
            s.loveCoins += 10;
            s.chapter = 2;
            s.toast = { id: ++toastSeq, text: 'Bab 1 Selesai! Hadiah: Foto Nikah & +10 Koin Cinta!', tone: 'good' };
            break;

          case '2.1':
            s.suami.career.cvHonest = optionId === '1';
            s.istri.career.cvHonest = optionId === '1';
            s.activeModal = 'career';
            s.toast = { id: ++toastSeq, text: 'CV siap! Kirim lamaran ke maksimal 3 tempat di menu Karier.', tone: 'good' };
            break;

          case '2.2':
            if (optionId === '1') modEmotions(s.suami, { percaya: 5 });
            else if (optionId === '2') modEmotions(s.suami, { rindu: -5 });
            else {
              modEmotions(s.suami, { kesal: 5 }, 'debat setelah telepon Mamah', s.kesalReasons);
              modEmotions(s.istri, { kesal: 5 }, 'merasa tidak dibela di depan Mamah', s.kesalReasons);
            }
            if (!s.completedSceneIds.includes('2.3')) {
              enqueueScene(s, buildStoryScene('2.3', s));
            }
            break;

          case '2.3':
            if (optionId === '1') {
              modEmotions(s.suami, { rindu: -5 });
              modEmotions(s.istri, { rindu: -5 });
            } else if (optionId === '2') {
              s.suami.career.interviewBonus += 1;
              s.istri.career.interviewBonus += 1;
            } else {
              modEmotions(s.suami, { kesal: 10 }, 'disalahkan saat lamaran ditolak', s.kesalReasons);
            }
            break;

          case '2.5': {
            const both = Boolean(s.suami.career.jobId && s.istri.career.jobId);
            if (!both) {
              // Raka anti-macet referral!
              const fallback = WORKPLACE_MAP.kafe_maya;
              if (!s.suami.career.jobId) {
                s.suami.career = { ...s.suami.career, jobId: fallback.id, jobName: fallback.position, companyName: fallback.company, baseSalary: fallback.salary, startDay: 8 };
              }
              if (!s.istri.career.jobId) {
                const f2 = WORKPLACE_MAP.toko_nina;
                s.istri.career = { ...s.istri.career, jobId: f2.id, jobName: f2.position, companyName: f2.company, baseSalary: f2.salary, startDay: 8 };
              }
              if (optionId === '1') {
                modEmotions(s.suami, { percaya: 5 });
                modEmotions(s.istri, { percaya: 5 });
              } else if (optionId === '2') {
                modEmotions(s.suami, { kesal: 5 }, 'memendam rasa minder soal kerja', s.kesalReasons);
              }
            } else {
              pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Itu yang teriak-teriak bahagia rumah nomor berapa ya? 😁', channel: 'warga' });
            }
            break;
          }

          case '2.6':
            if (optionId === '1') {
              modEmotions(s.suami, { rindu: -10 });
              modEmotions(s.istri, { rindu: -10 });
            } else {
              s.suami.career.performanceScore += 3;
              s.istri.career.performanceScore += 3;
            }
            addLedger(s, 'Hadiah Akhir Bab 2: Karier Terbuka', 25000, 'hadiah');
            s.chapter = 3;
            s.toast = { id: ++toastSeq, text: 'Bab 2 Selesai! +Rp25.000 & menu Karier resmi terbuka!', tone: 'good' };
            break;

          case 'J1':
            if (optionId === '1') {
              modEmotions(s.suami, { rindu: -10 });
              modEmotions(s.istri, { rindu: -10 });
            } else if (optionId === '2') {
              addLedger(s, 'Nasi padang bekal tertukar', -20000, 'makan');
              modEmotions(s.suami, { percaya: 5 });
            } else {
              modEmotions(s.suami, { kesal: 5 }, 'saling bercanda soal bekal tertukar', s.kesalReasons);
            }
            break;

          case 'J2':
            if (optionId === '1') {
              modEmotions(s.suami, { rindu: -10 });
              modEmotions(s.istri, { rindu: -10 });
            } else if (optionId === '2') {
              addLedger(s, 'Bonus lembur', 45000, 'gaji');
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { lelah: 5 });
            } else {
              addLedger(s, 'Bonus lembur', 45000, 'gaji');
              modEmotions(s.suami, { kesal: 12 }, 'lembur tanpa kabar saat janji makan', s.kesalReasons);
            }
            break;

          case 'J3':
            if (optionId === '1') {
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { percaya: 5 });
            } else if (optionId === '2') {
              modEmotions(s.suami, { rindu: -10 });
            } else {
              addLedger(s, 'Beli tahu bulat malam', -10000, 'makan');
              modEmotions(s.suami, { rindu: -5 });
              modEmotions(s.istri, { rindu: -5 });
            }
            break;

          case 'C1':
            s.flags.AMPLOP_CLUE_1 = true;
            if (optionId === '1') {
              modEmotions(s.istri, { percaya: -3 });
            } else if (optionId === '2') {
              modEmotions(s.istri, { percaya: -5 });
            }
            break;

          case 'J4':
            if (optionId === '1') {
              modEmotions(s.suami, { percaya: 10 });
              modEmotions(s.istri, { percaya: 10 });
            } else if (optionId === '2') {
              addLedger(s, 'Martabak semangati pasangan', -25000, 'makan');
              modEmotions(s.suami, { rindu: -10 });
            } else {
              modEmotions(s.suami, { kesal: 5 }, 'merasa kurang terbuka soal prestasi kerja', s.kesalReasons);
              modEmotions(s.istri, { kesal: 5 }, 'menahan kabar gembira agar suami tidak minder', s.kesalReasons);
            }
            break;

          case 'J5':
            if (optionId === '1') {
              modEmotions(s.istri, { percaya: 10, lelah: -15 });
              modEmotions(s.suami, { lelah: 5 });
            } else if (optionId === '2') {
              addLedger(s, 'Bubur ayam untuk istri sakit', -18000, 'makan');
              modEmotions(s.istri, { lelah: -20 });
            } else {
              s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 5);
              modEmotions(s.istri, { lelah: -15 });
            }
            break;

          case 'J6':
            if (optionId === '1') {
              modEmotions(s.istri, { rindu: -12 });
            } else if (optionId === '2') {
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { percaya: 5 });
            } else {
              modEmotions(s.istri, { rindu: 5 });
            }
            break;

          case 'C2':
            s.flags.AMPLOP_CLUE_2 = true;
            if (optionId === '2' || optionId === '3') {
              modEmotions(s.istri, { percaya: -5 });
            }
            break;

          case 'J7':
            s.flags.J7_PROMISE =
              optionId === '1' ? 'laut_dulu' : optionId === '2' ? 'dua_celengan' : 'jangan_rahasia';
            if (optionId === '2') {
              modEmotions(s.suami, { percaya: 3 });
              modEmotions(s.istri, { percaya: 3 });
            }
            break;

          case '3.1':
            if (optionId === '1') {
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { percaya: 5 });
              s.flags.DISKON_KOMPOR = true;
            } else if (optionId === '2') {
              addLedger(s, 'Makan enak rayakan gaji pertama', -75000, 'makan');
              modEmotions(s.suami, { rindu: -10 });
              modEmotions(s.istri, { rindu: -10 });
            } else {
              modEmotions(s.suami, { percaya: -5 });
              modEmotions(s.istri, { percaya: -5 });
            }
            break;

          case '3.2': {
            const targetCost = optionId === '2' ? 350000 : s.flags.DISKON_KOMPOR ? 425000 : 450000;
            const payCost = optionId === '3' ? Math.min(s.money, 100000) : Math.min(s.money, targetCost);
            if (payCost > 0) {
              addLedger(
                s,
                optionId === '3'
                  ? 'DP Kompor & Gas (cicil Bu Ratna)'
                  : optionId === '2'
                  ? 'Beli Kompor & Gas (panci menyusul)'
                  : 'Beli Kompor, Gas, Panci, Wajan & Cobek',
                -payCost,
                'belanja'
              );
            }
            s.house.stove = true;
            s.house.houseTier = Math.max(s.house.houseTier, 1);
            if (!s.unlockedRecipes.includes('sayur_asem')) s.unlockedRecipes = [...s.unlockedRecipes, 'sayur_asem'];
            s.storyCookRecipeId = 'sayur_asem';
            s.storyCookContext = 'bab3_perdana';
            s.activeModal = 'cooking';
            break;
          }

          case '3.3_b1':
            if (optionId === '1') modEmotions(s.istri, { percaya: 5 });
            else if (optionId === '2') modEmotions(s.istri, { kesal: 5 }, 'ketahuan bohong soal rasa sayur asem', s.kesalReasons);
            else {
              addLedger(s, 'Beli bakso pengganti sayur asem', -25000, 'makan');
              modEmotions(s.istri, { kesal: 10 }, 'mengajak beli bakso saat masakan perdana', s.kesalReasons);
            }
            break;

          case '3.4':
            if (optionId === '3') {
              const partial = Math.min(s.money, 125000);
              if (partial > 0) addLedger(s, 'Bayar tagihan wajib seadanya', -partial, 'tagihan');
            } else if (optionId === '2') {
              addLedger(s, 'Kondangan sepupu', -100000, 'tagihan');
              addLedger(s, 'Listrik, air & iuran desa', -125000, 'tagihan');
            } else {
              addLedger(s, 'Arisan & kiriman orang tua', -250000, 'tagihan');
              addLedger(s, 'Kondangan sepupu', -100000, 'tagihan');
              addLedger(s, 'Listrik, air & iuran desa', -125000, 'tagihan');
            }
            s.billsPaidMonth = getCalendarInfo(s.day).month;
            s.billsDueNow = false;
            bumpMission(s, (id) => id.startsWith('m_tagihan_'));
            break;

          case '3.5':
            if (optionId === '1') {
              modEmotions(s.suami, { percaya: 10 });
              modEmotions(s.istri, { percaya: 10 });
              s.flags.SISTEM_AMPLOP_OPEN = true;
              s.flags.BUKU_KAS_OPEN = true;
            } else if (optionId === '2') {
              modEmotions(s.istri, { lelah: 5 });
            } else {
              modEmotions(s.suami, { lelah: 5 });
            }
            s.loveCoins += 10;
            s.chapter = 4;
            s.toast = { id: ++toastSeq, text: 'Bab 3 Selesai! Hadiah: Resep Sayur Asem & +10 Koin Cinta!', tone: 'good' };
            break;

          case '4.1':
            if (optionId === '1') {
              addLedger(s, 'Nasi kotak syukuran warga', -150000, 'belanja');
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            } else if (optionId === '2') {
              addLedger(s, 'Bahan Nasi Liwet syukuran', -75000, 'belanja');
              modEmotions(s.suami, { lelah: 10 });
              modEmotions(s.istri, { lelah: 10 });
              if (!s.unlockedRecipes.includes('nasi_liwet')) s.unlockedRecipes = [...s.unlockedRecipes, 'nasi_liwet'];
              s.storyCookRecipeId = 'nasi_liwet';
              s.storyCookContext = 'bab4_syukuran';
              s.activeModal = 'cooking';
            } else if (optionId === '3') {
              addLedger(s, 'Teh & gorengan syukuran', -40000, 'belanja');
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 5);
            } else {
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 5);
            }
            break;

          case '4.2':
            if (optionId === '1') {
              s.flags.DAMAI_PAGAR = true;
              s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) + 8);
              s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 8);
            } else if (optionId === '2') {
              s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) + 10);
              s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) - 10, -20, 100);
            } else if (optionId === '3') {
              s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 10);
              s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) - 10, -20, 100);
            } else {
              modEmotions(s.suami, { lelah: 5 });
            }
            pushWa(s, { sender: 'Pak Darto', senderId: 'darto', text: 'Pagar Budi miring kayak orangnya', deleted: true, channel: 'warga' });
            pushWa(s, { sender: 'Pak Budi', senderId: 'budi', text: 'Udah kebaca, To.', channel: 'warga' });
            break;

          case '4.3':
            if (optionId === '1') {
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { percaya: 5 });
            } else if (optionId === '2') {
              modEmotions(s.istri, { kesal: 20 }, 'gosip helm pink dari Bu Mimin', s.kesalReasons);
            } else {
              s.npcRelations.nina = clamp((s.npcRelations.nina ?? 20) + 5);
              modEmotions(s.suami, { kesal: 5 }, 'tidak langsung bertanya soal helm pink', s.kesalReasons);
            }
            break;

          case '4.4':
            if (optionId === '1') {
              s.flags.TEMAN_MIMIN = true;
              s.npcRelations.mimin = clamp((s.npcRelations.mimin ?? 20) + 15);
            } else if (optionId === '2') {
              s.npcRelations.mimin = clamp((s.npcRelations.mimin ?? 20) - 5, -20, 100);
            }
            break;

          case '4.5':
            if (optionId === '1') {
              addLedger(s, 'Bangun Kebun Sayur & Pagar Kayu', -50000, 'belanja');
              s.house.yard = 'kebun';
            } else if (optionId === '2') {
              addLedger(s, 'Bangun Taman Bunga Nina & Pagar Putih', -50000, 'belanja');
              s.house.yard = 'taman';
            } else if (optionId === '3') {
              addLedger(s, 'Bangun Kursi Teras Santai', -75000, 'belanja');
              s.house.yard = 'teras';
            } else {
              s.house.yard = 'kebun';
              s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 5);
            }
            s.house.houseTier = Math.max(s.house.houseTier, 2);
            if (!s.unlockedRecipes.includes('nasi_liwet')) s.unlockedRecipes = [...s.unlockedRecipes, 'nasi_liwet'];
            s.flags.WARGA_TETAP = true;
            s.chapter = 5;
            s.toast = { id: ++toastSeq, text: 'Bab 4 Selesai! Halaman 3D terbangun, Resep Nasi Liwet & tanda Warga Tetap!', tone: 'good' };
            break;

          case '5.1':
            s.lastDramaDay = s.day;
            if (optionId === '1') {
              // PS5 PayLater DP 1jt + 500rb x 5
              addLedger(s, 'DP PayLater PS5 (diam-diam)', -1000000, 'belanja');
              s.payLater = { item: 'Cicilan PS5', monthlyAmount: 500000, remainingMonths: 5 };
              s.flags.PS5 = true;
              s.flags.PS5_RAHASIA = true;
              s.house.ps5Installed = true;
            } else if (optionId === '2') {
              modEmotions(s.istri, { percaya: 5 });
            } else if (optionId === '3') {
              modEmotions(s.suami, { percaya: 15 });
              modEmotions(s.istri, { percaya: 15 });
              s.flags.DUA_CELENGAN_ACTIVE = true;
              enqueueScene(s, buildStoryScene('5.2C', s));
            } else {
              addLedger(s, 'Beli PS5 Bekas Raka (izin istri)', -1800000, 'belanja');
              s.flags.PS5 = true;
              s.house.ps5Installed = true;
              s.flags.PS5_BEKAS_RISK_DAY = 87;
              enqueueScene(s, buildStoryScene('5.2D', s));
            }
            break;

          case '5.2A':
            modEmotions(s.istri, { percaya: -20, kesal: 40 }, 'beli PS5 diam-diam ketahuan lewat kurir', s.kesalReasons);
            pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Wah rumah Aa dapet kiriman gede banget 📸', channel: 'warga' });
            if (optionId === '1') {
              modEmotions(s.istri, { kesal: -25, percaya: 5 });
            } else if (optionId === '2') {
              addLedger(s, 'Pengembalian DP PS5', 900000, 'hadiah');
              s.payLater = null;
              s.flags.PS5 = false;
              s.house.ps5Installed = false;
              modEmotions(s.istri, { kesal: -30 });
            } else {
              modEmotions(s.istri, { kesal: 20 }, 'membela diri "kan uang Aa juga"', s.kesalReasons);
            }
            break;

          case '5.2B':
            if (optionId === '1') {
              addLedger(s, 'Martabak pulang dari rumah Raka', -25000, 'makan');
              modEmotions(s.istri, { kesal: -10 });
              modEmotions(s.suami, { rindu: -5 });
            } else if (optionId === '2') {
              modEmotions(s.istri, { percaya: 5 });
              modEmotions(s.suami, { percaya: 5 });
            } else {
              modEmotions(s.istri, { kesal: 10 }, 'suami terlalu larut main PS di rumah Raka', s.kesalReasons);
            }
            break;

          case '5.2C':
            s.flags.CELENGAN_FOCUS = optionId === '2' ? 'ikan' : optionId === '3' ? 'robot' : 'seimbang';
            if (optionId === '2') {
              modEmotions(s.istri, { rindu: -5 });
            } else if (optionId === '3') {
              modEmotions(s.suami, { rindu: -5 });
            } else {
              modEmotions(s.suami, { percaya: 5 });
              modEmotions(s.istri, { percaya: 5 });
            }
            break;

          case '5.2D':
            s.flags.PS5_BEKAS_RISK_DAY = optionId === '2' ? 88 : 87;
            if (optionId === '2') {
              s.npcRelations.raka = clamp((s.npcRelations.raka ?? 20) + 5);
            }
            break;

          case '5.2D_rusak':
            if (optionId === '1') {
              addLedger(s, 'Servis PS5 bekas Raka', -200000, 'kejadian');
            } else {
              addLedger(s, 'Refund setengah PS5 dari Raka', 900000, 'hadiah');
              s.flags.PS5 = false;
              s.house.ps5Installed = false;
            }
            break;

          case '5.3':
            if (optionId === '1') {
              addLedger(s, 'Liburan ke Pantai Pangandaran', -900000, 'belanja');
              s.flags.PANGANDARAN = true;
              s.house.beachFrame = true;
              modEmotions(s.suami, { rindu: -30, lelah: -20 });
              modEmotions(s.istri, { rindu: -30, lelah: -20 });
            } else {
              s.house.psMiniDecor = true;
              modEmotions(s.suami, { rindu: -10, lelah: -10 });
              modEmotions(s.istri, { rindu: -10, lelah: -10 });
            }
            if (!s.flags.RAHASIA_AMPLOP) {
              s.chapter = 6;
              s.toast = { id: ++toastSeq, text: 'Bab 5 Selesai! Hadiah kenangan tampil di rumah 3D.', tone: 'good' };
            }
            break;

          case '5.4':
            addLedger(s, 'Amplop Mamah dari saku jaket', 100000, 'hadiah');
            modEmotions(s.istri, { percaya: optionId === '1' ? -5 : -15 });
            s.chapter = 6;
            s.toast = { id: ++toastSeq, text: 'Bab 5 Selesai! Saatnya menyambut Bab 6.', tone: 'info' };
            break;

          case '6.1':
            if (optionId === '1') {
              modEmotions(s.suami, { lelah: 10 });
              modEmotions(s.istri, { lelah: 10 });
            } else {
              s.npcRelations.raka = clamp((s.npcRelations.raka ?? 20) + 5);
            }
            break;

          case '6.2':
            modEmotions(s.istri, { kesal: 15 }, 'dapur dikomentari Mamah', s.kesalReasons);
            if (optionId === '1') {
              modEmotions(s.istri, { kesal: -20 });
              s.flags.BELA_PASANGAN = true;
            } else if (optionId === '2') {
              modEmotions(s.istri, { kesal: 15 }, 'diam saja saat istri dikomentari Mamah', s.kesalReasons);
            } else {
              modEmotions(s.istri, { kesal: 25, percaya: -10 }, 'menyuruh istri menuruti komentar Mamah', s.kesalReasons);
            }
            break;

          case '6.3':
            if (optionId === '1') modEmotions(s.istri, { percaya: 10 });
            else if (optionId === '2') modEmotions(s.istri, { kesal: 10 }, 'disuruh tahan tiga hari lagi', s.kesalReasons);
            else modEmotions(s.istri, { kesal: -10 });
            break;

          case '6.4':
            if (optionId === '1') {
              if (!s.unlockedRecipes.includes('ayam_lengkuas')) s.unlockedRecipes = [...s.unlockedRecipes, 'ayam_lengkuas'];
              s.npcRelations.mamah = clamp((s.npcRelations.mamah ?? 35) + 20);
              s.toast = { id: ++toastSeq, text: 'Resep Ayam Goreng Lengkuas dari Mamah terbuka!', tone: 'good' };
            } else if (optionId === '2') {
              s.npcRelations.mamah = clamp((s.npcRelations.mamah ?? 35) + 15);
              modEmotions(s.istri, { kesal: -15 });
            } else {
              modEmotions(s.istri, { kesal: 5 });
            }
            break;

          case '6.5': {
            const bothHigh = s.suami.emotions.percaya >= 70 && s.istri.emotions.percaya >= 70 && !s.flags.PS5_RAHASIA;
            const bothMid = s.suami.emotions.percaya >= 50 && s.istri.emotions.percaya >= 50;
            s.flags.MUSIM1_ENDING = bothHigh ? 'A' : bothMid ? 'B' : 'C';
            if (s.flags.MUSIM1_ENDING === 'C') {
              modEmotions(s.suami, { percaya: 10 });
              modEmotions(s.istri, { percaya: 10 });
              s.suami.emotions.kesal = 0;
              s.istri.emotions.kesal = 0;
            }
            s.flags.COBEK_WARISAN = true;
            s.season1Completed = true;
            s.freePlay = true;
            s.activeModal = 'season1_end';
            break;
          }

          // ===== BAB 7: DUA GARIS =====
          case '7.0':
            s.season = 2;
            s.chapter = 7;
            if (optionId === '1') {
              s.flags.PUNYA_BAYI = true;
              s.flags.JALUR_BERDUA = false;
              s.flags.NEXT_BABY_ASK_DAY = 0;
              s.day = Math.max(s.day, 105);
              s.toast = { id: ++toastSeq, text: 'Jalur Bertiga aktif! Adegan Dua Garis dimulai besok pagi.', tone: 'good' };
            } else if (optionId === '2') {
              s.flags.PUNYA_BAYI = false;
              s.flags.JALUR_BERDUA = true;
              s.flags.NEXT_BABY_ASK_DAY = s.day + 28;
              s.toast = { id: ++toastSeq, text: 'Jalur Berdua aktif! Kalian akan ditanya lagi dalam 28 hari.', tone: 'info' };
            } else {
              s.flags.PUNYA_BAYI = false;
              s.flags.JALUR_BERDUA = true;
              s.flags.TANPA_ANAK_PERMANEN = true;
              s.flags.NEXT_BABY_ASK_DAY = 0;
              s.toast = { id: ++toastSeq, text: 'Jalur Berdua (tanpa anak) dipilih dengan damai.', tone: 'info' };
            }
            break;

          case '7.1':
            modEmotions(s.suami, { rindu: -20 });
            modEmotions(s.istri, { rindu: -20 });
            s.suami.emotions.kesal = 0;
            s.istri.emotions.kesal = 0;
            if (optionId === '1') s.npcRelations.mamah = clamp((s.npcRelations.mamah ?? 35) + 10);
            else if (optionId === '2') { modEmotions(s.suami, { percaya: 5 }); modEmotions(s.istri, { percaya: 5 }); }
            else {
              pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'ALHAMDULILLAH! Selamat pengantin baru jadi calon ibu bapak! (42 chat masuk!)', channel: 'warga' });
            }
            break;

          case '7.2':
            if (optionId === '1') modEmotions(s.istri, { kesal: -10 });
            else modEmotions(s.istri, { kesal: 20 }, 'meremehkan mual bau bawang goreng', s.kesalReasons);
            break;

          case '7.3':
            if (optionId === '1') {
              s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 10);
              modEmotions(s.istri, { kesal: -15 });
            } else if (optionId === '2') {
              modEmotions(s.istri, { kesal: -15 });
              s.flags.MANGGA_CURI = true;
              enqueueScene(s, buildStoryScene('7.3_wa', s));
            } else {
              modEmotions(s.istri, { kesal: 25 }, 'pura-pura tidur saat ngidam mangga muda', s.kesalReasons);
            }
            break;

          case '7.3_wa':
            if (optionId === '1') {
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
              s.toast = { id: ++toastSeq, text: 'Bu Sari mengirim sekeranjang mangga muda! Warga terharu.', tone: 'good' };
            } else if (optionId === '2') {
              s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 5);
            }
            break;

          case '7.4_a':
            if (optionId === '1') {
              addLedger(s, 'Seblak ngidam tengah malam', -Math.min(s.money, 15000), 'makan');
              modEmotions(s.istri, { kesal: -10 });
            } else modEmotions(s.istri, { kesal: 10 });
            break;

          case '7.4_b':
            if (optionId === '1') modEmotions(s.istri, { kesal: -10 });
            else modEmotions(s.istri, { kesal: 10 });
            break;

          case '7.4_c':
            if (optionId === '1') {
              modEmotions(s.istri, { kesal: -10 });
              s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) + 5);
            } else modEmotions(s.istri, { kesal: 10 });
            break;

          case '7.5':
            s.activeModal = 'baby_name';
            break;

          case '7.6':
            addLedger(s, 'Syukuran tujuh bulanan', -Math.min(s.money, 150000), 'belanja');
            for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            break;

          case '7.7':
            s.activeModal = 'birth_bag';
            break;

          // ===== BAB 8: LAHIRAN =====
          case '8.1':
            if (optionId === '1') modEmotions(s.istri, { percaya: 10 });
            else if (optionId === '2') modEmotions(s.istri, { percaya: 5 });
            else modEmotions(s.istri, { kesal: 25 }, 'menunggu rapat selesai saat mau lahiran', s.kesalReasons);
            enqueueScene(s, buildStoryScene('8.2', s));
            break;

          case '8.2':
            if (optionId === '2') s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 10);
            else if (optionId === '3') modEmotions(s.istri, { lelah: -5 });
            enqueueScene(s, buildStoryScene('8.3', s));
            break;

          case '8.3':
            if (optionId === '2') s.flags.SIAP_LAHIRAN = (s.flags.SIAP_LAHIRAN ?? 0) + 1;
            else if (optionId === '3') modEmotions(s.istri, { rindu: -10 });
            enqueueScene(s, buildStoryScene('8.4', s));
            break;

          case '8.4':
            if (optionId === '1') modEmotions(s.istri, { rindu: -20 });
            else if (optionId === '2') modEmotions(s.istri, { percaya: 10 });
            else modEmotions(s.istri, { kesal: 5 });
            enqueueScene(s, buildStoryScene('8.5', s));
            break;

          case '8.5':
            addLedger(s, 'Biaya klinik bersalin', -Math.min(s.money, 300000), 'tagihan');
            s.suami.emotions.kesal = 0;
            s.istri.emotions.kesal = 0;
            modEmotions(s.suami, { percaya: 10 });
            modEmotions(s.istri, { percaya: 10 });
            s.loveCoins += 30;
            s.chapter = 9;
            s.toast = { id: ++toastSeq, text: `Selamat datang ${s.flags.BABY_NAME || 'Dedek'}! Hadiah Foto Bertiga + 30 Koin Cinta!`, tone: 'good' };
            break;

          // ===== BAB 9: BEGADANG =====
          case '9.1':
            if (optionId === '1') s.flags.BAYI_BAGI_JADWAL = 'bagi';
            else if (optionId === '2') s.flags.BAYI_BAGI_JADWAL = 'istri';
            else s.flags.BAYI_BAGI_JADWAL = 'suami';
            break;

          case '9.2':
            if (optionId === '1') modEmotions(s.suami, { lelah: 5 });
            else if (optionId === '2') modEmotions(s.suami, { kesal: 10 });
            else if (Math.random() < 0.5) modEmotions(s.suami, { kesal: 12 });
            break;

          case '9.3':
            if (optionId === '1') modEmotions(s.istri, { lelah: -25, kesal: -20 });
            else if (optionId === '2') modEmotions(s.istri, { kesal: 25 }, 'membandingkan capek saat istri kelelahan jaga bayi', s.kesalReasons);
            else {
              modEmotions(s.istri, { lelah: -15 });
              s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 10);
            }
            break;

          case '9.4':
            if (optionId === '1') modEmotions(s.istri, { percaya: 15, lelah: -15 });
            else modEmotions(s.istri, { rindu: -20 });
            break;

          case '9.5':
            s.loveCoins += 20;
            s.chapter = 10;
            s.toast = { id: ++toastSeq, text: 'Bab 9 selesai! Hadiah Gendongan Batik + 20 Koin Cinta!', tone: 'good' };
            break;

          // ===== JALUR BERDUA (7B - 9B) =====
          case '7B':
            if (optionId === '1') { modEmotions(s.suami, { percaya: 10 }); modEmotions(s.istri, { percaya: 10 }); }
            else if (optionId === '2') for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 5);
            else { modEmotions(s.suami, { kesal: 10 }); modEmotions(s.istri, { kesal: 10 }); }
            s.chapter = 8;
            break;

          case '8B':
            if (optionId === '1') {
              modEmotions(s.suami, { lelah: 15 });
              modEmotions(s.istri, { lelah: 15 });
              s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 20);
            }
            s.chapter = 9;
            break;

          case '9B':
            s.flags.KUCING_CICILAN = true;
            if (optionId === '1') {
              modEmotions(s.suami, { lelah: -10, percaya: 10 });
              modEmotions(s.istri, { lelah: -10, percaya: 10 });
            } else {
              modEmotions(s.suami, { kesal: 15 });
              modEmotions(s.istri, { kesal: 15 });
            }
            s.loveCoins += 60;
            s.chapter = 10;
            s.toast = { id: ++toastSeq, text: 'Cicilan si kucing resmi tinggal! Hadiah Rumah Kucing + 60 Koin Cinta!', tone: 'good' };
            break;

          // ===== BAB 10: PINJAM DULU SERATUS =====
          case '10.1':
            if (optionId === '1') {
              addLedger(s, 'Pinjaman untuk Asep (terbuka)', -Math.min(s.money, 100000), 'kejadian');
              modEmotions(s.istri, { percaya: 5 });
            } else if (optionId === '2') {
              addLedger(s, 'Pinjaman untuk Asep (diam-diam)', -Math.min(s.money, 100000), 'kejadian');
              modEmotions(s.istri, { percaya: -10 });
            }
            break;

          case '10.2':
            if (optionId === '1') modEmotions(s.istri, { percaya: 10 });
            else if (optionId === '2') {
              modEmotions(s.suami, { lelah: 15 });
              s.flags.KANTOR_PENDAM = true;
            } else {
              addLedger(s, 'Upah lembur seminggu', 100000, 'gaji');
              modEmotions(s.istri, { rindu: 20 });
            }
            break;

          case '10.3':
            if (optionId === '1') {
              addLedger(s, 'Bantu anak Asep di RS', -Math.min(s.money, 500000), 'kejadian');
              s.flags.TOLONG_ASEP = true;
            } else if (optionId === '2') {
              addLedger(s, 'Patungan bantu anak Asep', -Math.min(s.money, 250000), 'kejadian');
              s.flags.TOLONG_ASEP = true;
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            } else if (optionId === '3') {
              modEmotions(s.suami, { lelah: 10 });
              modEmotions(s.istri, { lelah: 10 });
              s.flags.TOLONG_ASEP = true;
            } else {
              s.npcRelations.mamah = clamp((s.npcRelations.mamah ?? 35) - 10);
            }
            break;

          case '10.4':
            if (s.flags.KANTOR_PENDAM) modEmotions(s.istri, { kesal: 15 }, 'memendam masalah kantor sendirian', s.kesalReasons);
            break;

          case '10.5':
            if (optionId === '1') modEmotions(s.istri, { percaya: 5 });
            else if (optionId === '2') modEmotions(s.istri, { percaya: 10 });
            else {
              addLedger(s, 'Tertipu investasi Dodi', -Math.min(s.money, 1000000), 'kejadian');
              modEmotions(s.istri, { percaya: -20 });
            }
            s.loveCoins += 20;
            s.chapter = 11;
            s.toast = { id: ++toastSeq, text: 'Bab 10 selesai! Hadiah Celengan Ayam + 20 Koin Cinta!', tone: 'good' };
            break;

          // ===== BAB 11: USAHA KELUARGA =====
          case '11.1':
            if (optionId === '1') {
              addLedger(s, 'Modal Warung Nasi Sunda', -Math.min(s.money, 1500000), 'belanja');
              s.flags.PUNYA_WARUNG = true;
              s.flags.WARUNG_TYPE = 'sunda';
            } else if (optionId === '2') {
              addLedger(s, 'Modal Kedai bersama Kak Maya', -Math.min(s.money, 1000000), 'belanja');
              s.flags.PUNYA_WARUNG = true;
              s.flags.WARUNG_TYPE = 'maya';
            } else if (optionId === '3') {
              addLedger(s, 'Modal titip jual di toko Bu Ratna', -Math.min(s.money, 300000), 'belanja');
              s.flags.PUNYA_WARUNG = true;
              s.flags.WARUNG_TYPE = 'ratna';
            } else {
              s.flags.PUNYA_WARUNG = false;
              s.flags.WARUNG_TYPE = 'none';
            }
            break;

          case '11.2':
            addLedger(s, 'Pendapatan perdana warung keluarga', 100000, 'gaji');
            s.toast = { id: ++toastSeq, text: 'Hari pertama warung laris manis! +Rp100.000', tone: 'good' };
            break;

          case '11.3':
            if (optionId === '1') {
              s.flags.WARUNG_PLAN = 'resign';
              modEmotions(s.suami, { rindu: -20 });
              modEmotions(s.istri, { rindu: -20 });
            } else if (optionId === '2') {
              s.flags.WARUNG_PLAN = 'weekend';
            } else {
              s.flags.WARUNG_PLAN = 'asep';
            }
            break;

          case '11.4':
            if (optionId === '1') {
              s.flags.BANTU_NINA_RAKA = true;
            } else if (optionId === '2') {
              addLedger(s, 'Pinjaman lamaran Nina & Raka', -Math.min(s.money, 300000), 'kejadian');
              s.flags.BANTU_NINA_RAKA = true;
            }
            if (!s.flags.PUNYA_WARUNG) s.chapter = 12;
            break;

          case '11.5':
            if (optionId === '1') s.flags.WARUNG_UTANG_RULE = true;
            else if (optionId === '2') addLedger(s, 'Pelunasan utang warung warga', 50000, 'hadiah');
            else for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            s.chapter = 12;
            s.toast = { id: ++toastSeq, text: 'Bab 11 selesai! Hadiah Papan Nama Usaha!', tone: 'good' };
            break;

          // ===== BAB 12: SEMESTA KECIL KITA =====
          case '12.1':
            if (optionId === '1' && s.money >= 3000000) {
              addLedger(s, 'Beli rumah & bangun lantai 2', -3000000, 'belanja');
              s.flags.BAB12_PLAN = 1;
            } else if (optionId === '2' && s.money >= 1000000) {
              addLedger(s, 'Beli rumah & rapikan pelan-pelan', -1000000, 'belanja');
              s.flags.BAB12_PLAN = 2;
            } else {
              s.flags.BAB12_PLAN = 3;
            }
            break;

          case '12.2':
            s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 15);
            break;

          case '12.3':
            enqueueScene(s, buildStoryScene('12.4', s));
            break;

          case '12.4': {
            const bothTrust70 = s.suami.emotions.percaya >= 70 && s.istri.emotions.percaya >= 70;
            const bothTrust50 = s.suami.emotions.percaya >= 50 && s.istri.emotions.percaya >= 50;
            const endType: 'A' | 'B' | 'C' = s.flags.BAB12_PLAN === 1 && bothTrust70 ? 'A' : bothTrust50 ? 'B' : 'C';
            s.flags.ENDING_TYPE = endType;
            if (endType === 'C') {
              modEmotions(s.suami, { percaya: 20 });
              modEmotions(s.istri, { percaya: 20 });
              s.suami.emotions.kesal = 0;
              s.istri.emotions.kesal = 0;
            }
            s.season2Completed = true;
            s.freePlay = true;
            s.loveCoins += 50;
            s.activeModal = 'season2_end';
            break;
          }
        }
      }

      // ===== HANDLE 20 EVENT CARDS =====
      if (scene.kind === 'card') {
        switch (scene.cardId) {
          case 'card_1':
            if (optionId === '1') { modEmotions(s.suami, { percaya: 5 }); modEmotions(s.istri, { percaya: 5 }); }
            else if (optionId === '2') { modEmotions(s.suami, { lelah: 10 }); modEmotions(s.istri, { lelah: 10 }); }
            else modEmotions(s.istri, { kesal: 5 });
            break;
          case 'card_2':
            if (optionId === '1') addLedger(s, 'Beli token listrik darurat', -20000, 'kejadian');
            else if (optionId === '2') { modEmotions(s.suami, { rindu: -10 }); modEmotions(s.istri, { rindu: -10 }); }
            else modEmotions(s.istri, { kesal: 15 }, 'menyalahkan istri soal token listrik', s.kesalReasons);
            break;
          case 'card_3':
            if (optionId === '1') s.npcRelations.mamah = clamp((s.npcRelations.mamah ?? 35) + 5);
            else if (optionId === '3') modEmotions(s.istri, { percaya: 5 });
            break;
          case 'card_4':
            if (optionId === '1') addLedger(s, 'Amplop kondangan ketiga', -50000, 'kejadian');
            else if (optionId === '2') addLedger(s, 'Titip amplop kondangan', -25000, 'kejadian');
            else {
              modEmotions(s.suami, { kesal: 5 });
              pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Prasmanannya enak banget, sayang ada yang nggak dateng 👀', channel: 'warga' });
            }
            break;
          case 'card_5':
            if (optionId === '1') modEmotions(s.istri, { percaya: 10, kesal: 5 });
            else if (optionId === '2') modEmotions(s.istri, { percaya: -10 });
            else modEmotions(s.istri, { kesal: 20 }, 'defensif soal mantan nge-like foto jam 2 pagi', s.kesalReasons);
            break;
          case 'card_6':
            if (optionId === '1') { addLedger(s, 'Servis motor Pak Darto', -35000, 'kejadian'); s.npcRelations.darto = clamp((s.npcRelations.darto ?? 20) + 5); }
            else if (optionId === '2') { modEmotions(s.suami, { lelah: 20 }); s.suami.career.lateCountThisMonth += 1; }
            else s.npcRelations.raka = clamp((s.npcRelations.raka ?? 20) + 5);
            break;
          case 'card_7':
            addLedger(s, 'Menang arisan warga Sunnyvale', 300000, 'hadiah');
            if (optionId === '1') modEmotions(s.suami, { percaya: 5 });
            else if (optionId === '2') {
              addLedger(s, 'Traktir gorengan warga', -25000, 'kejadian');
              for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            } else s.flags.SIMPAN_ARISAN_SENDIRI = true;
            break;
          case 'card_8':
            if (optionId === '1') addLedger(s, 'Beli gas LPG 3kg Bu Ratna', -20000, 'kejadian');
            else if (optionId === '2') s.npcRelations.sari = clamp((s.npcRelations.sari ?? 20) + 10);
            else s.toast = { id: ++toastSeq, text: Math.random() < 0.5 ? 'Berhasil! Api menyala 1 menit lagi, ayam matang!' : 'Nihil... akhirnya masak besok aja deh.', tone: 'info' };
            break;
          case 'card_9':
            if (optionId === '1') addLedger(s, 'Ganti layar HP retak', -75000, 'kejadian');
            else if (optionId === '2') s.flags.LAYAR_RETAK_UNTIL_DAY = s.day + 7;
            else { modEmotions(s.suami, { rindu: -5 }); modEmotions(s.istri, { rindu: -5 }); }
            break;
          case 'card_10':
            if (optionId === '1') modEmotions(s.istri, { rindu: -10 });
            else if (optionId === '2') { addLedger(s, 'Kerjaan mendadak hari Minggu', 25000, 'gaji'); modEmotions(s.istri, { rindu: 10 }); }
            else modEmotions(s.suami, { lelah: 5 });
            break;
          case 'card_11':
            if (optionId === '1') s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 10);
            else if (optionId === '3') { modEmotions(s.suami, { lelah: 5, rindu: -10 }); modEmotions(s.istri, { lelah: 5, rindu: -10 }); }
            break;
          case 'card_12':
            if (optionId === '1') s.npcRelations.mimin = clamp((s.npcRelations.mimin ?? 20) + 10);
            else if (optionId === '2') {
              s.npcRelations.mimin = clamp((s.npcRelations.mimin ?? 20) - 5, -20, 100);
              pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Iya itu daster Ibu... aduh kenapa ditanya di grup sih 😭', channel: 'warga' });
            } else { modEmotions(s.suami, { rindu: -10 }); modEmotions(s.istri, { rindu: -10 }); }
            break;
          case 'card_13':
            pushWa(s, { sender: s.suami.name, senderId: 'player', text: 'Sayang, Aa pulang mau dimasakin apa?', isPlayer: true, channel: 'warga' });
            pushWa(s, { sender: 'Pak Darto', senderId: 'darto', text: 'Terserah kamu, Yang', channel: 'warga' });
            pushWa(s, { sender: 'Raka', senderId: 'raka', text: 'Aku mau seblak, Yang', channel: 'warga' });
            if (optionId === '2') for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            else if (optionId === '3') {
              pushWa(s, { sender: s.istri.name, senderId: 'player', text: 'Seblak, A.', isPlayer: true, channel: 'warga' });
              modEmotions(s.suami, { rindu: -5 }); modEmotions(s.istri, { rindu: -5 });
            }
            break;
          case 'card_14':
            if (optionId === '1') modEmotions(s.istri, { percaya: 10 });
            else if (optionId === '2') modEmotions(s.istri, { kesal: 5 }, 'meremehkan perasaan soal pertanyaan anak', s.kesalReasons);
            else modEmotions(s.istri, { rindu: -10 });
            break;
          case 'card_15':
            if (optionId === '1') {
              addLedger(s, 'Pak Budi perbaiki atap bocor', -40000, 'kejadian');
              s.npcRelations.budi = clamp((s.npcRelations.budi ?? 20) + 5);
              s.flags.ATAP_BOCOR_EMBER = false;
            } else if (optionId === '2') {
              modEmotions(s.suami, { lelah: 5 }); modEmotions(s.istri, { lelah: 5 });
              s.flags.ATAP_BOCOR_EMBER = true;
            } else {
              if (Math.random() < 0.5) {
                s.flags.ATAP_BOCOR_EMBER = false;
                s.toast = { id: ++toastSeq, text: 'Hebat! Genteng berhasil diperbaiki sendiri gratis!', tone: 'good' };
              } else {
                s.flags.ATAP_BOCOR_EMBER = true;
                modEmotions(s.suami, { lelah: 10 });
                s.toast = { id: ++toastSeq, text: 'Waduh... gentengnya geser, bocornya jadi dua!', tone: 'warn' };
              }
            }
            break;
          case 'card_16':
            if (optionId === '1') for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
            else if (optionId === '2') for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) - 5, -20, 100);
            else modEmotions(s.istri, { lelah: 5, kesal: -10 });
            break;
          case 'card_17':
            modEmotions(s.istri, { kesal: 20, rindu: 10 }, 'lupa ulang tahun istri', s.kesalReasons);
            if (optionId === '1') modEmotions(s.istri, { kesal: -25, percaya: 5 });
            else if (optionId === '2') modEmotions(s.istri, { kesal: -15 });
            else {
              s.flags.JANJI_KEJUTAN_BESOK = s.day + 1;
              s.toast = { id: ++toastSeq, text: 'Ingat! Besok wajib siapkan kejutan di Buku Kas/Dompet!', tone: 'warn' };
            }
            break;
          case 'card_18':
            if (optionId === '1') modEmotions(s.istri, { percaya: 5 });
            else if (optionId === '3') { addLedger(s, 'Paket perdana seminar 12 botol sabun', -100000, 'kejadian'); modEmotions(s.istri, { percaya: -10 }); }
            break;
          case 'card_19': {
            const target = s.flags.SIMPAN_ARISAN_SENDIRI ? s.suami : s.istri;
            if (optionId === '1') modEmotions(target, { kesal: -5, percaya: 5 });
            else if (optionId === '2') {
              if (Math.random() < 0.5) modEmotions(target, { percaya: -15 });
            } else {
              s.flags.UANG_JAJAN_OPEN = true;
              modEmotions(s.suami, { percaya: 5 }); modEmotions(s.istri, { percaya: 5 });
              s.toast = { id: ++toastSeq, text: 'Fitur Uang Jajan masing-masing terbuka di Buku Kas!', tone: 'good' };
            }
            break;
          }
          case 'card_20':
            if (optionId === '1') {
              addLedger(s, 'Berobat ke Dokter Hadi', -50000, 'kejadian');
              modEmotions(s.suami, { lelah: -40 });
            } else if (optionId === '2') modEmotions(s.suami, { lelah: -20 });
            else modEmotions(s.suami, { lelah: 10 });
            break;
        }
      }

      // ===== HANDLE EMOTION SCENES =====
      if (scene.kind === 'emotion') {
        const targetRole: Role = scene.chooser === 'suami' ? 'istri' : 'suami';
        if (optionId === 'bawakan') {
          addLedger(s, 'Bawakan makanan kesukaan pasangan', -25000, 'makan');
          modEmotions(s[targetRole], { kesal: -15 });
        } else if (optionId === 'tanya') {
          modEmotions(s[targetRole], { kesal: -10, percaya: 3 });
        } else if (optionId === 'biarkan') {
          modEmotions(s[targetRole], { kesal: 5 });
        } else if (optionId === 'sebut_benar') {
          modEmotions(s[targetRole], { kesal: -25, percaya: 5 });
        } else if (optionId === 'maaf_asal') {
          modEmotions(s[targetRole], { kesal: 5 });
        } else if (optionId === 'dengerin') {
          modEmotions(s[targetRole], { kesal: -10 });
        } else if (optionId === 'damai') {
          modEmotions(s.suami, { kesal: -20 });
          modEmotions(s.istri, { kesal: -20 });
          pushWa(s, { sender: 'Bu Mimin', senderId: 'mimin', text: 'Kok ada bantal di ruang tamu ya, keliatan dari jendela 👀', channel: 'warga' });
        }
      }

      // ===== HANDLE AFTER-WORK CHATS =====
      if (scene.kind === 'afterwork') {
        bumpMission(s, (id) => id.startsWith('d_chat_'));
        const parts = optionId.split('_');
        const idx = Number(parts.pop());
        const varId = parts.join('_');
        const vDef = AFTER_WORK_VARIATIONS.find((v) => v.id === varId);
        const choice = vDef?.choices[idx];
        if (choice) {
          if (choice.moneyDelta) addLedger(s, 'Obrolan pulang kerja', choice.moneyDelta, 'makan');
          const me = s[s.activeRole];
          const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
          if (choice.lelahDelta) modEmotions(me, { lelah: choice.lelahDelta });
          if (choice.kesalPartnerDelta) modEmotions(partner, { kesal: choice.kesalPartnerDelta });
          if (choice.percayaPartnerDelta) modEmotions(partner, { percaya: choice.percayaPartnerDelta });
          if (choice.rinduBothDelta) {
            modEmotions(s.suami, { rindu: choice.rinduBothDelta });
            modEmotions(s.istri, { rindu: choice.rinduBothDelta });
          }
          s.toast = { id: ++toastSeq, text: choice.reply, tone: 'good' };
        }
      }

      // Pop next queued scene if any
      if (s.pendingSceneQueue.length > 0 && !s.activeScene) {
        const [nextSc, ...rest] = s.pendingSceneQueue;
        s.activeScene = nextSc;
        s.pendingSceneQueue = rest;
      }

      persist(s);
      return s;
    });
  },

  setCvHonesty: (honest) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      s[s.activeRole].career.cvHonest = honest;
      persist(s);
      return s;
    });
  },

  applyJob: (jobId) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const ch = s[s.activeRole];
      if (ch.career.applicationsToday >= 3) {
        s.toast = { id: ++toastSeq, text: 'Maksimal kirim 3 CV per hari!', tone: 'warn' };
        return s;
      }
      if (ch.career.appliedJobIds.includes(jobId)) return prev;
      ch.career.applicationsToday += 1;
      ch.career.appliedJobIds = [...ch.career.appliedJobIds, jobId];
      if (!ch.career.pendingInterviewJobId) {
        ch.career.pendingInterviewJobId = jobId;
        ch.career.interviewDay = Math.max(s.day, 5);
      }
      const wp = WORKPLACE_MAP[jobId];
      s.toast = {
        id: ++toastSeq,
        text: `CV terkirim ke ${wp.company}! Undangan interview siap di menu Karier.`,
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  completeInterview: (jobId, score) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const ch = s[s.activeRole];
      const wp = WORKPLACE_MAP[jobId];
      const finalScore = score + ch.career.interviewBonus;

      if (finalScore >= 3 || ch.career.rejectCount >= 2) {
        const startDay = finalScore >= 6 ? Math.max(8, s.day + 1) : Math.max(10, s.day + 2);
        ch.career = {
          ...ch.career,
          jobId: wp.id,
          jobName: wp.position,
          companyName: wp.company,
          baseSalary: wp.salary,
          rank: 'Staf',
          startDay,
          pendingInterviewJobId: null,
        };
        // In solo mode, also give partner a job automatically so economy matches 2-income design!
        if (s.playMode === 'solo') {
          const pRole: Role = s.activeRole === 'suami' ? 'istri' : 'suami';
          if (!s[pRole].career.jobId) {
            const altWp = jobId === 'toko_nina' ? WORKPLACE_MAP.kantor_desa : WORKPLACE_MAP.toko_nina;
            s[pRole].career = {
              ...s[pRole].career,
              jobId: altWp.id,
              jobName: altWp.position,
              companyName: altWp.company,
              baseSalary: altWp.salary,
              rank: 'Staf',
              startDay: 8,
            };
          }
        }
        s.toast = {
          id: ++toastSeq,
          text:
            finalScore >= 6
              ? `Selamat! Diterima sebagai ${wp.position} di ${wp.company} (Skor ${finalScore})!`
              : `Masuk cadangan & resmi dipanggil di ${wp.company} (Skor ${finalScore})!`,
          tone: 'good',
        };
      } else {
        ch.career.rejectCount += 1;
        ch.career.pendingInterviewJobId = null;
        if (ch.career.rejectCount >= 3) {
          const maya = WORKPLACE_MAP.kafe_maya;
          ch.career = {
            ...ch.career,
            jobId: maya.id,
            jobName: maya.position,
            companyName: maya.company,
            baseSalary: maya.salary,
            rank: 'Staf',
            startDay: Math.max(8, s.day + 1),
          };
          s.toast = {
            id: ++toastSeq,
            text: 'Sudah 3x ditolak—Raka langsung kasih referensi ke Kafe Maya & kamu diterima!',
            tone: 'good',
          };
        } else {
          s.toast = {
            id: ++toastSeq,
            text: `Belum lolos (Skor ${finalScore}/8). Coba lamar tempat lain ya!`,
            tone: 'warn',
          };
        }
      }
      persist(s);
      return s;
    });
  },

  resolveOfficeEvent: (eventIdx, choiceIdx) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const ev = OFFICE_EVENTS[eventIdx % OFFICE_EVENTS.length];
      const ch = ev.choices[choiceIdx];
      if (!ch) return prev;
      if (ch.moneyDelta && ch.moneyDelta < 0 && s.money < Math.abs(ch.moneyDelta)) {
        s.toast = { id: ++toastSeq, text: 'Uang tidak cukup untuk pilihan ini.', tone: 'warn' };
        return s;
      }

      const me = s[s.activeRole];
      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
      if (ch.moneyDelta) addLedger(s, `Kantor: ${ev.title}`, ch.moneyDelta, 'kejadian');
      if (ch.overtimeDelta) me.career.overtimeBonusThisMonth += ch.overtimeDelta;
      if (ch.perfDelta) me.career.performanceScore += ch.perfDelta;
      if (ch.lelahDelta) modEmotions(me, { lelah: ch.lelahDelta });
      if (ch.kesalDelta) modEmotions(me, { kesal: ch.kesalDelta }, ev.title, s.kesalReasons);
      if (ch.rinduPartnerDelta) modEmotions(partner, { rindu: ch.rinduPartnerDelta });

      s.officeMoodToday = ch.mood;
      s.officeSummaryToday = ch.outcome;
      s.officeEventsRemaining = Math.max(0, s.officeEventsRemaining - 1);

      if (s.officeEventsRemaining === 0) {
        s.workedToday = true;
        s.phase = 'pulang';
        s.clockMinutes = 975; // 16.15
        if (s.suami.career.jobId) {
          s.suami.career.daysWorkedTotal += 1;
          s.suami.career.daysWorkedThisMonth += 1;
        }
        if (s.istri.career.jobId) {
          s.istri.career.daysWorkedTotal += 1;
          s.istri.career.daysWorkedThisMonth += 1;
        }
        bumpMission(s, (id) => id.startsWith('d_tepat_') || id.startsWith('w_kerja_'));
        s.activeModal = null;
        walkToV1Place('rumah');
        s.toast = { id: ++toastSeq, text: `🏠 Jam kerja selesai! Karakter berjalan pulang. ${ch.outcome}`, tone: 'good' };
      } else {
        s.toast = { id: ++toastSeq, text: ch.outcome, tone: 'info' };
      }

      persist(s);
      return s;
    });
  },

  completeV1WorkShift: () => {
    set((prev) => {
      if (prev.workedToday) return prev;
      const s: SaveState = cloneState(prev);
      s.workedToday = true;
      s.officeEventsRemaining = 0;
      s.officeMoodToday = 'baik';
      s.officeSummaryToday = 'Menuntaskan shift kerja 3D langsung di lokasi';
      if (s.phase === 'pagi' || s.phase === 'berangkat' || s.phase === 'kerja') {
        s.phase = 'pulang';
        s.clockMinutes = 975; // 16.15
      }
      if (s.suami.career.jobId) {
        s.suami.career.daysWorkedTotal += 1;
        s.suami.career.daysWorkedThisMonth += 1;
        s.suami.career.performanceScore += 4;
      }
      if (s.istri.career.jobId) {
        s.istri.career.daysWorkedTotal += 1;
        s.istri.career.daysWorkedThisMonth += 1;
        s.istri.career.performanceScore += 4;
      }
      bumpMission(s, (id) => id.startsWith('d_tepat_') || id.startsWith('w_kerja_'));
      s.activeModal = null;
      walkToV1Place('rumah');
      s.toast = { id: ++toastSeq, text: '🏢 Shift kerja 3D selesai! Karakter berjalan pulang ke rumah.', tone: 'good' };
      persist(s);
      return s;
    });
  },

  completeCooking: (recipeId, stars) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const rec = RECIPE_MAP[recipeId];
      s.cookedToday = true;
      s.cookedRecipesCount += 1;
      bumpMission(
        s,
        (id) => id.startsWith('d_masak_') || id.startsWith('w_masak_') || id.startsWith('d_sarapan_istri_bekal_')
      );

      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
      const me = s[s.activeRole];

      if (stars === 3) {
        modEmotions(partner, { kesal: -12, rindu: -8, percaya: 4 });
        if (s.house.furnitureOwned.includes('meja_makan')) modEmotions(partner, { percaya: 1 });
      } else if (stars === 2) {
        modEmotions(partner, { rindu: -5, kesal: -5 });
      } else {
        modEmotions(partner, { kesal: 4 });
      }

      if (rec?.jengkolEffect) {
        me.jengkolBreathUntilDay = s.day + 1;
        s.toast = {
          id: ++toastSeq,
          text: `Semur Jengkol Bintang ${stars} matang! Tapi ${partner.name} menjauh sampai kamu Sikat Gigi! 🪥`,
          tone: 'warn',
        };
      } else {
        s.toast = {
          id: ++toastSeq,
          text: `${rec?.name ?? 'Masakan'} selesai dengan Bintang ${stars} ⭐!`,
          tone: 'good',
        };
      }

      // Story callbacks
      if (s.storyCookContext === 'bab3_perdana') {
        s.storyCookContext = null;
        s.storyCookRecipeId = null;
        s.activeModal = null;
        if (stars === 1) {
          enqueueScene(s, buildStoryScene('3.3_b1', s));
        } else if (stars === 3) {
          modEmotions(partner, { kesal: -10 });
          s.toast = { id: ++toastSeq, text: `"Neng, ini kayak masakan Mamah!" (Bintang 3 · KESAL -10)`, tone: 'good' };
        } else {
          modEmotions(s.suami, { rindu: -5 });
          modEmotions(s.istri, { rindu: -5 });
          s.toast = { id: ++toastSeq, text: `"Enak! Asemnya berani." (Bintang 2 · RINDU -5)`, tone: 'good' };
        }
      } else if (s.storyCookContext === 'bab4_syukuran') {
        s.storyCookContext = null;
        s.storyCookRecipeId = null;
        s.activeModal = null;
        if (stars >= 2) {
          for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 10);
          s.toast = { id: ++toastSeq, text: 'Nasi Liwet syukuran dipuji 23 tamu warga! Semua warga +10!', tone: 'good' };
        } else {
          for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + 4);
        }
      } else {
        s.activeModal = null;
      }

      persist(s);
      return s;
    });
  },

  brushTeeth: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      s.suami.jengkolBreathUntilDay = 0;
      s.istri.jengkolBreathUntilDay = 0;
      s.suami.brushedTeethToday = true;
      s.istri.brushedTeethToday = true;
      s.toast = { id: ++toastSeq, text: 'Sikat gigi selesai! Bau jengkol hilang, pasangan mau dekat lagi 😁', tone: 'good' };
      persist(s);
      return s;
    });
  },

  payMonthlyBills: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const cal = getCalendarInfo(s.day);
      const payLaterDue = s.payLater && s.payLater.remainingMonths > 0 ? s.payLater.monthlyAmount : 0;
      const total = 125000 + 250000 + payLaterDue;
      if (s.money < total) {
        s.toast = { id: ++toastSeq, text: `Uang belum cukup (butuh ${formatRp(total)}).`, tone: 'warn' };
        return s;
      }
      addLedger(s, `Tagihan listrik, air & iuran Bln ${cal.month}`, -125000, 'tagihan');
      addLedger(s, `Arisan & kiriman orang tua Bln ${cal.month}`, -250000, 'tagihan');
      if (payLaterDue > 0 && s.payLater) {
        addLedger(s, `${s.payLater.item} (sisa ${s.payLater.remainingMonths - 1}x)`, -payLaterDue, 'cicilan');
        s.payLater.remainingMonths -= 1;
        if (s.payLater.remainingMonths <= 0) s.payLater = null;
      }
      s.billsPaidMonth = cal.month;
      s.billsDueNow = false;
      bumpMission(s, (id) => id.startsWith('m_tagihan_'));
      s.toast = { id: ++toastSeq, text: `Semua tagihan Bulan ${cal.month} lunas!`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  transferMoney: (from, to, amount) => {
    set((prev) => {
      const amt = Math.round(amount);
      if (amt <= 0 || from === to) return prev;
      const s: SaveState = cloneState(prev);
      const getBal = (k: 'bersama' | Role) => (k === 'bersama' ? s.money : s[k].personalMoney ?? 0);
      const setBal = (k: 'bersama' | Role, val: number) => {
        if (k === 'bersama') s.money = Math.max(0, val);
        else s[k].personalMoney = Math.max(0, val);
      };
      const labelOf = (k: 'bersama' | Role) =>
        k === 'bersama' ? 'Uang Bersama' : k === 'suami' ? `Dompet ${s.suami.name} (Suami)` : `Dompet ${s.istri.name} (Istri)`;

      if (getBal(from) < amt) {
        s.toast = { id: ++toastSeq, text: `Saldo ${labelOf(from)} belum cukup (${formatRp(amt)}).`, tone: 'warn' };
        return s;
      }
      setBal(from, getBal(from) - amt);
      setBal(to, getBal(to) + amt);
      const trLabel = `Transfer ${labelOf(from)} → ${labelOf(to)}`;
      s.ledger = [
        {
          id: `tx_tr_${s.day}_${Date.now()}`,
          day: s.day,
          label: trLabel,
          amount: amt,
          category: 'kejadian' as const,
        },
        ...s.ledger,
      ].slice(0, 120);
      if (!_hydratingFromWorld) {
        const familyCoinsDelta = (to === 'bersama' ? amt : 0) - (from === 'bersama' ? amt : 0);
        const coinsDelta = (to === s.activeRole ? amt : 0) - (from === s.activeRole ? amt : 0);
        if (familyCoinsDelta || coinsDelta) {
          applyV1MoneyDelta({ familyCoinsDelta, coinsDelta, reason: trLabel });
        }
      }
      s.toast = { id: ++toastSeq, text: `Transfer ${formatRp(amt)} dari ${labelOf(from)} ke ${labelOf(to)} berhasil!`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  clearPurchaseHistory: () => {
    set((prev) => ({
      ...prev,
      toast: {
        id: ++toastSeq,
        text: 'Riwayat transaksi dunia bersama dilindungi agar catatan keuangan tidak hilang.',
        tone: 'info',
      },
    }));
  },

  initFreshWorld: (worldCode, role, playerNick, partnerNick) => {
    // Safe entry: never wipes the world! Reads existing shared world state & money first.
    get().hydrateFromSharedWorld(role, playerNick, partnerNick);
    const cur = get();
    if (!cur.worldCode && worldCode) {
      set({ worldCode });
    }
  },

  hydrateFromSharedWorld: (role, playerNick, partnerNick) => {
    const snap = getV1WorldSnapshot();
    if (!snap || !snap.code) return;

    const prev = get();
    const sameWorld = prev.worldCode === snap.code;
    const base = sameWorld ? cloneState(prev) : makeFreshState(
      role === 'suami' ? playerNick || 'Arga' : partnerNick || 'Arga',
      role === 'istri' ? playerNick || 'Dinda' : partnerNick || 'Dinda',
      role,
      'solo'
    );

    const prefs = loadPrefs();
    base.worldCode = snap.code;
    base.started = true;
    base.playMode = 'solo';
    base.activeRole = role;
    if (prefs.spotlightDone) base.spotlightDone = true;

    // One-time safe migration from legacy localStorage save ONLY if server/doc has no v2 yet!
    const shared = snap.v2;
    const legacy = !shared && !sameWorld ? loadLegacySaveForWorld(snap.code) : null;
    const src = shared ?? legacy;

    if (src) {
      if (typeof src.season === 'number') base.season = src.season as 1 | 2;
      if (typeof src.chapter === 'number') base.chapter = src.chapter;
      if (Array.isArray(src.completedSceneIds)) {
        base.completedSceneIds = Array.from(new Set([...base.completedSceneIds, ...src.completedSceneIds]));
      }
      if (src.flags && typeof src.flags === 'object') {
        base.flags = { ...base.flags, ...src.flags };
      }
      if (typeof src.loveCoins === 'number') base.loveCoins = src.loveCoins;
      if (Array.isArray(src.missions) && src.missions.length > 0) base.missions = src.missions;
      if (src.npcRelations && typeof src.npcRelations === 'object') {
        base.npcRelations = { ...base.npcRelations, ...src.npcRelations };
      }
      if (Array.isArray(src.waMessages) && src.waMessages.length > 0) {
        const seen = new Set<string>();
        const merged: WaMessage[] = [];
        for (const msg of [...base.waMessages, ...src.waMessages]) {
          if (!msg || !msg.id || seen.has(msg.id)) continue;
          seen.add(msg.id);
          merged.push(msg);
        }
        base.waMessages = merged.slice(-80);
      }
      if (src.house && typeof src.house === 'object') {
        base.house = {
          ...base.house,
          ...src.house,
          furnitureOwned: Array.from(new Set([...(base.house.furnitureOwned ?? []), ...(src.house.furnitureOwned ?? [])])),
        };
      }
      if (typeof src.season1Completed === 'boolean') base.season1Completed = src.season1Completed;
      if (typeof src.season2Completed === 'boolean') base.season2Completed = src.season2Completed;
      if (shared) {
        if (shared.emotions?.suami) base.suami.emotions = { ...base.suami.emotions, ...shared.emotions.suami };
        if (shared.emotions?.istri) base.istri.emotions = { ...base.istri.emotions, ...shared.emotions.istri };
        if (shared.piggyBank) base.piggyBanks = { ...base.piggyBanks, ...shared.piggyBank };
        base.pendingFurniture = shared.furnitureProposals?.[0] ?? null;
      } else if (legacy) {
        if (legacy.suami?.emotions) base.suami.emotions = { ...base.suami.emotions, ...legacy.suami.emotions };
        if (legacy.istri?.emotions) base.istri.emotions = { ...base.istri.emotions, ...legacy.istri.emotions };
        if (legacy.piggyBanks) base.piggyBanks = { ...base.piggyBanks, ...legacy.piggyBanks };
        if (legacy.pendingFurniture) base.pendingFurniture = legacy.pendingFurniture;
      }
    }

    // SINGLE SOURCE OF TRUTH: money & clock ALWAYS come from shared world doc!
    base.money = snap.familyCoins;
    if (role === 'istri') {
      base.istri.name = playerNick || base.istri.name;
      base.istri.personalMoney = snap.personalCoins;
      if (partnerNick) base.suami.name = partnerNick;
    } else {
      base.suami.name = playerNick || base.suami.name;
      base.suami.personalMoney = snap.personalCoins;
      if (partnerNick) base.istri.name = partnerNick;
    }

    // Mirror shared world `doc.tx` into ledger (newest first)
    if (Array.isArray(snap.tx)) {
      base.ledger = [...snap.tx]
        .reverse()
        .map((t) => ({
          id: t.id,
          day: t.day,
          label: t.why || 'Transaksi',
          amount: t.n,
          category: 'kejadian' as const,
        }));
    }

    // UNIFIED CLOCK & DAY: follow shared world `doc.clock.min`!
    base.day = dayFromClockMin(snap.clockMin);
    base.clockMinutes = Math.floor(((snap.clockMin % 1440) + 1440) % 1440);
    base.phase = phaseFromClockMin(snap.clockMin);

    // Start Scene 1.1 ONLY if not completed yet (never wipes house or money!)
    if (!base.completedSceneIds.includes('1.1') && !base.activeScene) {
      const s11 = buildStoryScene('1.1', base);
      if (s11) base.activeScene = s11;
    }

    _hydratingFromWorld = true;
    try {
      set(base);
    } finally {
      _hydratingFromWorld = false;
    }

    // If legacy localStorage was migrated to a world that had no doc.v2 yet, push it once!
    if (!shared && legacy) {
      _lastPushedKey = '';
      persist(base);
    }
  },

  depositPiggyBank: (which, amount) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      if (s.money < amount) {
        s.toast = { id: ++toastSeq, text: 'Saldo belum cukup untuk menabung jumlah itu.', tone: 'warn' };
        return s;
      }
      addLedger(s, which === 'laut' ? 'Isi Celengan Ikan (Pangandaran)' : 'Isi Celengan Robot (PS5)', -amount, 'belanja');
      if (which === 'laut') s.piggyBanks.lautSaved += amount;
      else {
        s.piggyBanks.ps5Saved += amount;
        if (s.piggyBanks.ps5Saved >= s.piggyBanks.ps5Target && !s.flags.PS5) {
          s.flags.PS5 = true;
          s.house.ps5Installed = true;
          s.toast = { id: ++toastSeq, text: 'Celengan Robot penuh! PS5 resmi terpasang—main berdua & istri menang! 🎮', tone: 'good' };
          persist(s);
          return s;
        }
      }
      s.toast = { id: ++toastSeq, text: `Berhasil menabung ${formatRp(amount)} ke celengan!`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  sendWaMessage: (text, channel, japriNpcId, sticker) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      let finalText = text.trim();
      if (!finalText && !sticker) return prev;
      // Card 9 cracked screen typo fun effect for 7 days!
      if (s.day <= s.flags.LAYAR_RETAK_UNTIL_DAY && finalText.length > 4) {
        finalText = finalText.replace(/a/i, 'q');
      }
      const sender = s[s.activeRole].name;
      pushWa(s, {
        sender,
        senderId: s.activeRole,
        text: finalText || sticker || '',
        sticker,
        isPlayer: true,
        channel,
        japriNpcId,
      });
      bumpMission(s, (id) => id.startsWith('d_chat_') || (channel === 'warga' && id.startsWith('d_warga_istri_')));

      // Smart live reply ONLY when partner is offline / solo!
      if (channel === 'pasangan') {
        const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
        const partnerOnline = isV1PartnerOnline();
        modEmotions(partner, { rindu: -4 });
        if (partnerOnline) {
          s.toast = {
            id: ++toastSeq,
            text: `Pesan terkirim ke ${partner.name}!`,
            tone: 'good',
          };
        } else {
          const reply =
            partner.emotions.kesal >= 40
              ? 'Oh. Iya.'
              : sticker
              ? 'Lucu banget stikernya hehe ❤️'
              : finalText.toLowerCase().includes('berangkat')
              ? 'Hati-hati di jalan ya sayang, jangan lupa makan siang ❤️'
              : finalText.toLowerCase().includes('pulang')
              ? 'Siap, aku tunggu di rumah ya ❤️'
              : 'Siap, nanti kita obrolin di rumah ya ❤️';
          // Offline auto-reply is local-only (bot_ prefix is never synced to partner's device)
          pushWa(s, { sender: partner.name, senderId: `bot_${partner.role}`, text: reply, channel: 'pasangan' });
        }
      } else if (channel === 'warga') {
        const replies = [
          { sender: 'Bu Sari', senderId: 'sari', text: 'Alhamdulillah, sehat selalu ya kalian berdua 🙏' },
          { sender: 'Bu Mimin', senderId: 'mimin', text: 'Nah gitu dong muncul di grup, jangan ngilang terus 😁' },
          { sender: 'Raka', senderId: 'raka', text: 'Mantap bro! Kapan-kapan ngopi di Kafe Maya yuk.' },
        ];
        const pick = replies[s.waMessages.length % replies.length];
        pushWa(s, { ...pick, channel: 'warga' });
      } else if (channel === 'japri' && japriNpcId) {
        const npc = NPCS.find((n) => n.id === japriNpcId);
        if (npc) {
          s.npcRelations[npc.id] = clamp((s.npcRelations[npc.id] ?? 20) + 3);
          pushWa(s, {
            sender: npc.name,
            senderId: npc.id,
            text: `Terima kasih udah japri, ${sender}! Kapan-kapan mampir ya.`,
            channel: 'japri',
            japriNpcId,
          });
        }
      }
      persist(s);
      if (channel === 'pasangan') {
        pushWaMessagesFastToV1(s.waMessages);
      }
      return s;
    });
  },

  mergeSharedWaMessages: (incoming) => {
    if (!Array.isArray(incoming) || incoming.length === 0) return;
    set((prev) => {
      const existingIds = new Set(prev.waMessages.map((m) => m.id));
      const newOnes = incoming.filter((m) => m && m.id && !existingIds.has(m.id));
      if (newOnes.length === 0) return prev;

      const s: SaveState = cloneState(prev);
      s.waMessages = [...s.waMessages, ...newOnes].slice(-80);

      const partnerRole = s.activeRole === 'suami' ? 'istri' : 'suami';
      const relevant = newOnes.filter(
        (m) => !m.isSystem && m.senderId !== s.activeRole && m.senderId !== 'player'
      );
      if (relevant.length > 0 && s.activeModal !== 'phone') {
        s.waUnread = Math.min(99, s.waUnread + relevant.length);
        const latest = relevant[relevant.length - 1];
        const fromPartner = latest.senderId === partnerRole;
        const snippet = latest.sticker ? latest.sticker : latest.text.slice(0, 42);
        s.toast = {
          id: ++toastSeq,
          text: fromPartner
            ? `💬 ${latest.sender}: "${snippet}"`
            : `💬 Pesan baru dari ${latest.sender}`,
          tone: 'info',
        };
      }
      return s;
    });
  },

  toggleWaMute: () => {
    set((prev) => {
      const next = { ...prev, waMuted: !prev.waMuted };
      persist(next);
      return next;
    });
  },
  markWaRead: () => set({ waUnread: 0 }),

  syncRoleMissions: (role) => {
    set((prev) => {
      const needsRegen = prev.missions.some(
        (m) => !m.roleOnly || (m.roleOnly !== 'berdua' && m.roleOnly !== role)
      );
      if (!needsRegen && prev.activeRole === role) return prev;
      const s: SaveState = cloneState(prev);
      s.activeRole = role;
      const cal = getCalendarInfo(s.day);
      const weekNum = Math.floor((s.day - 1) / 7) + 1;
      s.missions = [
        ...createDailyMissions(s.day, role),
        ...createWeeklyMissions(weekNum, role),
        ...createMonthlyMissions(cal.month, role),
      ];
      persist(s);
      return s;
    });
  },

  doRoleMissionAction: (missionId) => {
    const cur = get();
    const targetMission = cur.missions.find((x) => x.id === missionId);
    if (!targetMission || targetMission.claimed || targetMission.progress >= targetMission.target) return;

    // 1) Chat missions: open partner chat with templates; completes when message is actually sent
    if (missionId.includes('_chat_')) {
      (window as unknown as { __oluOpenWaPartner?: boolean }).__oluOpenWaPartner = true;
      set({
        activeModal: 'phone',
        waUnread: 0,
        toast: { id: ++toastSeq, text: '💬 Pilih template pesan atau ketik sendiri untuk mengabari pasangan.', tone: 'info' },
      });
      setTimeout(() => window.dispatchEvent(new CustomEvent('olu:open-wa-partner')), 30);
      return;
    }

    // 2) Cooking & breakfast/bekal missions: open Dapur; completes when player actually cooks!
    if (missionId.includes('_istri_bekal_') || missionId.includes('_masak_istri_sunda_')) {
      set({
        activeModal: 'cooking',
        toast: {
          id: ++toastSeq,
          text: missionId.includes('_istri_bekal_')
            ? '🍱 Masak sarapan & bekal hangat di Dapur (atau kompor 3D) untuk selesaikan misi!'
            : '🍲 Masak 1 resep Sunda di Dapur (atau kompor 3D) untuk selesaikan misi!',
          tone: 'info',
        },
      });
      return;
    }

    // 3) Fridge & kitchen check: opens v1 fridge; completes after closing fridge (or fallback if no bridge)
    if (missionId.includes('_istri_dapur_')) {
      const hasBridge = Boolean(getV1Bridge() && getV1Bridge()?.H.getState().screen === 'game');
      if (hasBridge) {
        set({
          activeModal: null,
          toast: { id: ++toastSeq, text: '📒 Cek isi kulkas & stok dapur dulu — tutup setelah selesai cek!', tone: 'info' },
        });
        openV1Panel('fridge');
        return;
      }
      get().completeV1FridgeCheck();
      return;
    }

    // 4) Motor warm-up (walk out to Pak Darto) & Neighbor greeting missions:
    //    DO NOT complete on click — wait until 3D dialog with the NPC actually finishes!
    if (missionId.includes('_suami_motor_')) {
      const walked = walkToV1Npc('darto');
      if (walked) {
        set({
          activeModal: null,
          toast: {
            id: ++toastSeq,
            text: '🏍️ Berjalan keluar rumah memanaskan motor & menghampiri Pak Darto… Sapa Pak Darto untuk selesaikan misi!',
            tone: 'info',
          },
        });
        return;
      }
      // Fallback only if 3D bridge unavailable
      get().completeV1NpcDialog('darto');
      return;
    }

    if (missionId.includes('_suami_tetangga_') || missionId.includes('_istri_silaturahmi_')) {
      const pool = missionId.includes('_suami_tetangga_') ? ['darto', 'budi', 'raka'] : ['sari', 'ratna', 'nina'];
      const target = pool[(cur.day + cur.completedSceneIds.length) % pool.length];
      const npcName = NPCS.find((n) => n.id === target)?.name ?? 'warga';
      const walked = walkToV1Npc(target);
      if (walked) {
        set({
          activeModal: null,
          toast: {
            id: ++toastSeq,
            text: `🚶 Berjalan menghampiri ${npcName} di desa… Ngobrol dengannya di 3D untuk selesaikan misi!`,
            tone: 'info',
          },
        });
        return;
      }
      get().completeV1NpcDialog(target);
      return;
    }

    // 5) Home chores (Angkat Galon / Rapikan Rumah): walk to/inside the house and finish chore in 2.6s
    if (missionId.includes('_suami_galon_') || missionId.includes('_istri_rapi_')) {
      const walkedHome = walkToV1Place('rumah');
      set({
        activeModal: null,
        toast: {
          id: ++toastSeq,
          text: missionId.includes('_suami_galon_')
            ? '💪 Menuju rumah untuk mengganti galon air & mengecek listrik/pintu…'
            : '🧺 Menuju rumah untuk merapikan ruang tamu & melipat cucian…',
          tone: 'info',
        },
      });
      setTimeout(() => {
        get().completeChoreMission(missionId);
      }, walkedHome ? 2600 : 1200);
      return;
    }

    // Generic fallback for any other role mission
    get().completeChoreMission(missionId);
  },

  completeV1NpcDialog: (npcId) => {
    set((prev) => {
      const hasMotor = prev.missions.some(
        (m) => !m.claimed && m.progress < m.target && m.id.includes('_suami_motor_')
      );
      const hasNeighbor = prev.missions.some(
        (m) =>
          !m.claimed &&
          m.progress < m.target &&
          (m.id.includes('_suami_tetangga_') || m.id.includes('_istri_silaturahmi_'))
      );
      const completeMotor = hasMotor && npcId === 'darto';
      if (!completeMotor && !hasNeighbor) return prev;

      const s: SaveState = cloneState(prev);
      const me = s[s.activeRole];
      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
      const npcName = NPCS.find((n) => n.id === npcId)?.name ?? 'tetangga';

      if (completeMotor) {
        bumpMission(s, (id) => id.includes('_suami_motor_') || id.startsWith('w_masak_suami_siaga_'));
        modEmotions(me, { lelah: 2 });
        modEmotions(partner, { percaya: 3, rindu: -4 });
      }
      if (hasNeighbor) {
        bumpMission(s, (id) => id.includes('_suami_tetangga_') || id.includes('_istri_silaturahmi_'));
      }
      if (s.npcRelations[npcId] !== undefined) {
        s.npcRelations[npcId] = clamp(s.npcRelations[npcId] + 2, 0, 100);
      }

      s.toast = {
        id: ++toastSeq,
        text: completeMotor
          ? '🏍️ Motor sudah dipanaskan & selesai ngobrol dengan Pak Darto! Tekan Klaim untuk Koin Cinta.'
          : `🤝 Selesai menyapa ${npcName} di desa! Misi harian selesai, tekan Klaim.`,
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  completeV1Cooking: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const me = s[s.activeRole];
      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
      s.cookedToday = true;
      s.cookedRecipesCount += 1;
      bumpMission(
        s,
        (id) =>
          id.startsWith('d_masak_') ||
          id.startsWith('w_masak_') ||
          id.startsWith('d_sarapan_istri_bekal_')
      );
      modEmotions(me, { lelah: 2 });
      modEmotions(partner, { percaya: 3, rindu: -6 });
      s.toast = {
        id: ++toastSeq,
        text: '🍲 Masakan di dapur 3D selesai! Misi memasak/bekal tuntas, tekan Klaim.',
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  completeV1FridgeCheck: () => {
    set((prev) => {
      const hasFridgeMission = prev.missions.some(
        (m) => !m.claimed && m.progress < m.target && m.id.includes('_istri_dapur_')
      );
      if (!hasFridgeMission) return prev;
      const s: SaveState = cloneState(prev);
      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];
      bumpMission(s, (id) => id.includes('_istri_dapur_'));
      modEmotions(partner, { percaya: 4 });
      s.toast = {
        id: ++toastSeq,
        text: '📒 Stok kulkas & dapur sudah dicek! Misi harian selesai, tekan Klaim.',
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  completeChoreMission: (missionId) => {
    set((prev) => {
      const target = prev.missions.find((x) => x.id === missionId);
      if (!target || target.claimed || target.progress >= target.target) return prev;
      const s: SaveState = cloneState(prev);
      const m = s.missions.find((x) => x.id === missionId);
      if (!m) return prev;
      m.progress = m.target;
      const me = s[s.activeRole];
      const partner = s[s.activeRole === 'suami' ? 'istri' : 'suami'];

      if (missionId.includes('_suami_galon_')) {
        modEmotions(me, { lelah: 4 });
        modEmotions(partner, { percaya: 4, kesal: -5 });
        bumpMission(s, (id) => id.startsWith('w_masak_suami_siaga_'));
        s.toast = {
          id: ++toastSeq,
          text: '💪 Galon terpasang, token listrik aman, pintu terkunci rapi! Tekan Klaim.',
          tone: 'good',
        };
      } else if (missionId.includes('_istri_rapi_')) {
        modEmotions(me, { lelah: 3, kesal: -5 });
        modEmotions(partner, { kesal: -4, rindu: -4 });
        s.toast = {
          id: ++toastSeq,
          text: '🧺 Ruang tamu rapi & jemuran terlipat wangi! Tekan Klaim.',
          tone: 'good',
        };
      } else {
        s.toast = {
          id: ++toastSeq,
          text: `Tugas "${m.title}" selesai! Tekan KLAIM untuk ambil hadiah.`,
          tone: 'good',
        };
      }
      persist(s);
      return s;
    });
  },

  claimMission: (missionId, dualClaim = false) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const m = s.missions.find((x) => x.id === missionId);
      if (!m || m.claimed || m.progress < m.target) return prev;

      m.claimed = true;
      if (m.rewardCoins) {
        const bonus = dualClaim ? Math.round(m.rewardCoins * 0.5) : 0;
        s.loveCoins += m.rewardCoins + bonus;
      }
      if (m.rewardMoney) {
        // Economy cap: max Rp200.000/month from mission money
        const allowed = Math.max(0, Math.min(m.rewardMoney, 200000 - s.monthlyMissionMoneyEarned));
        if (allowed > 0) {
          s.monthlyMissionMoneyEarned += allowed;
          addLedger(s, `Hadiah Misi: ${m.title}`, allowed, 'hadiah');
        }
      }
      if (m.rewardRecipeId && !s.unlockedRecipes.includes(m.rewardRecipeId)) {
        s.unlockedRecipes = [...s.unlockedRecipes, m.rewardRecipeId];
      }
      s.toast = {
        id: ++toastSeq,
        text: dualClaim
          ? `Klaim Berdua! Bonus +50% Koin Cinta dari "${m.title}"!`
          : `Hadiah "${m.title}" berhasil diklaim!`,
        tone: 'good',
      };
      persist(s);
      return s;
    });
  },

  collectMailbox: (mailId) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const item = s.mailbox.find((m) => m.id === mailId);
      if (!item || item.collected) return prev;
      item.collected = true;
      if (item.coins) s.loveCoins += item.coins;
      if (item.money) addLedger(s, item.title, item.money, 'hadiah');
      if (item.recipeId && !s.unlockedRecipes.includes(item.recipeId)) {
        s.unlockedRecipes = [...s.unlockedRecipes, item.recipeId];
      }
      s.toast = { id: ++toastSeq, text: `Isi Kotak Surat "${item.title}" diambil!`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  proposeFurniture: (furnitureId, note) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const item = FURNITURE_MAP[furnitureId];
      if (!item || s.house.furnitureOwned.includes(furnitureId)) return prev;
      if (s.loveCoins < item.coinCost) {
        s.toast = { id: ++toastSeq, text: `Koin Cinta belum cukup (butuh ${item.coinCost}).`, tone: 'warn' };
        return s;
      }
      s.pendingFurniture = { furnitureId, proposedBy: s.activeRole, note: note.trim() || 'Gimana kalau kita pasang ini di rumah?' };
      persist(s);
      return s;
    });
  },

  respondFurnitureProposal: (approve) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const prop = s.pendingFurniture;
      if (!prop) return prev;
      const item = FURNITURE_MAP[prop.furnitureId];
      s.pendingFurniture = null;
      if (approve && item && s.loveCoins >= item.coinCost) {
        s.loveCoins -= item.coinCost;
        s.house.furnitureOwned = [...s.house.furnitureOwned, item.id];
        modEmotions(s.suami, { percaya: 4, rindu: -4 });
        modEmotions(s.istri, { percaya: 4, rindu: -4 });
        s.toast = { id: ++toastSeq, text: `Sepakat! ${item.name} langsung terpasang di rumah 3D!`, tone: 'good' };
      } else {
        s.toast = { id: ++toastSeq, text: 'Usulan furnitur ditunda—bisa pilih model lain bersama.', tone: 'info' };
      }
      persist(s);
      return s;
    });
  },

  visitNpc: (npcId, choiceIdx) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const npc = NPCS.find((n) => n.id === npcId);
      const ch = npc?.weekendChoices[choiceIdx];
      if (!npc || !ch) return prev;
      if (ch.moneyDelta && ch.moneyDelta < 0 && s.money < Math.abs(ch.moneyDelta)) {
        s.toast = { id: ++toastSeq, text: 'Uang belum cukup.', tone: 'warn' };
        return s;
      }
      if (ch.moneyDelta) addLedger(s, `Bersama ${npc.name}`, ch.moneyDelta, 'belanja');
      s.npcRelations[npc.id] = clamp((s.npcRelations[npc.id] ?? 20) + ch.relDelta);
      if (ch.lelahDelta) modEmotions(s[s.activeRole], { lelah: ch.lelahDelta });
      if (ch.rinduDelta) {
        modEmotions(s.suami, { rindu: ch.rinduDelta });
        modEmotions(s.istri, { rindu: ch.rinduDelta });
      }
      if (ch.percayaDelta) {
        modEmotions(s.suami, { percaya: ch.percayaDelta });
        modEmotions(s.istri, { percaya: ch.percayaDelta });
      }
      bumpMission(s, (id) => id.startsWith('d_warga_'));
      s.toast = { id: ++toastSeq, text: `${npc.name}: "${ch.reply}"`, tone: 'good' };
      persist(s);
      return s;
    });
  },

  doWeekendActivity: (activityId) => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      const act = WEEKEND_ACTIVITIES.find((a) => a.id === activityId);
      if (!act) return prev;
      if (act.cost > 0 && s.money < act.cost) {
        s.toast = { id: ++toastSeq, text: 'Uang belum cukup untuk aktivitas ini.', tone: 'warn' };
        return s;
      }
      if (act.cost > 0) addLedger(s, act.title, -act.cost, 'belanja');
      modEmotions(s.suami, { lelah: act.lelahDelta, rindu: act.rinduDelta, percaya: act.percayaDelta, kesal: act.kesalDelta });
      modEmotions(s.istri, { lelah: act.lelahDelta, rindu: act.rinduDelta, percaya: act.percayaDelta, kesal: act.kesalDelta });
      if (act.npcBonusAll) {
        for (const n of NPCS) s.npcRelations[n.id] = clamp((s.npcRelations[n.id] ?? 20) + act.npcBonusAll);
      }
      s.weekendActivityDoneToday = true;
      s.phase = 'sore';
      s.clockMinutes = 1020;
      bumpMission(s, (id) => id.startsWith('d_tepat_') || id.startsWith('w_weekend_'));
      s.toast = { id: ++toastSeq, text: act.resultText, tone: 'good' };
      persist(s);
      return s;
    });
  },

  preparePromisedSurprise: () => {
    set((prev) => {
      const s: SaveState = cloneState(prev);
      if (s.money < 35000) {
        s.toast = { id: ++toastSeq, text: 'Butuh Rp35.000 untuk menyiapkan kejutan ulang tahun.', tone: 'warn' };
        return s;
      }
      addLedger(s, 'Kejutan ulang tahun pasangan', -35000, 'belanja');
      s.flags.JANJI_KEJUTAN_BESOK = 0;
      modEmotions(s.istri, { kesal: -25, rindu: -15, percaya: 10 });
      s.toast = { id: ++toastSeq, text: 'Kejutan ulang tahun berhasil! Pasangan terharu banget! 🎂', tone: 'good' };
      persist(s);
      return s;
    });
  },
}));

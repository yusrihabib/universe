export type Role = 'suami' | 'istri';

export type DayPhase =
  | 'pagi'      // 05.00 - 07.00 Subuh, mandi, sarapan, bekal, pamitan
  | 'berangkat' // 07.00 - 08.00 Berangkat (bisa macet/hujan/ban bocor)
  | 'kerja'     // 08.00 - 16.00 Di kantor (3 kejadian pilihan) / akhir pekan
  | 'pulang'    // 16.00 - 17.00 Pulang; bisa mampir beli martabak
  | 'sore'      // 17.00 - 21.00 Obrolan pulang kerja, masak, WA, tetangga
  | 'malam';    // 21.00 Ngobrol di kasur, tidur

export type Weather = 'cerah' | 'mendung' | 'hujan';

export interface Emotions {
  lelah: number;   // 0 - 100
  kesal: number;   // 0 - 100
  rindu: number;   // 0 - 100
  percaya: number; // 0 - 100
}

export interface CharacterLook {
  skin: string;
  hairColor: string;
  outfitColor: string;
  hijab: boolean;
  hijabColor: string;
}

export type JobRank = 'Staf' | 'Senior' | 'Supervisor';

export interface CareerState {
  jobId: string | null;
  jobName: string;
  companyName: string;
  baseSalary: number;
  rank: JobRank;
  startDay: number;
  daysWorkedTotal: number;
  daysWorkedThisMonth: number;
  performanceScore: number;
  lateCountThisMonth: number;
  overtimeBonusThisMonth: number;
  probationDone: boolean;
  cvHonest: boolean | null;
  applicationsToday: number;
  appliedJobIds: string[];
  pendingInterviewJobId: string | null;
  interviewDay: number | null;
  rejectCount: number;
  interviewBonus: number;
  resigned: boolean;
}

export interface CharacterState {
  role: Role;
  name: string;
  look: CharacterLook;
  personalMoney: number; // Dompet pribadi terpisah dari Uang Bersama
  emotions: Emotions;
  career: CareerState;
  jengkolBreathUntilDay: number;
  brushedTeethToday: boolean;
}

export interface StoryFlags {
  RAHASIA_AMPLOP: boolean;
  PS5: boolean;
  PS5_RAHASIA: boolean;
  PANGANDARAN: boolean;
  BELA_PASANGAN: boolean;
  DAMAI_PAGAR: boolean;
  BANTU_NINA_RAKA: boolean;
  TEMAN_MIMIN: boolean;
  PUNYA_BAYI: boolean;
  TOLONG_ASEP: boolean;
  PUNYA_WARUNG: boolean;
  // Additional Musim 1 callbacks
  TENANG_ADA_AA: boolean;
  DISKON_KOMPOR: boolean;
  FOTO_MIRING_IYA: boolean;
  KAFE_MAYA_INFO_MISSED: boolean;
  SIMPAN_ARISAN_SENDIRI: boolean;
  JANJI_KEJUTAN_BESOK: number; // day number when surprise is due, 0 if none
  ATAP_BOCOR_EMBER: boolean;
  LAYAR_RETAK_UNTIL_DAY: number;
  UANG_JAJAN_OPEN: boolean;
  SISTEM_AMPLOP_OPEN: boolean;
  BUKU_KAS_OPEN: boolean;
  COBEK_WARISAN: boolean;
  DUA_CELENGAN_ACTIVE: boolean;
  PS5_BEKAS_RISK_DAY: number;
  WARGA_TETAP: boolean;
  // Musim 2 flags (Bab 7-12 & Jalur Berdua)
  TANPA_ANAK_PERMANEN?: boolean;
  JALUR_BERDUA?: boolean;
  NEXT_BABY_ASK_DAY?: number;
  BABY_NAME?: string;
  SIAP_LAHIRAN?: number;
  BAYI_BAGI_JADWAL?: 'bagi' | 'istri' | 'suami' | '';
  KANTOR_PENDAM?: boolean;
  WARUNG_TYPE?: 'none' | 'sunda' | 'maya' | 'ratna';
  WARUNG_PLAN?: 'none' | 'resign' | 'weekend' | 'asep';
  WARUNG_UTANG_RULE?: boolean;
  MANGGA_CURI?: boolean;
  BAB12_PLAN?: 0 | 1 | 2 | 3;
  ENDING_TYPE?: '' | 'A' | 'B' | 'C';
  KUCING_CICILAN?: boolean;
  // Prompt 4 bridge & ending flags
  J7_PROMISE?: '' | 'laut_dulu' | 'dua_celengan' | 'jangan_rahasia';
  AMPLOP_CLUE_1?: boolean;
  AMPLOP_CLUE_2?: boolean;
  CELENGAN_FOCUS?: '' | 'seimbang' | 'ikan' | 'robot';
  MUSIM1_ENDING?: '' | 'A' | 'B' | 'C';
}

export type BedType = 'none' | 'lipat' | 'bekas_raka' | 'baru';
export type YardType = 'kosong' | 'kebun' | 'taman' | 'teras';

export interface HouseState {
  doorOpened: boolean;
  bed: BedType;
  weddingPhoto: boolean;
  weddingPhotoStraight: boolean;
  stove: boolean;
  yard: YardType;
  furnitureOwned: string[]; // IDs of consensus-bought furniture
  ps5Installed: boolean;
  beachFrame: boolean;
  psMiniDecor: boolean;
  wallColor: string;
  floorColor: string;
  houseTier: number; // 0 = kontrakan kosong, 1 = terisi, 2 = halaman jadi
}

export interface BudgetEntry {
  id: string;
  day: number;
  label: string;
  amount: number; // positive = income, negative = expense
  category: 'gaji' | 'makan' | 'transport' | 'tagihan' | 'belanja' | 'kejadian' | 'hadiah' | 'cicilan';
}

export interface PaySlip {
  month: number;
  day: number;
  role: Role;
  name: string;
  company: string;
  rank: JobRank;
  daysWorked: number;
  basePay: number;
  overtime: number;
  lateDeduction: number;
  netPay: number;
}

export interface PayLaterPlan {
  item: string;
  monthlyAmount: number;
  remainingMonths: number;
}

export interface PiggyBanks {
  lautTarget: number;
  lautSaved: number;
  ps5Target: number;
  ps5Saved: number;
}

export interface WaMessage {
  id: string;
  day: number;
  time: string;
  sender: string;
  senderId: string;
  text: string;
  deleted?: boolean;
  isSystem?: boolean;
  isPlayer?: boolean;
  sticker?: string;
  channel: 'warga' | 'pasangan' | 'japri';
  japriNpcId?: string;
  readBy?: number;
}

export interface MissionItem {
  id: string;
  scope: 'harian' | 'mingguan' | 'bulanan';
  roleOnly?: Role | 'berdua';
  actionLabel?: string;
  title: string;
  desc: string;
  target: number;
  progress: number;
  rewardCoins?: number;
  rewardMoney?: number;
  rewardRecipeId?: string;
  rewardFurnitureId?: string;
  claimed: boolean;
  partnerClaimed?: boolean;
}

export interface MailboxItem {
  id: string;
  day: number;
  title: string;
  desc: string;
  coins?: number;
  money?: number;
  recipeId?: string;
  furnitureId?: string;
  collected: boolean;
}

export type CharacterAnim =
  | 'idle'
  | 'wave'
  | 'laugh'
  | 'shy'
  | 'think'
  | 'tired'
  | 'hug'
  | 'surprised'
  | 'nod'
  | 'sleep';

export type SceneSpeakerKey =
  | 'suami'
  | 'istri'
  | 'bu_sari'
  | 'pak_darto'
  | 'pak_budi'
  | 'bu_mimin'
  | 'bu_ratna'
  | 'raka'
  | 'narasi';

export interface SceneCameraShot {
  target: 'wide' | 'suami' | 'istri' | 'bu_sari' | 'door' | 'bed' | 'wall';
  zoom?: number;
  offsetX?: number;
  offsetY?: number;
}

export interface SceneCastPose {
  role: 'suami' | 'istri' | 'bu_sari' | 'pak_darto';
  x: number;
  z: number;
  face?: number;
  anim?: CharacterAnim;
}

export interface SceneLine {
  speaker: string;
  speakerKey?: SceneSpeakerKey;
  text: string;
  tone?: 'narasi' | 'wa' | 'bisik' | 'normal';
  anim?: CharacterAnim;
  camera?: SceneCameraShot;
}

export interface SceneCinematicMeta {
  location: string;
  clockMin: number; // absolute or time-of-day minutes (0..1439 or day offset)
  cast: SceneCastPose[];
  initialCamera: SceneCameraShot;
  isMajorChoice?: boolean;
  majorWaitHours?: number;
}

export interface ChoiceOption {
  id: string;
  label: string;
  sub?: string;
  isDefault?: boolean; // (*) for BERDUA fallback
  cost?: number;
  minMoney?: number;
  disabledReason?: string;
  reactions?: SceneLine[];
  toastNote?: string;
  isMajorMemory?: boolean;
}

export interface ActiveScene {
  id: string;
  kind: 'story' | 'card' | 'emotion' | 'afterwork' | 'weekend' | 'office';
  chapter?: number;
  title: string;
  subtitle?: string;
  chooser: 'suami' | 'istri' | 'berdua';
  timedSeconds?: number;
  lines: SceneLine[];
  hint?: string;
  choices: ChoiceOption[];
  cardId?: string;
  isDrama?: boolean;
  cinematic?: SceneCinematicMeta;
}

export interface PendingFurnitureProposal {
  furnitureId: string;
  proposedBy: Role;
  note: string;
}

export type ActiveModal =
  | null
  | 'phone'
  | 'budget'
  | 'career'
  | 'cooking'
  | 'missions'
  | 'furniture'
  | 'npcs'
  | 'mailbox'
  | 'settings'
  | 'emotions'
  | 'season1_end'
  | 'baby_name'
  | 'birth_bag'
  | 'season2_end';

export interface SaveState {
  version: number;
  worldCode?: string;
  started: boolean;
  playMode: 'solo' | 'berdua_lokal';
  activeRole: Role; // Which player is currently controlling (switchable in berdua_lokal)
  day: number; // 1..280+ (Hari 1 = Senin)
  phase: DayPhase;
  clockMinutes: number; // 300 (05:00) .. 1380 (23:00)
  weather: Weather;
  chapter: number; // 1..12
  season: number; // 1..2
  season1Completed: boolean;
  season2Completed?: boolean;
  freePlay: boolean;
  spotlightDone: boolean;
  spotlightStep: number; // -1 when inactive, 0..5 during tour

  money: number;
  loveCoins: number;
  monthlyCardCostSpent: number;
  monthlyMissionMoneyEarned: number;
  rantangCount: number;
  billsPaidMonth: number; // last month bills were paid
  billsDueNow: boolean;
  payLater: PayLaterPlan | null;
  piggyBanks: PiggyBanks;

  suami: CharacterState;
  istri: CharacterState;
  flags: StoryFlags;
  house: HouseState;
  npcRelations: Record<string, number>; // -20 .. 100
  unlockedRecipes: string[];
  cookedRecipesCount: number;
  cookedToday: boolean;
  workedToday: boolean;
  afterWorkDoneToday: boolean;
  weekendActivityDoneToday: boolean;

  completedSceneIds: string[];
  pendingSceneQueue: ActiveScene[];
  activeScene: ActiveScene | null;
  lastCardDay: number;
  cardLastSeenDay: Record<string, number>;
  lastDramaDay: number;
  kesalReasons: Record<Role, string[]>;
  afterWorkHistory: Record<string, number>; // variationId -> lastDay

  waMessages: WaMessage[];
  waMuted: boolean;
  waUnread: number;

  missions: MissionItem[];
  mailbox: MailboxItem[];
  ledger: BudgetEntry[];
  paySlips: PaySlip[];
  pendingFurniture: PendingFurnitureProposal | null;

  // Office mini-shift state
  officeEventsRemaining: number;
  officeMoodToday: 'baik' | 'buruk' | 'biasa';
  officeSummaryToday: string;

  // Pending mini-game trigger from story (e.g. Sayur Asem in 3.3 or Nasi Liwet in 4.1)
  storyCookRecipeId: string | null;
  storyCookContext: 'bab3_perdana' | 'bab4_syukuran' | null;

  toast: { id: number; text: string; tone?: 'info' | 'good' | 'warn' | 'drama' } | null;
  activeModal: ActiveModal;
}

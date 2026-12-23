interface V1Bridge {
  H: { getState: () => { screen: string; panel: string | null }; subscribe: (fn: () => void) => () => void };
  V: { getState: () => { code: string; members: Record<string, { nick: string; name: string; coins: number }> }; subscribe: (fn: () => void) => () => void };
  cj: { getState: () => { id: string; me: { id: string; nick: string; name: string; coins: number } | null }; subscribe: (fn: () => void) => () => void };
  lj: { getState: () => { partner: { nick: string; name: string } | null }; subscribe: (fn: () => void) => () => void };
  Y: (op: Record<string, unknown>, cb?: (ok: boolean) => void) => void;
  U: (msg: string, icon?: string) => void;
  pj: (panel: string | null, data?: unknown) => void;
}

declare global {
  interface Window {
    __OLU_BRIDGE__?: V1Bridge;
  }
}

export function getV1Bridge(): V1Bridge | null {
  return window.__OLU_BRIDGE__ ?? null;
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

export function syncV2MoneyToV1(jointMoney: number, personalMoney = 0) {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;
  b.Y({ t: 'v2Patch', setFamilyCoins: jointMoney, setCoins: personalMoney });
}

export function clearV1PurchaseHistoryForWorld(worldCode: string) {
  if (!worldCode) return;
  try {
    localStorage.setItem(`olu:ewallet:${worldCode}`, JSON.stringify({ dana: 0, gopay: 0, logs: [] }));
    localStorage.setItem(`olu:shoppy:${worldCode}`, JSON.stringify([]));
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(`olu:bills:${worldCode}:`)) keysToRemove.push(k);
    }
    for (const k of keysToRemove) localStorage.removeItem(k);
  } catch {
    // ignore storage errors
  }
}

export function syncEmptyDay1HouseToV1(worldCode = '') {
  const b = getV1Bridge();
  if (!b || b.H.getState().screen !== 'game') return;
  clearV1PurchaseHistoryForWorld(worldCode || b.V.getState().code);
  b.Y({
    t: 'v2Patch',
    clearToEmptyHouse: true,
    clearHistory: true,
    setFamilyCoins: 1000000,
    setCoins: 0,
  });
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

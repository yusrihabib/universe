import { useEffect, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { openV1Panel } from '../bridge/v1Bridge';

interface TourStepDef {
  selector: string;
  title: string;
  desc: string;
  v1Panel?: string;
  v1PanelData?: string;
  v2Modal?: 'budget' | 'missions' | 'furniture' | 'cooking' | 'career';
  actionLabel?: string;
}

const STEPS: TourStepDef[] = [
  {
    selector: '.pill.me, .me-info',
    title: '1/6 · Profil & Kebutuhan Karakter',
    desc: 'Ketuk di sini untuk cek Level, Ganti Baju, Pengaturan, serta pantau Energi (E), Kenyang (K), dan Mood (M) karaktermu.',
    v1Panel: 'profile',
    actionLabel: 'Intip Profil',
  },
  {
    selector: '.pill.coins',
    title: '2/6 · Dompet, Tabungan & Bayar Pajak Bulanan',
    desc: 'Saldo rumah tangga ada di sini! Ketuk untuk menabung bersama & membayar Tagihan/Pajak bulanan (Listrik, WiFi, PDAM, PBB) mulai Hari 29.',
    v1Panel: 'wallet',
    v1PanelData: 'tagihan',
    actionLabel: 'Lihat Tab Tagihan',
  },
  {
    selector: 'button[aria-label="HP SunnyPhone"]',
    title: '3/6 · Tombol HP (SunnyPhone & WA Sunny)',
    desc: 'Ketuk tombol HP ini untuk membuka WA Sunny (grup Warga Sunnyvale & chat pasangan), Shoppy, SunnyJek, dan e-wallet!',
    v1Panel: 'phone',
    actionLabel: 'Buka HP Sekarang',
  },
  {
    selector: '.dock',
    title: '4/6 · Menu Utama Desa (Dunia, Jurnal, Tas, Keluarga)',
    desc: 'Gunakan dock ini untuk buka Peta Desa (Dunia), cek Misi (Jurnal), isi Tas, serta mengelola Keluarga & Rumah.',
  },
  {
    selector: '.v2-bar',
    title: '5/6 · Panel Cerita v2 (Bab 1–6, 4 Emosi & Masak Sunda)',
    desc: 'Ini pusat petualangan v2! Pantau 4 emosi (Lelah, Kesal, Rindu, Percaya), lanjutkan naskah Bab 1–6, masak 7 resep Sunda, CV & interview, dan klaim Koin Cinta.',
    v2Modal: 'missions',
    actionLabel: 'Buka Misi v2',
  },
  {
    selector: '.v2-furn-btn',
    title: '6/6 · Furnitur [PILIH: BERDUA] dari Rumah Kosong',
    desc: 'Rumahmu mulai benar-benar kosong! Kumpulkan Koin Cinta lalu ajukan furnitur di sini—setelah disepakati berdua, barangnya langsung muncul di rumah 3D!',
    v2Modal: 'furniture',
    actionLabel: 'Lihat Katalog',
  },
];

export function SpotlightTour() {
  const step = useGameStore((s) => s.spotlightStep);
  const nextSpotlight = useGameStore((s) => s.nextSpotlight);
  const skipSpotlight = useGameStore((s) => s.skipSpotlight);
  const setModal = useGameStore((s) => s.setModal);

  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (step < 0 || step >= STEPS.length) return;
    const update = () => {
      const el = document.querySelector(STEPS[step].selector);
      if (el) setRect(el.getBoundingClientRect());
      else setRect(null);
    };
    update();
    const t = setTimeout(update, 180);
    window.addEventListener('resize', update);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', update);
    };
  }, [step]);

  if (step < 0 || step >= STEPS.length) return null;
  const cur = STEPS[step];

  const pad = 6;
  const ringStyle = rect
    ? {
        left: Math.max(4, rect.left - pad),
        top: Math.max(4, rect.top - pad),
        width: rect.width + pad * 2,
        height: rect.height + pad * 2,
      }
    : { left: '50%', top: '40%', width: 0, height: 0 };

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const tipWidth = Math.min(340, vw - 24);
  const placeAbove = rect ? rect.bottom > vh * 0.56 : false;
  const tipLeft = rect
    ? Math.max(12, Math.min(vw - tipWidth - 12, rect.left + rect.width / 2 - tipWidth / 2))
    : Math.max(12, (vw - tipWidth) / 2);
  const tipTop = rect
    ? placeAbove
      ? Math.max(12, rect.top - 186)
      : Math.min(vh - 196, rect.bottom + 14)
    : vh * 0.42;

  return (
    <div className="v2-spotlight-overlay" role="dialog" aria-label="Panduan Visual Interaktif">
      <div className="v2-spotlight-ring" style={ringStyle} />
      <div className="v2-spotlight-tip" style={{ left: tipLeft, top: tipTop }}>
        <h4>{cur.title}</h4>
        <p>{cur.desc}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <button className="btn ghost sm" onClick={skipSpotlight}>
            Lewati
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {cur.actionLabel && (
              <button
                className="btn sm gold"
                onClick={() => {
                  skipSpotlight();
                  if (cur.v1Panel) openV1Panel(cur.v1Panel, cur.v1PanelData);
                  else if (cur.v2Modal) setModal(cur.v2Modal);
                }}
              >
                {cur.actionLabel}
              </button>
            )}
            <button className="btn primary sm" onClick={nextSpotlight}>
              {step === STEPS.length - 1 ? 'Siap Bermain!' : 'Lanjut →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useGameStore } from '../store/useGameStore';

interface TourStepDef {
  selector: string;
  title: string;
  desc: string;
  openModalOnAction?: 'budget' | 'phone' | 'missions' | 'furniture';
  actionLabel?: string;
}

const STEPS: TourStepDef[] = [
  {
    selector: '[data-tour="clock"]',
    title: '1/6 · Jam & Kalender 28 Hari',
    desc: '1 bulan = 28 hari. Gajian tiap Hari 26 (Jumat), tagihan tiap Hari 29. Gunakan tombol fase di bawah layar untuk lanjut cepat!',
  },
  {
    selector: '[data-tour="wallet"]',
    title: '2/6 · Dompet, Buku Kas & Tagihan Pajak',
    desc: 'Ketuk saldo ini untuk melihat Buku Kas, Sistem Amplop, Dua Celengan, dan membayar Tagihan/Pajak bulanan.',
    openModalOnAction: 'budget',
    actionLabel: 'Intip Buku Kas',
  },
  {
    selector: '[data-tour="emotions"]',
    title: '3/6 · 4 Emosi (Mesin Drama)',
    desc: 'Pantau Lelah, Kesal, Rindu, & Percaya! Jika Kesal menumpuk sampai 40/70/90, pasangan bisa marah dengan sebab yang nyata.',
  },
  {
    selector: '[data-tour="mission"]',
    title: '4/6 · Misi Cerita & Klaim Koin Cinta',
    desc: 'Ikuti alur Bab 1–6 di kotak ini. Buka Jurnal untuk menekan tombol KLAIM Koin Cinta (bonus +50% kalau Klaim Berdua!).',
    openModalOnAction: 'missions',
    actionLabel: 'Buka Misi',
  },
  {
    selector: '[data-tour="phone"]',
    title: '5/6 · HP SunnyPhone & Grup WA Warga',
    desc: 'Ketuk tombol HP ini untuk membuka Grup WA Warga Sunnyvale, Slip Gaji bulanan, Kotak Surat hadiah, dan Radio Rumah!',
    openModalOnAction: 'phone',
    actionLabel: 'Coba Buka HP',
  },
  {
    selector: '[data-tour="dock"]',
    title: '6/6 · Menu Bawah: Rumah, Masak, Karier, Warga',
    desc: 'Beli furnitur berdua [PILIH: BERDUA], masak 7 resep Sunda autentik, kirim CV & interview kerja, serta kunjungi 9 tetangga!',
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
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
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
  const tipWidth = Math.min(330, vw - 24);
  const placeAbove = rect ? rect.bottom > vh * 0.58 : false;
  const tipLeft = rect
    ? Math.max(12, Math.min(vw - tipWidth - 12, rect.left + rect.width / 2 - tipWidth / 2))
    : Math.max(12, (vw - tipWidth) / 2);
  const tipTop = rect
    ? placeAbove
      ? Math.max(12, rect.top - 178)
      : Math.min(vh - 190, rect.bottom + 14)
    : vh * 0.45;

  return (
    <div className="spotlight-overlay" role="dialog" aria-label="Panduan Interaktif">
      <div className="spotlight-ring" style={ringStyle} />
      <div className="spotlight-tip" style={{ left: tipLeft, top: tipTop }}>
        <h4>{cur.title}</h4>
        <p>{cur.desc}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <button className="btn ghost sm" onClick={skipSpotlight}>
            Lewati
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {cur.openModalOnAction && (
              <button
                className="btn sm gold"
                onClick={() => {
                  skipSpotlight();
                  setModal(cur.openModalOnAction!);
                }}
              >
                {cur.actionLabel}
              </button>
            )}
            <button className="btn primary sm" onClick={nextSpotlight}>
              {step === STEPS.length - 1 ? 'Mulai Main!' : 'Lanjut →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

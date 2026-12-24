import { useEffect, useState } from 'react';
import { Heart, MessageCircle, X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { getV1WorldSnapshot } from '../bridge/v1Bridge';

const PREF_KEY = 'olu_v2_onboard_hints';

function readSeen(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function saveSeen(map: Record<string, boolean>) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(map));
  } catch {
    // ignore storage limits
  }
}

/**
 * PROMPT 5: Replaces the old 4/5-step tutorial modal with:
 * - Action-based movement nudge after Scene 1.1 (auto-hides on first drag/move)
 * - First-night "Undang pasanganmu" card with WhatsApp share button after Scene 1.5
 * - Single-sentence contextual unlock hints when each feature enters the story (Day 2, Day 3, Day 27)
 */
export function SpotlightTour() {
  const day = useGameStore((s) => s.day);
  const completedSceneIds = useGameStore((s) => s.completedSceneIds);
  const activeScene = useGameStore((s) => s.activeScene);
  const activeModal = useGameStore((s) => s.activeModal);
  const worldCode = useGameStore((s) => s.worldCode);

  const [seen, setSeen] = useState<Record<string, boolean>>(() => readSeen());
  const [hasMoved, setHasMoved] = useState(false);

  const markSeen = (key: string) => {
    setSeen((prev) => {
      if (prev[key]) return prev;
      const next = { ...prev, [key]: true };
      saveSeen(next);
      return next;
    });
  };

  // Detect player movement/drag to dismiss the movement nudge automatically
  useEffect(() => {
    if (seen.move || hasMoved) return;
    const onMove = () => {
      setHasMoved(true);
      markSeen('move');
    };
    window.addEventListener('pointermove', onMove, { passive: true, once: true });
    window.addEventListener('keydown', onMove, { once: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onMove);
    };
  }, [seen.move, hasMoved]);

  if (activeScene || activeModal) return null;

  // 1) Action-based movement nudge right after opening the stuck door (Scene 1.1)
  if (day === 1 && completedSceneIds.includes('1.1') && !completedSceneIds.includes('1.2') && !seen.move) {
    return (
      <div className="onboard-nudge" role="status" onClick={() => markSeen('move')}>
        Geser layar atau sentuh analog untuk masuk ke rumah kosong.
      </div>
    );
  }

  // 2) First-night memory & "Undang Pasanganmu" WhatsApp share card after Scene 1.5
  if (day === 1 && completedSceneIds.includes('1.5') && !seen.invite_h1) {
    const snap = getV1WorldSnapshot();
    const code = worldCode || snap?.code || '';
    const link = `https://yusrihabib.github.io/universe/${code ? `?code=${encodeURIComponent(code)}` : ''}`;
    const msg = encodeURIComponent(
      `Sayang, malam pertama di rumah kecil kita di Our Little Universe udah tersimpan! Yuk masuk bareng lewat link ini${code ? ` (kode: ${code})` : ''}:\n${link}`
    );
    const waUrl = `https://wa.me/?text=${msg}`;

    return (
      <div className="modal-backdrop" onClick={() => markSeen('invite_h1')}>
        <div className="modal-card invite-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Undang pasanganmu">
          <div className="modal-head">
            <h3>
              <Heart size={18} /> Kenangan Pertama Tersimpan
            </h3>
            <button className="btn icon-close" onClick={() => markSeen('invite_h1')} aria-label="Tutup">
              <X size={18} />
            </button>
          </div>
          <div className="modal-body" style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--muted)', lineHeight: 1.5 }}>
              Malam pertama di rumah kontrakan selesai! Ajak pasanganmu bergabung supaya cerita berikutnya bisa dipilih berdua.
            </p>
            {code && (
              <div className="sub-card" style={{ background: '#FFF6E5', fontSize: 13.5, fontWeight: 800 }}>
                Kode Rumah: <span style={{ color: 'var(--terracotta)', letterSpacing: 1 }}>{code}</span>
              </div>
            )}
            <div style={{ display: 'grid', gap: 8 }}>
              <a
                className="btn sage full"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => markSeen('invite_h1')}
                style={{ textDecoration: 'none' }}
              >
                <MessageCircle size={16} /> Undang lewat WhatsApp
              </a>
              <button className="btn ghost full" onClick={() => markSeen('invite_h1')}>
                Nanti saja
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3) Single-sentence progressive unlock hints (max 1 line, shown once per milestone day)
  const hint =
    day === 2 && !seen.hint_hp
      ? { key: 'hint_hp', text: 'HP sudah aktif — buka untuk membaca sambutan grup warga.' }
      : day === 3 && !seen.hint_career
      ? { key: 'hint_career', text: 'Menu Karier terbuka — kirim CV dari HP untuk mulai bekerja.' }
      : day === 27 && !seen.hint_cook
      ? { key: 'hint_cook', text: 'Dapur siap dipakai — ketuk kompor atau Dapur di Jurnal untuk masak perdana.' }
      : null;

  if (hint) {
    return (
      <div className="onboard-nudge" role="status" onClick={() => markSeen(hint.key)}>
        <span>{hint.text}</span>
        <X size={14} style={{ flexShrink: 0, opacity: 0.8 }} />
      </div>
    );
  }

  return null;
}

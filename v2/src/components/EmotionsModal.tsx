import { useMemo } from 'react';
import {
  BookOpen,
  ChefHat,
  Clock,
  Heart,
  Home,
  Moon,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { getCalendarInfo, useGameStore } from '../store/useGameStore';
import { openV1Panel } from '../bridge/v1Bridge';

function labelLelah(v: number): string {
  if (v < 30) return 'Segar';
  if (v < 60) return 'Mulai lelah';
  return 'Kelelahan';
}

function labelKesal(v: number): string {
  if (v < 25) return 'Tenang';
  if (v < 45) return 'Sedikit sensi';
  if (v < 70) return 'Mulai kesal';
  return 'Marah';
}

function labelRindu(v: number): string {
  if (v < 30) return 'Hangat';
  if (v < 60) return 'Kangen';
  return 'Sangat rindu';
}

function labelPercaya(v: number): string {
  if (v >= 70) return 'Sangat percaya';
  if (v >= 45) return 'Percaya';
  return 'Perlu bicara';
}

export function moodDotColor(kesal: number): string {
  if (kesal >= 70) return '#D64949';
  if (kesal >= 40) return '#E0A32E';
  return '#56A358';
}

export function EmotionsModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const activeRole = useGameStore((s) => s.activeRole);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const day = useGameStore((s) => s.day);
  const phase = useGameStore((s) => s.phase);
  const chapter = useGameStore((s) => s.chapter);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const completedSceneIds = useGameStore((s) => s.completedSceneIds);
  const advancePhase = useGameStore((s) => s.advancePhase);
  const sleepNextDay = useGameStore((s) => s.sleepNextDay);

  const me = activeRole === 'suami' ? suami : istri;
  const partner = activeRole === 'suami' ? istri : suami;
  const cal = getCalendarInfo(day);
  const isSleepTime = phase === 'malam' || (day === 1 && completedSceneIds.includes('1.5'));

  const phaseLabel = useMemo(() => {
    const map: Record<string, string> = {
      pagi: 'Pagi',
      berangkat: 'Berangkat',
      kerja: 'Siang',
      pulang: 'Pulang',
      sore: 'Sore',
      malam: 'Malam',
    };
    return map[phase] ?? 'Pagi';
  }, [phase]);

  if (activeModal !== 'emotions') return null;

  const rows = [
    { key: 'lelah', title: 'Tenaga', value: me.emotions.lelah, word: labelLelah(me.emotions.lelah), color: '#5A96BA' },
    { key: 'kesal', title: 'Perasaan', value: me.emotions.kesal, word: labelKesal(me.emotions.kesal), color: moodDotColor(me.emotions.kesal) },
    { key: 'rindu', title: 'Rindu', value: me.emotions.rindu, word: labelRindu(me.emotions.rindu), color: '#DF7A84' },
    { key: 'percaya', title: 'Kepercayaan', value: me.emotions.percaya, word: labelPercaya(me.emotions.percaya), color: '#56A358' },
  ];

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Suasana Hati & Aktivitas">
        <div className="modal-head">
          <h3>
            <Heart size={18} /> {me.name} · Hari {day} · {phaseLabel}
          </h3>
          <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="sub-card" style={{ background: '#FFF7E8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
              <span>Bab {chapter} · {cal.dayName}</span>
              <span>{loveCoins} Koin Cinta</span>
            </div>
            <div style={{ display: 'grid', gap: 10, marginTop: 4 }}>
              {rows.map((r) => (
                <div key={r.key} style={{ display: 'grid', gap: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 14 }}>
                    <strong style={{ fontFamily: 'var(--v2-display)', color: 'var(--wood-dark)' }}>{r.title}</strong>
                    <span style={{ fontSize: 12.5, fontWeight: 800, color: r.color }}>
                      {r.word} ({r.value}/100)
                    </span>
                  </div>
                  <div className="emo-bar" aria-label={`${r.title}: ${r.word}`}>
                    <i style={{ width: `${r.value}%`, background: r.color }} />
                  </div>
                </div>
              ))}
            </div>
            <small style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>
              Suasana hati {partner.name}: {labelKesal(partner.emotions.kesal)} · {labelPercaya(partner.emotions.percaya)}
            </small>
          </div>

          <button
            className={`btn full ${isSleepTime ? 'sage' : 'primary'}`}
            onClick={() => {
              setModal(null);
              if (isSleepTime) sleepNextDay();
              else advancePhase();
            }}
          >
            {isSleepTime ? <Moon size={16} /> : <Sun size={16} />}
            {isSleepTime ? `Tidur ke Hari ${day + 1}` : 'Lanjut Waktu'}
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
            <button className="btn" onClick={() => setModal('missions')}>
              <BookOpen size={16} /> Jurnal & Cerita
            </button>
            <button className="btn" onClick={() => setModal('phone')}>
              <Smartphone size={16} /> HP & Pesan
            </button>
            <button className="btn" onClick={() => setModal('cooking')}>
              <ChefHat size={16} /> Dapur Masak
            </button>
            <button className="btn" onClick={() => setModal('furniture')}>
              <Home size={16} /> Furnitur Berdua
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
            <button
              className="btn ghost"
              onClick={() => {
                setModal(null);
                openV1Panel('profile');
              }}
            >
              Profil & Pakaian
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                setModal(null);
                openV1Panel('time');
              }}
            >
              <Clock size={15} /> Atur Jam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

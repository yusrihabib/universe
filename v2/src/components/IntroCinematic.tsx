import { useEffect, useRef, useState } from 'react';
import { Play, Volume2, VolumeX, X } from 'lucide-react';

export const INTRO_SEEN_KEY = 'olu_v2_played_intro_15s';

const INTRO_SRC = './assets/intro.mp4?v=20261224v12';
const INTRO_POSTER = './assets/intro-poster.jpg?v=20261224v12';

const CAPTIONS: Array<{ from: number; to: number; text: string }> = [
  { from: 0, to: 2, text: 'Dari janji sederhana di hari akad…' },
  { from: 2, to: 4, text: '…satu cincin, satu tujuan berdua.' },
  { from: 4, to: 6, text: 'Selamat datang di Desa Sunnyvale.' },
  { from: 6, to: 8, text: 'Berdua membawa koper dan harapan baru.' },
  { from: 8, to: 10, text: 'Pintunya masih macet di rumah kontrakan ini…' },
  { from: 10, to: 12, text: '…isinya kosong, cuma kasur dan foto nikah.' },
  { from: 12, to: 16, text: 'Tapi dari sinilah semesta kecil kita dimulai.' },
];

export function hasSeenIntro(): boolean {
  try {
    return localStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    localStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // ignore storage errors
  }
}

function getCaptionAt(sec: number): string {
  for (const c of CAPTIONS) {
    if (sec >= c.from && sec < c.to) return c.text;
  }
  return CAPTIONS[CAPTIONS.length - 1].text;
}

interface IntroCinematicProps {
  open: boolean;
  onFinish: () => void;
}

export function IntroCinematic({ open, onFinish }: IntroCinematicProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [progress, setProgress] = useState(0);
  const [caption, setCaption] = useState(CAPTIONS[0].text);
  const [closing, setClosing] = useState(false);

  const finish = () => {
    if (!open || closing) return;
    setClosing(true);
    markIntroSeen();
    setTimeout(() => {
      setClosing(false);
      onFinish();
    }, 260);
  };

  useEffect(() => {
    if (!open) return;
    setClosing(false);
    setProgress(0);
    setCaption(CAPTIONS[0].text);
    setNeedsTap(false);

    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;

    // Try unmuted autoplay first; fall back cleanly to muted autoplay on mobile browsers
    v.muted = false;
    setMuted(false);
    const playAttempt = v.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {
          setNeedsTap(true);
        });
      });
    }
  }, [open]);

  if (!open) return null;

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (v.paused) {
      v.play().catch(() => {
        // ignore
      });
    }
  };

  const handleManualPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    setNeedsTap(false);
    v.play().catch(() => {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => finish());
    });
  };

  return (
    <div
      className={`intro-cine ${closing ? 'closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Video intro: Our Little Universe"
    >
      <video
        ref={videoRef}
        className="intro-cine-video"
        src={INTRO_SRC}
        poster={INTRO_POSTER}
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration > 0) setProgress(Math.min(100, (el.currentTime / el.duration) * 100));
          setCaption(getCaptionAt(el.currentTime));
        }}
        onEnded={finish}
        onError={finish}
      />

      <div className="intro-cine-shade" aria-hidden="true" />

      {/* Top controls */}
      <div className="intro-cine-top">
        <button
          type="button"
          className="intro-cine-btn"
          onClick={toggleSound}
          aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          <span>{muted ? 'Suara Mati' : 'Suara Aktif'}</span>
        </button>

        <button
          type="button"
          className="intro-cine-btn skip"
          onClick={finish}
          aria-label="Lewati video"
        >
          <span>Lewati</span>
          <X size={16} />
        </button>
      </div>

      {/* Tap-to-play fallback only if browser blocked even muted autoplay */}
      {needsTap && (
        <button type="button" className="intro-cine-play" onClick={handleManualPlay}>
          <Play size={26} fill="currentColor" />
          <span>Putar Video Intro</span>
        </button>
      )}

      {/* Bottom warm subtitle + slim progress bar */}
      <div className="intro-cine-bottom">
        <p className="intro-cine-caption">{caption}</p>
        <div className="intro-cine-progress" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

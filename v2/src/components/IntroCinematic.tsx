import { useEffect, useRef, useState } from 'react';
import { Play, Volume2, VolumeX, X } from 'lucide-react';

export const INTRO_SEEN_KEY = 'olu_v2_intro_seen';

const CAPTIONS: Array<{ start: number; end: number; text: string }> = [
  { start: 0.4, end: 7.1, text: 'Ini desa kecil tempat kita mulai.' },
  { start: 7.8, end: 14.5, text: 'Bismillah, ini rumah kita… pintunya aja belum mau dibuka.' },
  { start: 15.2, end: 22.0, text: 'Belum ada apa-apa. Cuma ada kita berdua.' },
];

interface IntroCinematicProps {
  open: boolean;
  onFinish: () => void;
}

export function IntroCinematic({ open, onFinish }: IntroCinematicProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [closing, setClosing] = useState(false);

  const finish = () => {
    if (closing) return;
    setClosing(true);
    try {
      localStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setTimeout(() => {
      setClosing(false);
      onFinish();
    }, 320);
  };

  useEffect(() => {
    if (!open) return;
    setClosing(false);
    setProgress(0);
    setCurrentTime(0);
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

  const caption = CAPTIONS.find((c) => currentTime >= c.start && currentTime <= c.end)?.text ?? '';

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
      aria-label="Video pembuka Our Little Universe"
    >
      <video
        ref={videoRef}
        className="intro-cine-video"
        src="./assets/intro.mp4?v=20261224v9"
        poster="./assets/intro-poster.jpg"
        playsInline
        preload="auto"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setCurrentTime(el.currentTime);
          if (el.duration > 0) setProgress(Math.min(100, (el.currentTime / el.duration) * 100));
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
          aria-label="Lewati video pembuka"
        >
          <span>Lewati</span>
          <X size={16} />
        </button>
      </div>

      {/* Tap-to-play fallback only if browser blocked even muted autoplay */}
      {needsTap && (
        <button type="button" className="intro-cine-play" onClick={handleManualPlay}>
          <Play size={26} fill="currentColor" />
          <span>Putar Video Pembuka</span>
        </button>
      )}

      {/* Bottom warm subtitle + slim progress bar */}
      <div className="intro-cine-bottom">
        {caption && <p className="intro-cine-caption">{caption}</p>}
        <div className="intro-cine-progress" aria-hidden="true">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  FastForward,
  Heart,
  History,
  Lock,
  MessageCircle,
  Smile,
  ThumbsUp,
  User,
  Users,
  X,
} from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';
import { applyCinematicCue, clearCinematicCue } from '../bridge/v1Bridge';
import type { ChoiceOption, SceneLine, SceneSpeakerKey } from '../types/game';

const SPEAKER_COLOR: Record<SceneSpeakerKey | 'default', { bg: string; ring: string; label: string }> = {
  suami: { bg: '#D6E8F5', ring: '#4B86B4', label: '#2C5C84' },
  istri: { bg: '#FBE0E4', ring: '#D96B7A', label: '#A33E4D' },
  bu_sari: { bg: '#E3F0DA', ring: '#6C9A5E', label: '#3E6833' },
  pak_darto: { bg: '#F5E4CD', ring: '#B67B3E', label: '#7E4E1E' },
  pak_budi: { bg: '#E8DFD3', ring: '#7D6A56', label: '#554534' },
  bu_mimin: { bg: '#F2DEF5', ring: '#9A68A3', label: '#6B3D75' },
  bu_ratna: { bg: '#FFE8D2', ring: '#D96B38', label: '#9D4219' },
  raka: { bg: '#DCEEF2', ring: '#4A8E9E', label: '#2A6370' },
  narasi: { bg: '#F7EEDB', ring: '#BFA07A', label: '#6E594A' },
  default: { bg: '#EFE3D0', ring: '#8B6D52', label: '#4A3425' },
};

type StoryStage = 'dialogue' | 'choices' | 'berdua_p2' | 'berdua_discuss' | 'reaction';

export function StoryModal() {
  const scene = useGameStore((s) => s.activeScene);
  const day = useGameStore((s) => s.day);
  const money = useGameStore((s) => s.money);
  const suamiName = useGameStore((s) => s.suami.name);
  const istriName = useGameStore((s) => s.istri.name);
  const playMode = useGameStore((s) => s.playMode);
  const activeRole = useGameStore((s) => s.activeRole);
  const chooseSceneOption = useGameStore((s) => s.chooseSceneOption);

  const [lineIdx, setLineIdx] = useState(0);
  const [stage, setStage] = useState<StoryStage>('dialogue');
  const [showHistory, setShowHistory] = useState(false);
  const [fadingIn, setFadingIn] = useState(true);

  // Blind secret choices for 2-player [berdua] scenes
  const [pickP1, setPickP1] = useState<string | null>(null);
  const [pickP2, setPickP2] = useState<string | null>(null);
  const [watchReaction, setWatchReaction] = useState<string | null>(null);

  // Post-choice reaction playback before committing scene exit
  const [pendingOpt, setPendingOpt] = useState<ChoiceOption | null>(null);
  const [reactionIdx, setReactionIdx] = useState(0);

  // Reset playback state whenever a new scene starts
  useEffect(() => {
    if (!scene) {
      clearCinematicCue();
      return;
    }
    setLineIdx(0);
    setStage(scene.lines.length > 0 ? 'dialogue' : 'choices');
    setShowHistory(false);
    setPickP1(null);
    setPickP2(null);
    setWatchReaction(null);
    setPendingOpt(null);
    setReactionIdx(0);
    setFadingIn(true);

    const fadeTimer = setTimeout(() => setFadingIn(false), 380);
    if (scene.cinematic) {
      applyCinematicCue({
        ...scene.cinematic.initialCamera,
        clockMin: scene.cinematic.clockMin,
        day,
      });
    }
    return () => clearTimeout(fadeTimer);
  }, [scene?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update camera framing when active line or reaction changes
  const activeLine: SceneLine | null = useMemo(() => {
    if (!scene) return null;
    if (stage === 'reaction' && pendingOpt?.reactions?.length) {
      return pendingOpt.reactions[reactionIdx] ?? pendingOpt.reactions[0];
    }
    if (stage === 'dialogue') {
      return scene.lines[lineIdx] ?? null;
    }
    return null;
  }, [scene, stage, lineIdx, pendingOpt, reactionIdx]);

  useEffect(() => {
    if (!scene || !activeLine?.camera) return;
    applyCinematicCue(activeLine.camera);
  }, [scene, activeLine]);

  useEffect(() => () => clearCinematicCue(), []);

  if (!scene) return null;

  const realSuami = suamiName && suamiName !== 'Aa' ? suamiName : 'Arga';
  const realIstri = istriName && istriName !== 'Neng' ? istriName : 'Dinda';
  const defaultOpt = scene.choices.find((c) => c.isDefault) ?? scene.choices[Math.floor(scene.choices.length / 2)] ?? scene.choices[0];

  const transcriptLines: SceneLine[] = [
    ...scene.lines.slice(0, stage === 'dialogue' ? lineIdx + 1 : scene.lines.length),
    ...(stage === 'reaction' && pendingOpt?.reactions ? pendingOpt.reactions.slice(0, reactionIdx + 1) : []),
  ];

  const startReactionOrFinish = (opt: ChoiceOption) => {
    if (opt.reactions && opt.reactions.length > 0) {
      setPendingOpt(opt);
      setReactionIdx(0);
      setStage('reaction');
      return;
    }
    clearCinematicCue();
    chooseSceneOption(opt.id);
  };

  const handleAdvance = () => {
    if (stage === 'dialogue') {
      if (lineIdx + 1 < scene.lines.length) {
        setLineIdx((i) => i + 1);
      } else if (scene.choices.length === 0) {
        clearCinematicCue();
        chooseSceneOption('1');
      } else {
        setStage('choices');
      }
      return;
    }
    if (stage === 'reaction' && pendingOpt) {
      const total = pendingOpt.reactions?.length ?? 0;
      if (reactionIdx + 1 < total) {
        setReactionIdx((i) => i + 1);
      } else {
        clearCinematicCue();
        chooseSceneOption(pendingOpt.id);
      }
    }
  };

  const handlePick = (opt: ChoiceOption) => {
    if (opt.cost && money < opt.cost) return;

    // Two-player blind simultaneous choice for 'berdua' scenes
    if (scene.chooser === 'berdua' && playMode === 'berdua_lokal') {
      if (stage === 'choices') {
        setPickP1(opt.id);
        setStage('berdua_p2');
        return;
      }
      if (stage === 'berdua_p2') {
        setPickP2(opt.id);
        if (pickP1 === opt.id) {
          startReactionOrFinish(opt);
        } else {
          setStage('berdua_discuss');
        }
        return;
      }
      if (stage === 'berdua_discuss') {
        startReactionOrFinish(opt);
        return;
      }
    }

    startReactionOrFinish(opt);
  };

  const speakerPalette = SPEAKER_COLOR[activeLine?.speakerKey ?? 'default'] ?? SPEAKER_COLOR.default;
  const isWatchingRole =
    playMode === 'berdua_lokal' &&
    ((scene.chooser === 'suami' && activeRole === 'istri') ||
      (scene.chooser === 'istri' && activeRole === 'suami'));

  const showRoleCue =
    playMode === 'berdua_lokal' &&
    (scene.chooser === 'berdua'
      ? stage === 'berdua_p2'
        ? `Pilihan rahasia ${realIstri}`
        : `Pilihan rahasia ${realSuami}`
      : scene.chooser === 'suami'
      ? `Giliran ${realSuami}`
      : `Giliran ${realIstri}`);

  return (
    <div className={`cine-root ${fadingIn ? 'fading' : ''}`} role="dialog" aria-modal="true" aria-label={scene.title}>
      {/* Top compact header bar leaving center 65% of the live 3D village unobstructed */}
      <div className="cine-top-bar">
        <div className="cine-location-pill">
          <strong>{scene.title}</strong>
          <span>{scene.cinematic?.location ?? scene.subtitle}</span>
        </div>
        <div className="cine-top-actions">
          <button
            type="button"
            className="cine-chip-btn"
            onClick={() => setShowHistory((h) => !h)}
            aria-label="Riwayat dialog"
          >
            <History size={16} />
            <span>Riwayat</span>
          </button>
          {stage === 'dialogue' && (
            <button
              type="button"
              className="cine-chip-btn"
              onClick={() => {
                if (scene.choices.length === 0) {
                  clearCinematicCue();
                  chooseSceneOption('1');
                } else {
                  setStage('choices');
                }
              }}
              aria-label="Lewati dialog"
            >
              <FastForward size={16} />
              <span>Lewati</span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable dialogue history drawer */}
      {showHistory && (
        <div className="cine-history-backdrop" onClick={() => setShowHistory(false)}>
          <div className="cine-history-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Riwayat Dialog</h3>
              <button type="button" className="btn icon-close" onClick={() => setShowHistory(false)} aria-label="Tutup riwayat">
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              {transcriptLines.map((l, idx) => (
                <div key={idx} className={`story-line ${l.tone ?? 'normal'}`}>
                  {l.tone !== 'narasi' && <b>{l.speaker}</b>}
                  <p>{l.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Brief fade-in veil at scene start */}
      <div className={`cine-fade-veil ${fadingIn ? 'on' : ''}`} aria-hidden="true" />

      {/* Bottom-anchored Cinematic Dialogue / Choice Box (<= 35% height during dialogue!) */}
      <div className={`cine-box ${stage === 'choices' || stage === 'berdua_p2' || stage === 'berdua_discuss' ? 'choices-open' : ''}`}>
        {(stage === 'dialogue' || stage === 'reaction') && activeLine && (
          <button
            type="button"
            className="cine-dialogue-tap"
            onClick={handleAdvance}
            aria-label="Ketuk untuk lanjut dialog"
          >
            <div
              className={`cine-portrait anim-${activeLine.anim ?? 'idle'}`}
              style={{ background: speakerPalette.bg, borderColor: speakerPalette.ring, color: speakerPalette.label }}
              aria-hidden="true"
            >
              {activeLine.tone === 'wa' ? (
                <MessageCircle size={22} />
              ) : (
                <User size={22} />
              )}
            </div>

            <div className="cine-dialogue-body">
              <div className="cine-speaker-row">
                <strong style={{ color: speakerPalette.label }}>
                  {activeLine.tone === 'narasi' ? 'Cerita' : activeLine.speaker}
                </strong>
                {showRoleCue && <span className="cine-role-tag">{showRoleCue}</span>}
              </div>
              <p className={`cine-text ${activeLine.tone ?? 'normal'}`}>
                {activeLine.text}
              </p>
              <span className="cine-next-hint">
                {(stage === 'reaction' && pendingOpt && reactionIdx + 1 >= (pendingOpt.reactions?.length ?? 0)) ||
                (stage === 'dialogue' && scene.choices.length === 0 && lineIdx + 1 >= scene.lines.length)
                  ? 'Ketuk untuk selesai'
                  : 'Ketuk untuk lanjut'}
                <ChevronRight size={14} />
              </span>
            </div>
          </button>
        )}

        {(stage === 'choices' || stage === 'berdua_p2' || stage === 'berdua_discuss') && scene.choices.length > 0 && (
          <div className="cine-choices-wrap">
            {showRoleCue && (
              <div className="cine-choice-head">
                <Users size={15} />
                <span>{showRoleCue}</span>
              </div>
            )}

            {stage === 'berdua_discuss' && (
              <div className="cine-discuss-note">
                {realSuami} memilih <b>{scene.choices.find((c) => c.id === pickP1)?.label ?? '-'}</b>, sedangkan {realIstri} memilih <b>{scene.choices.find((c) => c.id === pickP2)?.label ?? '-'}</b>. Sepakati satu putaran lagi, atau gunakan pilihan tengah.
              </div>
            )}

            {isWatchingRole ? (
              <div className="cine-watching-box">
                <p>Menunggu {scene.chooser === 'suami' ? realSuami : realIstri} memilih…</p>
                <div className="cine-react-row">
                  <button type="button" className="btn sm" onClick={() => setWatchReaction('Setuju')}>
                    <ThumbsUp size={15} /> Setuju
                  </button>
                  <button type="button" className="btn sm" onClick={() => setWatchReaction('Senyum')}>
                    <Smile size={15} /> Senyum
                  </button>
                  <button type="button" className="btn sm" onClick={() => setWatchReaction('Sayang')}>
                    <Heart size={15} /> Sayang
                  </button>
                </div>
                {watchReaction && <small>Reaksi terkirim: {watchReaction}</small>}
              </div>
            ) : (
              <div className="cine-choices-list">
                {scene.choices.map((opt) => {
                  const cannotAfford = Boolean(opt.cost && money < opt.cost);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className="cine-choice-btn"
                      disabled={cannotAfford}
                      onClick={() => handlePick(opt)}
                    >
                      <span className="cine-choice-label">
                        {cannotAfford && <Lock size={14} style={{ marginRight: 5 }} />}
                        {opt.label}
                      </span>
                      {typeof opt.cost === 'number' && opt.cost > 0 && (
                        <span className={`cine-choice-cost ${cannotAfford ? 'short' : ''}`}>
                          {formatRp(opt.cost)}
                        </span>
                      )}
                    </button>
                  );
                })}
                {stage === 'berdua_discuss' && defaultOpt && (
                  <button
                    type="button"
                    className="btn gold full"
                    onClick={() => startReactionOrFinish(defaultOpt)}
                  >
                    Pakai pilihan tengah: {defaultOpt.label}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

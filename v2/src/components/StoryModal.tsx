import { useState } from 'react';
import { Lock, Users } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';

export function StoryModal() {
  const scene = useGameStore((s) => s.activeScene);
  const money = useGameStore((s) => s.money);
  const suamiName = useGameStore((s) => s.suami.name);
  const istriName = useGameStore((s) => s.istri.name);
  const playMode = useGameStore((s) => s.playMode);
  const chooseSceneOption = useGameStore((s) => s.chooseSceneOption);

  // For [PILIH: BERDUA] in local 2-player mode: first partner picks, second partner confirms/counters!
  const [berduaDraft, setBerduaDraft] = useState<string | null>(null);

  if (!scene) return null;

  const chooserLabel =
    scene.chooser === 'berdua'
      ? `PILIH: BERDUA (${suamiName} & ${istriName} harus sepakat)`
      : scene.chooser === 'suami'
      ? `PILIH: SUAMI (${suamiName})`
      : `PILIH: ISTRI (${istriName})`;

  const handlePick = (optId: string) => {
    if (scene.chooser === 'berdua' && playMode === 'berdua_lokal' && !berduaDraft) {
      setBerduaDraft(optId);
      return;
    }
    setBerduaDraft(null);
    chooseSceneOption(optId);
  };

  const defaultOpt = scene.choices.find((c) => c.isDefault) ?? scene.choices[0];

  return (
    <div className="story-backdrop" role="dialog" aria-modal="true" aria-label={scene.title}>
      <div className="story-card">
        <div className="story-head">
          <div className="story-kicker">{chooserLabel}</div>
          <h2>{scene.title}</h2>
          {scene.subtitle && <p className="story-sub">{scene.subtitle}</p>}
        </div>

        <div className="story-lines">
          {scene.lines.map((line, i) => (
            <div key={i} className={`story-line ${line.tone ?? 'normal'}`}>
              {line.tone !== 'narasi' && <b>{line.speaker}</b>}
              <p>{line.text}</p>
            </div>
          ))}
        </div>

        {scene.hint && <div className="story-hint">💡 {scene.hint}</div>}

        <div className="story-choices">
          {berduaDraft ? (
            <div className="sub-card highlight">
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={16} /> Konfirmasi Pasangan ([PILIH: BERDUA])
              </strong>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
                Usulan dipilih: <b>{scene.choices.find((c) => c.id === berduaDraft)?.label}</b>. Apakah pasangan setuju?
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn sage sm" onClick={() => handlePick(berduaDraft)}>
                  Setuju! Jalankan
                </button>
                <button className="btn sm" onClick={() => setBerduaDraft(null)}>
                  Usul Pilihan Lain
                </button>
                {defaultOpt && (
                  <button
                    className="btn gold sm"
                    onClick={() => {
                      setBerduaDraft(null);
                      chooseSceneOption(defaultOpt.id);
                    }}
                  >
                    Belum Sepakat → Pakai (*)
                  </button>
                )}
              </div>
            </div>
          ) : (
            scene.choices.map((opt) => {
              const cannotAfford = Boolean(opt.cost && money < opt.cost);
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="choice-btn"
                  disabled={cannotAfford}
                  onClick={() => handlePick(opt.id)}
                >
                  <strong>
                    {cannotAfford && <Lock size={13} style={{ display: 'inline', marginRight: 5 }} />}
                    {opt.label}
                  </strong>
                  {opt.sub && <small>{opt.sub}</small>}
                  {cannotAfford && opt.cost && (
                    <small style={{ color: '#B43E3E' }}>
                      Terkunci — butuh {formatRp(opt.cost)} (saldo: {formatRp(money)})
                    </small>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Flame, UtensilsCrossed, X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { RECIPE_MAP, SUNDA_RECIPES, type HeatLevel } from '../data/recipes';

export function CookingModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const house = useGameStore((s) => s.house);
  const unlockedRecipes = useGameStore((s) => s.unlockedRecipes);
  const storyCookRecipeId = useGameStore((s) => s.storyCookRecipeId);
  const hasCobekWarisan = useGameStore((s) => s.flags.COBEK_WARISAN);
  const completeCooking = useGameStore((s) => s.completeCooking);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [heat, setHeat] = useState<HeatLevel>('sedang');
  const [progress, setProgress] = useState(0); // 0..100
  const [ulekTaps, setUlekTaps] = useState(0);
  const [goodSteps, setGoodSteps] = useState(0);

  const activeRecipeId = storyCookRecipeId ?? selectedId;
  const recipe = activeRecipeId ? RECIPE_MAP[activeRecipeId] : null;
  const currentStep = recipe ? recipe.steps[stepIdx] : null;

  useEffect(() => {
    if (storyCookRecipeId) {
      setSelectedId(storyCookRecipeId);
      setStepIdx(0);
      setProgress(0);
      setUlekTaps(0);
      setGoodSteps(0);
      setHeat(RECIPE_MAP[storyCookRecipeId]?.noStove ? 'tanpa_api' : 'sedang');
    }
  }, [storyCookRecipeId]);

  // Timer loop for stove steps (1 minute recipe scaled to smooth seconds)
  useEffect(() => {
    if (activeModal !== 'cooking' || !recipe || !currentStep) return;
    if (currentStep.actionType === 'ulek') return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 120) return 120;
        const speed = heat === currentStep.requiredHeat ? 100 / (currentStep.durationSec * 10) : 70 / (currentStep.durationSec * 10);
        return Math.min(120, p + speed);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [activeModal, recipe, currentStep, heat]);

  if (activeModal !== 'cooking') return null;

  const finishStep = () => {
    if (!recipe || !currentStep) return;
    let stepPerfect = false;
    if (currentStep.actionType === 'ulek') {
      stepPerfect = ulekTaps >= 5;
    } else {
      const heatRight = heat === currentStep.requiredHeat;
      const timingRight = progress >= 78 && progress <= 108;
      stepPerfect = heatRight && timingRight;
    }

    const nextGood = goodSteps + (stepPerfect ? 1 : 0);
    if (stepIdx + 1 < recipe.steps.length) {
      setGoodSteps(nextGood);
      setStepIdx(stepIdx + 1);
      setProgress(0);
      setUlekTaps(0);
      const nextStep = recipe.steps[stepIdx + 1];
      if (nextStep.requiredHeat === 'tanpa_api') setHeat('tanpa_api');
    } else {
      const ratio = nextGood / recipe.steps.length;
      const bonus = hasCobekWarisan ? 0.25 : 0;
      const stars: 1 | 2 | 3 = ratio + bonus >= 0.78 ? 3 : ratio + bonus >= 0.42 ? 2 : 1;
      setSelectedId(null);
      setStepIdx(0);
      setProgress(0);
      setGoodSteps(0);
      completeCooking(recipe.id, stars);
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => !storyCookRecipeId && setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Dapur Masak Sunda">
        <div className="modal-head">
          <h3>
            <UtensilsCrossed size={19} /> Dapur Sunda · 7 Resep Autentik
          </h3>
          {!storyCookRecipeId && (
            <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="modal-body">
          {!recipe ? (
            <>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
                {house.stove
                  ? 'Pilih resep Sunda! Atur api (Kecil / Sedang / Besar) & angkat di zona pas (80–100%) untuk Bintang 3.'
                  : 'Belum punya kompor (dibeli di Bab 3), tapi kamu sudah bisa mengulek Karedok mentah di cobek!'}
              </p>
              {SUNDA_RECIPES.map((r) => {
                const unlocked = unlockedRecipes.includes(r.id);
                const needsStove = !r.noStove && !house.stove;
                const canCook = unlocked && !needsStove;
                return (
                  <div key={r.id} className="sub-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div>
                        <b style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>
                          {r.emoji} {r.name} {r.noStove ? '· Tanpa Kompor' : ''}
                        </b>
                        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{r.tagline}</div>
                        <small style={{ fontSize: 11, color: '#8A6E58' }}>
                          Bahan: {r.ingredients.join(', ')}
                        </small>
                      </div>
                      <button
                        className="btn primary sm"
                        disabled={!canCook}
                        onClick={() => {
                          setSelectedId(r.id);
                          setStepIdx(0);
                          setProgress(0);
                          setUlekTaps(0);
                          setGoodSteps(0);
                          setHeat(r.steps[0].requiredHeat === 'tanpa_api' ? 'tanpa_api' : 'sedang');
                        }}
                      >
                        {!unlocked ? 'Terkunci' : needsStove ? 'Butuh Kompor' : 'Masak'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </>
          ) : (
            currentStep && (
              <div className="sub-card highlight">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>
                    {recipe.emoji} {recipe.name}
                  </strong>
                  <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--terracotta)' }}>
                    Tahap {stepIdx + 1}/{recipe.steps.length} · {currentStep.displayMinutes}
                  </span>
                </div>

                <div style={{ background: '#FFF5E1', padding: '10px 12px', borderRadius: 12 }}>
                  <b style={{ fontSize: 14 }}>{currentStep.title}</b>
                  <p style={{ margin: '3px 0 0', fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
                    {currentStep.instruction}
                  </p>
                </div>

                {currentStep.actionType === 'ulek' ? (
                  <div style={{ display: 'grid', gap: 8, textAlign: 'center' }}>
                    <div className="cook-meter">
                      <i style={{ width: `${Math.min(100, (ulekTaps / 6) * 100)}%` }} />
                    </div>
                    <button
                      className="btn gold full"
                      onClick={() => setUlekTaps((u) => Math.min(8, u + 1))}
                    >
                      🪨 Ulek di Cobek! ({ulekTaps}/6 ketukan)
                    </button>
                    <button className="btn sage full" disabled={ulekTaps < 4} onClick={finishStep}>
                      Lanjut Tahap Berikutnya →
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: 10 }}>
                    <div>
                      <small style={{ fontWeight: 800, display: 'block', marginBottom: 4 }}>
                        <Flame size={13} style={{ display: 'inline', marginRight: 3 }} />
                        Atur Api (Disarankan: <b>{currentStep.requiredHeat.toUpperCase()}</b>)
                      </small>
                      <div className="heat-row">
                        {(['kecil', 'sedang', 'besar'] as HeatLevel[]).map((lv) => (
                          <button
                            key={lv}
                            className={`btn sm ${heat === lv ? 'primary' : ''}`}
                            onClick={() => setHeat(lv)}
                          >
                            Api {lv}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, marginBottom: 4 }}>
                        <span>
                          {progress < 78 ? 'Belum matang...' : progress <= 108 ? '✨ PAS! Angkat sekarang!' : '🔥 Terlalu lama (hampir gosong)!'}
                        </span>
                        <span>{Math.min(100, Math.round(progress))}%</span>
                      </div>
                      <div className="cook-meter">
                        <i style={{ width: `${Math.min(100, progress)}%` }} />
                      </div>
                    </div>

                    <button
                      className={`btn full ${progress >= 78 && progress <= 108 ? 'sage' : 'primary'}`}
                      onClick={finishStep}
                    >
                      {stepIdx + 1 < recipe.steps.length ? 'Masukkan Bahan Berikutnya →' : 'Angkat & Sajikan!'}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Heart, Play, RotateCcw, Users } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import type { CharacterLook, Role } from '../types/game';

const SKINS = ['#F6D4B8', '#E6B28A', '#C88D62', '#9C6644'];
const OUTFITS = ['#6D9DC5', '#E8A2A8', '#7FA065', '#D98C52', '#9B89B3', '#4F6D7A'];

export function TitleCreator() {
  const startNewGame = useGameStore((s) => s.startNewGame);
  const resetSave = useGameStore((s) => s.resetSave);
  const hasSave = useGameStore((s) => s.day > 1 || s.completedSceneIds.length > 0);
  const savedSuami = useGameStore((s) => s.suami.name);
  const savedIstri = useGameStore((s) => s.istri.name);
  const savedDay = useGameStore((s) => s.day);

  const [step, setStep] = useState<'title' | 'create'>('title');
  const [suamiName, setSuamiName] = useState('Aa');
  const [istriName, setIstriName] = useState('Neng');
  const [activeRole, setActiveRole] = useState<Role>('suami');
  const [playMode, setPlayMode] = useState<'solo' | 'berdua_lokal'>('solo');
  const [suamiLook, setSuamiLook] = useState<CharacterLook>({
    skin: '#E6B28A',
    hairColor: '#2B211C',
    outfitColor: '#6D9DC5',
    hijab: false,
    hijabColor: '#FFF3DF',
  });
  const [istriLook, setIstriLook] = useState<CharacterLook>({
    skin: '#F6D4B8',
    hairColor: '#3B2820',
    outfitColor: '#E8A2A8',
    hijab: true,
    hijabColor: '#F6E2C8',
  });

  if (step === 'title') {
    return (
      <div className="title-overlay">
        <div className="title-card">
          <div style={{ fontSize: 40, marginBottom: 4 }}>🏡💛</div>
          <h1 className="title-logo">Our Little Universe v2</h1>
          <p className="title-tag">Musim 1: Pengantin Baru · Dua Hati, Satu Dunia Kecil</p>
          <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--muted)', margin: '0 0 18px', fontWeight: 700 }}>
            Mulai dari rumah kontrakan kosong, hitung amplop kondangan, cari kerja, hadapi drama kecil
            penuh tawa, masak 7 resep Sunda, hingga membangun rumah bersama pasangan.
          </p>

          <div style={{ display: 'grid', gap: 10 }}>
            {hasSave && (
              <button
                className="btn primary full"
                onClick={() => useGameStore.setState({ started: true })}
              >
                <Play size={18} />
                Lanjutkan ({savedSuami} &amp; {savedIstri} · Hari {savedDay})
              </button>
            )}
            <button className="btn sage full" onClick={() => setStep('create')}>
              <Heart size={18} />
              Mulai Rumah Tangga Baru
            </button>
            {hasSave && (
              <button
                className="btn ghost sm"
                onClick={() => {
                  resetSave();
                  setStep('create');
                }}
              >
                <RotateCcw size={14} /> Reset Simpanan Lama
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="title-overlay">
      <div className="title-card">
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 4px', fontSize: 23 }}>
          Buat Karakter Pengantin Baru
        </h2>
        <p style={{ margin: '0 0 12px', fontSize: 12.5, color: 'var(--muted)', fontWeight: 700 }}>
          Pilih peranmu, nama panggilan, dan gaya berdua sebelum membuka pintu kontrakan!
        </p>

        <div className="creator-grid">
          <div className="field-group">
            <label>Kamu Bermain Sebagai</label>
            <div className="role-toggle">
              <button
                type="button"
                className={`role-chip ${activeRole === 'suami' ? 'active' : ''}`}
                onClick={() => setActiveRole('suami')}
              >
                👨 Suami
              </button>
              <button
                type="button"
                className={`role-chip ${activeRole === 'istri' ? 'active' : ''}`}
                onClick={() => setActiveRole('istri')}
              >
                👩 Istri
              </button>
            </div>
          </div>

          <div className="field-group">
            <label>Mode Bermain</label>
            <div className="role-toggle">
              <button
                type="button"
                className={`role-chip ${playMode === 'solo' ? 'active' : ''}`}
                onClick={() => setPlayMode('solo')}
              >
                ✨ Solo (Pasangan Auto)
              </button>
              <button
                type="button"
                className={`role-chip ${playMode === 'berdua_lokal' ? 'active' : ''}`}
                onClick={() => setPlayMode('berdua_lokal')}
              >
                <Users size={15} /> Berdua (Gantian)
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="field-group">
              <label htmlFor="in-suami">Panggilan Suami</label>
              <input
                id="in-suami"
                className="input"
                maxLength={14}
                value={suamiName}
                onChange={(e) => setSuamiName(e.target.value)}
                placeholder="Aa"
              />
            </div>
            <div className="field-group">
              <label htmlFor="in-istri">Panggilan Istri</label>
              <input
                id="in-istri"
                className="input"
                maxLength={14}
                value={istriName}
                onChange={(e) => setIstriName(e.target.value)}
                placeholder="Neng"
              />
            </div>
          </div>

          <div className="sub-card">
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: 13.5 }}>
              Penampilan {suamiName || 'Suami'}
            </strong>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div className="swatch-row">
                {SKINS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${suamiLook.skin === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setSuamiLook((l) => ({ ...l, skin: c }))}
                    aria-label={`Warna kulit suami ${c}`}
                  />
                ))}
              </div>
              <div className="swatch-row">
                {OUTFITS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${suamiLook.outfitColor === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setSuamiLook((l) => ({ ...l, outfitColor: c }))}
                    aria-label={`Warna baju suami ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="sub-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 13.5 }}>
                Penampilan {istriName || 'Istri'}
              </strong>
              <button
                type="button"
                className="btn sm"
                onClick={() => setIstriLook((l) => ({ ...l, hijab: !l.hijab }))}
              >
                {istriLook.hijab ? 'Hijab: Ya' : 'Hijab: Tidak'}
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div className="swatch-row">
                {SKINS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${istriLook.skin === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setIstriLook((l) => ({ ...l, skin: c }))}
                    aria-label={`Warna kulit istri ${c}`}
                  />
                ))}
              </div>
              <div className="swatch-row">
                {OUTFITS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${istriLook.outfitColor === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setIstriLook((l) => ({ ...l, outfitColor: c }))}
                    aria-label={`Warna baju istri ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={() => setStep('title')}>
            Kembali
          </button>
          <button
            className="btn primary"
            style={{ flex: 1 }}
            onClick={() =>
              startNewGame({
                suamiName,
                istriName,
                activeRole,
                playMode,
                suamiLook,
                istriLook,
              })
            }
          >
            Masuk ke Hari 1 (Rumah Kosong) →
          </button>
        </div>
      </div>
    </div>
  );
}

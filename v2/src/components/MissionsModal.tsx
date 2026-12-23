import { useState } from 'react';
import { BookOpen, Sparkles, X } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';
import { CHAPTERS_SEASON_1 } from '../data/chapters';

export function MissionsModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const missions = useGameStore((s) => s.missions);
  const chapter = useGameStore((s) => s.chapter);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const claimMission = useGameStore((s) => s.claimMission);
  const monthlyMissionMoneyEarned = useGameStore((s) => s.monthlyMissionMoneyEarned);

  const [tab, setTab] = useState<'cerita' | 'harian' | 'mingguan' | 'bulanan'>('harian');

  if (activeModal !== 'missions') return null;

  const list = missions.filter((m) => m.scope === tab);

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Jurnal Misi & Klaim">
        <div className="modal-head">
          <h3>
            <BookOpen size={19} /> Jurnal &amp; Klaim · 💛 {loveCoins} Koin Cinta
          </h3>
          <button className="btn sm" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tab-row">
            <button className={`tab-btn ${tab === 'harian' ? 'active' : ''}`} onClick={() => setTab('harian')}>
              Harian
            </button>
            <button className={`tab-btn ${tab === 'mingguan' ? 'active' : ''}`} onClick={() => setTab('mingguan')}>
              Mingguan
            </button>
            <button className={`tab-btn ${tab === 'bulanan' ? 'active' : ''}`} onClick={() => setTab('bulanan')}>
              Bulanan
            </button>
            <button className={`tab-btn ${tab === 'cerita' ? 'active' : ''}`} onClick={() => setTab('cerita')}>
              Musim 1 (Bab 1–6)
            </button>
          </div>

          {tab === 'cerita' ? (
            <>
              <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
                Musim 1: Pengantin Baru (Bab 1–6). Semua pilihanmu dicatat dan terbawa sampai Musim 2–5!
              </p>
              {CHAPTERS_SEASON_1.map((c) => {
                const status = c.no < chapter ? 'Selesai ✓' : c.no === chapter ? 'Aktif' : 'Terkunci';
                return (
                  <div key={c.no} className={`sub-card ${c.no === chapter ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>
                        Bab {c.no}: {c.title}
                      </strong>
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: c.no <= chapter ? 'var(--sage)' : 'var(--muted)' }}>
                        {status} ({c.daysLabel})
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', fontWeight: 700 }}>{c.summary}</p>
                    <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>Hadiah: {c.rewardText}</small>
                  </div>
                );
              })}
            </>
          ) : (
            <>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>
                Hadiah yang belum diklaim otomatis masuk <b>Kotak Surat</b> (tidak hangus). Batas hadiah uang bulan ini: {formatRp(monthlyMissionMoneyEarned)} / Rp200.000.
              </div>
              {list.map((m) => {
                const ready = m.progress >= m.target && !m.claimed;
                return (
                  <div key={m.id} className={`sub-card ${ready ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>{m.title}</strong>
                        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{m.desc}</div>
                        <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>
                          Progres: {m.progress}/{m.target} · Hadiah:{' '}
                          {m.rewardCoins ? `${m.rewardCoins} Koin Cinta ` : ''}
                          {m.rewardMoney ? `${formatRp(m.rewardMoney)} ` : ''}
                          {m.rewardRecipeId ? '+ 1 Resep Sunda' : ''}
                        </small>
                      </div>
                      {m.claimed ? (
                        <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--sage)' }}>Diklaim ✓</span>
                      ) : ready ? (
                        <div style={{ display: 'grid', gap: 4 }}>
                          <button className="btn primary sm" onClick={() => claimMission(m.id, false)}>
                            <Sparkles size={13} /> KLAIM
                          </button>
                          {m.rewardCoins && (
                            <button className="btn gold sm" onClick={() => claimMission(m.id, true)}>
                              Klaim Berdua (+50%)
                            </button>
                          )}
                        </div>
                      ) : (
                        <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--muted)' }}>Berjalan</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

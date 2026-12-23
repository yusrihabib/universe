import { useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles, X } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';
import { CHAPTERS_SEASON_1 } from '../data/chapters';
import { ROLE_DUTY_SUMMARY } from '../data/dailyContent';

export function MissionsModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const activeRole = useGameStore((s) => s.activeRole);
  const missions = useGameStore((s) => s.missions);
  const chapter = useGameStore((s) => s.chapter);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const claimMission = useGameStore((s) => s.claimMission);
  const doRoleMissionAction = useGameStore((s) => s.doRoleMissionAction);
  const monthlyMissionMoneyEarned = useGameStore((s) => s.monthlyMissionMoneyEarned);

  const [tab, setTab] = useState<'cerita' | 'harian' | 'mingguan' | 'bulanan'>('harian');

  if (activeModal !== 'missions') return null;

  const roleMeta = ROLE_DUTY_SUMMARY[activeRole];
  const list = missions.filter(
    (m) => m.scope === tab && (!m.roleOnly || m.roleOnly === 'berdua' || m.roleOnly === activeRole)
  );

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Jurnal Misi & Klaim">
        <div className="modal-head">
          <h3>
            <BookOpen size={19} /> Misi {activeRole === 'istri' ? 'Istri' : 'Suami'} · 💛 {loveCoins} Koin
          </h3>
          <button className="btn sm" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          {/* Active Role Duty Summary Card */}
          <div
            className="sub-card"
            style={{
              background: activeRole === 'istri' ? '#FFF1F3' : '#EEF4FA',
              borderColor: activeRole === 'istri' ? '#DF7A84' : '#5A96BA',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14 }}>{roleMeta.label}</strong>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 99,
                  background: activeRole === 'istri' ? '#DF7A84' : '#3D5068',
                  color: '#FFFBF2',
                }}
              >
                {roleMeta.badge}
              </span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', lineHeight: 1.4 }}>{roleMeta.focus}</div>
            <small style={{ fontSize: 11, fontWeight: 800, color: activeRole === 'istri' ? '#B34D59' : '#2C4968' }}>
              ✨ {roleMeta.exclusives}
            </small>
          </div>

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
                      <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 15 }}>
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
                const badgeText =
                  m.roleOnly === 'suami' ? 'KHUSUS SUAMI' : m.roleOnly === 'istri' ? 'KHUSUS ISTRI' : 'BERDUA';
                const badgeBg =
                  m.roleOnly === 'suami' ? '#3D5068' : m.roleOnly === 'istri' ? '#DF7A84' : '#6C9A5E';
                return (
                  <div key={m.id} className={`sub-card ${ready ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14.5 }}>{m.title}</strong>
                          <span
                            style={{
                              fontSize: 9.5,
                              fontWeight: 800,
                              padding: '1px 6px',
                              borderRadius: 99,
                              background: badgeBg,
                              color: '#FFFBF2',
                            }}
                          >
                            {badgeText}
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{m.desc}</div>
                        <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>
                          Progres: {m.progress}/{m.target} · Hadiah:{' '}
                          {m.rewardCoins ? `${m.rewardCoins} Koin Cinta ` : ''}
                          {m.rewardMoney ? `${formatRp(m.rewardMoney)} ` : ''}
                          {m.rewardRecipeId ? '+ 1 Resep Sunda' : ''}
                        </small>
                      </div>
                      {m.claimed ? (
                        <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--sage)', flexShrink: 0 }}>Diklaim ✓</span>
                      ) : ready ? (
                        <div style={{ display: 'grid', gap: 4, flexShrink: 0 }}>
                          <button className="btn primary sm" onClick={() => claimMission(m.id, false)}>
                            <Sparkles size={13} /> KLAIM
                          </button>
                          {m.rewardCoins && (
                            <button className="btn gold sm" onClick={() => claimMission(m.id, true)}>
                              Klaim Berdua (+50%)
                            </button>
                          )}
                        </div>
                      ) : m.actionLabel ? (
                        <button
                          className="btn sage sm"
                          style={{ flexShrink: 0 }}
                          onClick={() => doRoleMissionAction(m.id)}
                        >
                          <CheckCircle2 size={13} /> {m.actionLabel}
                        </button>
                      ) : (
                        <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--muted)', flexShrink: 0 }}>Berjalan</span>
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

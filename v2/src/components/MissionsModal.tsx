import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ChefHat, FastForward, Sparkles, Target, X } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';
import { CHAPTERS_ALL } from '../data/chapters';
import { ROLE_DUTY_SUMMARY } from '../data/dailyContent';
import {
  getMissionDirectAction,
  getNextStepGuide,
  getNextStoryUnlockDay,
  type GuideActionType,
} from '../data/guidance';

export function MissionsModal() {
  const state = useGameStore();
  const {
    activeModal,
    setModal,
    activeRole,
    missions,
    chapter,
    day,
    loveCoins,
    season2Completed,
    claimMission,
    doRoleMissionAction,
    advancePhase,
    sleepNextDay,
    skipToNextStoryDay,
    startSeason2,
    monthlyMissionMoneyEarned,
  } = state;

  const [tab, setTab] = useState<'cerita' | 'harian' | 'mingguan' | 'bulanan'>('harian');

  if (activeModal !== 'missions') return null;

  const runAction = (action: GuideActionType) => {
    if (action.type === 'modal') {
      setModal(action.modal);
    } else if (action.type === 'do_mission') {
      doRoleMissionAction(action.missionId);
    } else if (action.type === 'advance_phase') {
      setModal(null);
      advancePhase();
    } else if (action.type === 'sleep') {
      setModal(null);
      sleepNextDay();
    } else if (action.type === 'skip_story') {
      setModal(null);
      skipToNextStoryDay();
    }
  };

  const roleMeta = ROLE_DUTY_SUMMARY[activeRole];
  const guide = getNextStepGuide(state);
  const nextStoryDay = getNextStoryUnlockDay(day);
  const list = missions.filter(
    (m) => m.scope === tab && (!m.roleOnly || m.roleOnly === 'berdua' || m.roleOnly === activeRole)
  );

  const guideBg =
    guide.tone === 'urgent'
      ? '#FFF0E6'
      : guide.tone === 'reward'
      ? '#FFF8DC'
      : guide.tone === 'story'
      ? '#EEF6EC'
      : '#FFF4E4';
  const guideBorder =
    guide.tone === 'urgent'
      ? '#D96B38'
      : guide.tone === 'reward'
      ? '#D5A22E'
      : guide.tone === 'story'
      ? '#6C9A5E'
      : '#C88B53';

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Jurnal Misi & Cerita">
        <div className="modal-head">
          <h3>
            <BookOpen size={18} /> Jurnal · {loveCoins} Koin Cinta
          </h3>
          <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Guided Next-Step Focus Banner */}
          <div
            className="sub-card"
            style={{
              background: guideBg,
              borderColor: guideBorder,
              borderWidth: 2,
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Target size={16} color={guideBorder} />
              <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14, color: 'var(--wood-dark)' }}>
                Fokus Sekarang: {guide.title}
              </strong>
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--muted)', lineHeight: 1.4 }}>{guide.detail}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                className={`btn sm ${guide.tone === 'story' ? 'sage' : guide.tone === 'reward' ? 'gold' : 'primary'}`}
                onClick={() => {
                  if (guide.claimMissionId) claimMission(guide.claimMissionId, false);
                  else runAction(guide.action);
                }}
              >
                <ArrowRight size={14} /> {guide.ctaLabel}
              </button>
              <button className="btn sm" onClick={() => setModal('cooking')}>
                <ChefHat size={14} /> Dapur
              </button>
              {nextStoryDay && day < 280 && (
                <button
                  className="btn sm"
                  onClick={() => {
                    setModal(null);
                    skipToNextStoryDay();
                  }}
                >
                  <FastForward size={13} /> Cerita H{nextStoryDay}
                </button>
              )}
            </div>
            <small style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>
              Ikuti <b>Cerita (Bab 1–12)</b> agar alur rumah tangga maju. Misi Harian menambah Koin Cinta.
            </small>
          </div>

          {/* Active Role Duty Summary Card (Compact) */}
          <div
            className="sub-card"
            style={{
              background: activeRole === 'istri' ? '#FFF1F3' : '#EEF4FA',
              borderColor: activeRole === 'istri' ? '#DF7A84' : '#5A96BA',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 13 }}>{roleMeta.label}</strong>
              <span
                style={{
                  fontSize: 9.5,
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
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--muted)', lineHeight: 1.35 }}>{roleMeta.focus}</div>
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
              Cerita (Bab 1–12)
            </button>
          </div>

          {tab === 'cerita' ? (
            <>
              <div className="sub-card" style={{ background: '#FFFBF2' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>
                  Kamu sekarang di <b>Hari {day} · Bab {chapter}</b> (Musim {chapter >= 7 ? 2 : 1}).{' '}
                  {season2Completed ? (
                    <>Semua adegan Musim 1 &amp; Musim 2 sudah selesai!</>
                  ) : nextStoryDay ? (
                    <>
                      Adegan cerita utama berikutnya terbuka di <b>Hari {nextStoryDay}</b>.
                    </>
                  ) : (
                    <>Semua adegan sudah terbuka!</>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {nextStoryDay && day < 280 && (
                    <button
                      className="btn primary sm"
                      onClick={() => {
                        setModal(null);
                        skipToNextStoryDay();
                      }}
                    >
                      <FastForward size={13} /> Langsung ke H{nextStoryDay}
                    </button>
                  )}
                  {day < 105 && (
                    <button
                      className="btn sage sm"
                      onClick={() => {
                        startSeason2();
                      }}
                    >
                      <Sparkles size={13} /> Mulai Musim 2 (Bab 7 · H105)
                    </button>
                  )}
                </div>
              </div>

              <div style={{ fontSize: 11, fontWeight: 900, color: 'var(--terracotta)', letterSpacing: 0.4 }}>
                MUSIM 1 · PENGANTIN BARU (BAB 1–6)
              </div>
              {CHAPTERS_ALL.filter((c) => c.no <= 6).map((c) => {
                const status = c.no < chapter ? 'Selesai ✓' : c.no === chapter ? 'Aktif ▶' : 'Terkunci';
                return (
                  <div key={c.no} className={`sub-card ${c.no === chapter ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '2px 8px' }}>
                      <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14 }}>
                        Bab {c.no}: {c.title}
                      </strong>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          color: c.no < chapter ? 'var(--sage)' : c.no === chapter ? 'var(--terracotta)' : 'var(--muted)',
                        }}
                      >
                        {status} ({c.daysLabel})
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>{c.summary}</p>
                    <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>Hadiah: {c.rewardText}</small>
                  </div>
                );
              })}

              <div style={{ fontSize: 11, fontWeight: 900, color: 'var(--sage)', letterSpacing: 0.4, marginTop: 4 }}>
                MUSIM 2 · BERTIGA / JALUR BERDUA (BAB 7–12)
              </div>
              {CHAPTERS_ALL.filter((c) => c.no >= 7).map((c) => {
                const status = c.no < chapter || season2Completed ? 'Selesai ✓' : c.no === chapter ? 'Aktif ▶' : 'Belum Terbuka';
                return (
                  <div key={c.no} className={`sub-card ${c.no === chapter && !season2Completed ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '2px 8px' }}>
                      <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14 }}>
                        Bab {c.no}: {c.title}
                      </strong>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          color: c.no < chapter || season2Completed ? 'var(--sage)' : c.no === chapter ? 'var(--terracotta)' : 'var(--muted)',
                        }}
                      >
                        {status} ({c.daysLabel})
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>{c.summary}</p>
                    <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>Hadiah: {c.rewardText}</small>
                  </div>
                );
              })}
            </>
          ) : (
            <>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--muted)' }}>
                Hadiah lupa diklaim otomatis masuk <b>Kotak Surat</b>. Batas hadiah uang bulan ini: {formatRp(monthlyMissionMoneyEarned)} / Rp200.000.
              </div>
              {list.map((m) => {
                const ready = m.progress >= m.target && !m.claimed;
                const direct = getMissionDirectAction(m);
                const badgeText =
                  m.roleOnly === 'suami' ? 'Tugas Suami' : m.roleOnly === 'istri' ? 'Tugas Istri' : 'Berdua';
                const badgeBg =
                  m.roleOnly === 'suami' ? '#3D5068' : m.roleOnly === 'istri' ? '#DF7A84' : '#6C9A5E';
                return (
                  <div key={m.id} className={`sub-card ${ready ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 14 }}>{m.title}</strong>
                          <span
                            style={{
                              fontSize: 9,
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
                        <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>{m.desc}</div>
                        <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>
                          Progres: {m.progress}/{m.target} ·{' '}
                          {m.rewardCoins ? `${m.rewardCoins} Koin Cinta ` : ''}
                          {m.rewardMoney ? `${formatRp(m.rewardMoney)} ` : ''}
                          {m.rewardRecipeId ? '+ 1 Resep' : ''}
                        </small>
                      </div>
                      {m.claimed ? (
                        <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--sage)', flexShrink: 0 }}>Diklaim ✓</span>
                      ) : ready ? (
                        <div style={{ display: 'grid', gap: 4, flexShrink: 0 }}>
                          <button className="btn primary sm" onClick={() => claimMission(m.id, false)}>
                            <Sparkles size={13} /> KLAIM
                          </button>
                          {m.rewardCoins && (
                            <button className="btn gold sm" onClick={() => claimMission(m.id, true)}>
                              Berdua +50%
                            </button>
                          )}
                        </div>
                      ) : direct ? (
                        <button
                          className={`btn sm ${direct.action.type === 'do_mission' ? 'sage' : ''}`}
                          style={{ flexShrink: 0 }}
                          onClick={() => runAction(direct.action)}
                        >
                          {direct.action.type === 'do_mission' ? <CheckCircle2 size={13} /> : <ArrowRight size={13} />}
                          {direct.label}
                        </button>
                      ) : (
                        <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--muted)', flexShrink: 0 }}>Berjalan</span>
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

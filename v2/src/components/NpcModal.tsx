import { useState } from 'react';
import { Heart, Users, X } from 'lucide-react';
import { formatRp, getCalendarInfo, useGameStore } from '../store/useGameStore';
import { NPCS } from '../data/npcs';
import { WEEKEND_ACTIVITIES } from '../data/dailyContent';

export function NpcModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const day = useGameStore((s) => s.day);
  const npcRelations = useGameStore((s) => s.npcRelations);
  const flags = useGameStore((s) => s.flags);
  const completedSceneIds = useGameStore((s) => s.completedSceneIds);
  const weekendActivityDoneToday = useGameStore((s) => s.weekendActivityDoneToday);
  const visitNpc = useGameStore((s) => s.visitNpc);
  const doWeekendActivity = useGameStore((s) => s.doWeekendActivity);

  const [selectedNpcId, setSelectedNpcId] = useState<string | null>(null);
  const [tab, setTab] = useState<'warga' | 'akhirpekan'>('warga');

  if (activeModal !== 'npcs') return null;

  const cal = getCalendarInfo(day);
  const activeNpc = selectedNpcId ? NPCS.find((n) => n.id === selectedNpcId) : null;
  const pagarResolved = completedSceneIds.includes('4.2');
  const pagarNote = pagarResolved
    ? flags.DAMAI_PAGAR
      ? 'Pak Darto & Pak Budi kini sering main catur bareng di pos desa.'
      : 'Pak Darto & Pak Budi masih saling diam soal batas pagar.'
    : null;

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Warga Sunnyvale">
        <div className="modal-head">
          <h3>
            <Users size={19} /> Warga Sunnyvale &amp; Akhir Pekan
          </h3>
          <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tab-row">
            <button className={`tab-btn ${tab === 'warga' ? 'active' : ''}`} onClick={() => setTab('warga')}>
              9 Warga Hidup
            </button>
            <button className={`tab-btn ${tab === 'akhirpekan' ? 'active' : ''}`} onClick={() => setTab('akhirpekan')}>
              Aktivitas Akhir Pekan {cal.isWeekend ? '(Libur!)' : ''}
            </button>
          </div>

          {tab === 'akhirpekan' ? (
            <>
              {!cal.isWeekend ? (
                <div className="sub-card">
                  <b>Sekarang {cal.dayName} (Hari Kerja)</b>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', fontWeight: 700 }}>
                    Aktivitas Pasar Pagi, Kerja Bakti, dan Jalan Santai terbuka setiap hari Sabtu &amp; Minggu!
                  </p>
                </div>
              ) : weekendActivityDoneToday ? (
                <div className="sub-card">
                  <b>Aktivitas Akhir Pekan Hari Ini Sudah Dilakukan ✓</b>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', fontWeight: 700 }}>
                    Kamu masih bisa menyapa tetangga di tab 9 Warga, masak Sunda, atau lanjut sore &amp; tidur.
                  </p>
                </div>
              ) : (
                WEEKEND_ACTIVITIES.map((act) => (
                  <div key={act.id} className="sub-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div>
                        <b style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>
                          {act.emoji} {act.title}
                        </b>
                        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{act.desc}</div>
                      </div>
                      <button
                        className="btn primary sm"
                        onClick={() => {
                          doWeekendActivity(act.id);
                          setModal(null);
                        }}
                      >
                        {act.cost > 0 ? formatRp(act.cost) : 'Gratis'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          ) : activeNpc ? (
            <div className="sub-card highlight">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <b style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>
                  {activeNpc.emoji} {activeNpc.name}
                </b>
                <button className="btn sm" onClick={() => setSelectedNpcId(null)}>
                  ← Kembali
                </button>
              </div>
              <small style={{ color: 'var(--terracotta)', fontWeight: 800 }}>
                {activeNpc.role} · Hubungan: {npcRelations[activeNpc.id] ?? 20}/100
              </small>
              <div style={{ fontSize: 12, background: '#FFF5E1', padding: '7px 10px', borderRadius: 10, fontWeight: 700 }}>
                Kisah pribadi: {activeNpc.personalProblem}
              </div>
              {pagarNote && (activeNpc.id === 'darto' || activeNpc.id === 'budi') && (
                <div style={{ fontSize: 12, background: flags.DAMAI_PAGAR ? '#EAF5E1' : '#FCECE8', padding: '7px 10px', borderRadius: 10, fontWeight: 700 }}>
                  {pagarNote}
                </div>
              )}
              <p style={{ margin: '4px 0', fontSize: 13.5, fontWeight: 700 }}>"{activeNpc.weekendDialogue}"</p>
              <div style={{ display: 'grid', gap: 7 }}>
                {activeNpc.weekendChoices.map((ch, idx) => (
                  <button
                    key={idx}
                    className="choice-btn"
                    onClick={() => {
                      visitNpc(activeNpc.id, idx);
                      setSelectedNpcId(null);
                    }}
                  >
                    <strong>{ch.label}</strong>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {pagarNote && (
                <div className={`sub-card ${flags.DAMAI_PAGAR ? 'highlight' : ''}`} style={{ fontSize: 12.5, fontWeight: 700 }}>
                  {pagarNote}
                </div>
              )}
              {NPCS.map((n) => (
                <div key={n.id} className="sub-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div>
                      <b style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>
                        {n.emoji} {n.name}
                      </b>
                      <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{n.role}</div>
                      {pagarNote && (n.id === 'darto' || n.id === 'budi') && (
                        <div style={{ fontSize: 11.5, color: flags.DAMAI_PAGAR ? '#3F6D34' : '#9B4131', fontWeight: 700, marginTop: 2 }}>
                          {flags.DAMAI_PAGAR ? 'Akur · Sering main catur bareng' : 'Masih saling diam soal pagar'}
                        </div>
                      )}
                      <small style={{ fontSize: 11.5, color: '#8A5A3A', fontWeight: 800 }}>
                        <Heart size={11} style={{ display: 'inline', marginRight: 3 }} />
                        Kedekatan: {npcRelations[n.id] ?? 20}/100
                      </small>
                    </div>
                    <button className="btn sm sage" onClick={() => setSelectedNpcId(n.id)}>
                      Sapa
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

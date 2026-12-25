import { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, X } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';
import { getRankSalary, INTERVIEW_QUESTIONS, OFFICE_EVENTS, WORKPLACE_MAP, WORKPLACES } from '../data/jobs';
import { JOB_TO_V1_SHIFT, startV1Shift } from '../bridge/v1Bridge';

export function CareerModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const showToast = useGameStore((s) => s.showToast);
  const activeRole = useGameStore((s) => s.activeRole);
  const char = useGameStore((s) => s[s.activeRole]);
  const day = useGameStore((s) => s.day);
  const flags = useGameStore((s) => s.flags);
  const officeEventsRemaining = useGameStore((s) => s.officeEventsRemaining);
  const setCvHonesty = useGameStore((s) => s.setCvHonesty);
  const applyJob = useGameStore((s) => s.applyJob);
  const completeInterview = useGameStore((s) => s.completeInterview);
  const resolveOfficeEvent = useGameStore((s) => s.resolveOfficeEvent);

  const [inInterview, setInInterview] = useState(false);
  const [dressChoice, setDressChoice] = useState<'rapi' | 'kaus' | null>(null);
  const [arriveChoice, setArriveChoice] = useState<'awal' | 'telat' | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [lastReaction, setLastReaction] = useState('');

  const activeQuestions = useMemo(() => {
    const honest = char.career.cvHonest !== false;
    return INTERVIEW_QUESTIONS.filter((q) => {
      if (q.onlyIfHonest && !honest) return false;
      if (q.onlyIfExaggerated && honest) return false;
      return true;
    });
  }, [char.career.cvHonest]);

  if (activeModal !== 'career') return null;

  const currentOfficeIdx = (day * 3 + (3 - officeEventsRemaining)) % OFFICE_EVENTS.length;
  const currentOfficeEvent = OFFICE_EVENTS[currentOfficeIdx];

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Karier & Pekerjaan">
        <div className="modal-head">
          <h3>
            <Briefcase size={19} /> Karier · {char.name} ({activeRole === 'suami' ? 'Suami' : 'Istri'})
          </h3>
          <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Clear Career Timeline Banner (Hari 1-2 vs Hari 3-7 vs Hari 8+) */}
          <div
            className="sub-card"
            style={{
              background: day <= 2 ? '#FFF6E8' : day <= 7 ? '#EEF4FA' : '#EEF6EC',
              borderColor: day <= 2 ? '#D5A22E' : day <= 7 ? '#5A96BA' : '#6C9A5E',
              gap: 3,
            }}
          >
            <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 13 }}>
              {day <= 2
                ? '🏡 Tahap 1 (Hari 1–2): Adaptasi & Kenalan Desa'
                : day <= 7
                ? '📋 Tahap 2 (Hari 3–7): Lamar Kerja & Interview'
                : '🏢 Tahap 3 (Hari 8+): Karier & Shift Kerja Aktif'}
            </strong>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', lineHeight: 1.35 }}>
              {day <= 2
                ? 'Fokus beres rumah & kenalan warga dulu. Kirim CV mulai Hari 3 dan hari pertama masuk kerja dimulai Hari 8.'
                : day <= 7
                ? 'Kirim CV (maks 3 tempat/hari) & ikuti interview. Setelah diterima, hari pertama masuk kerja resmi dimulai di Hari 8!'
                : 'Setiap pagi berangkat kerja ke lokasi, lalu pilih selesaikan kejadian kantor atau langsung main Shift Kerja 3D.'}
            </div>
          </div>

          {/* Active 3-Event Office Shift Runner */}
          {officeEventsRemaining > 0 && char.career.jobId ? (
            <div className="sub-card highlight">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>
                  🏢 Jam Kerja · Kejadian {4 - officeEventsRemaining} / 3
                </strong>
                <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>{char.career.companyName}</small>
              </div>
              <h4 style={{ margin: '4px 0', fontFamily: 'var(--font-display)', fontSize: 16 }}>
                {currentOfficeEvent.title}
              </h4>
              <p style={{ margin: '0 0 8px', fontSize: 13.5, lineHeight: 1.45, color: 'var(--muted)', fontWeight: 700 }}>
                {currentOfficeEvent.prompt}
              </p>
              <div style={{ display: 'grid', gap: 7 }}>
                {currentOfficeEvent.choices.map((c, idx) => (
                  <button
                    key={idx}
                    className="choice-btn"
                    onClick={() => resolveOfficeEvent(currentOfficeIdx, idx)}
                  >
                    <strong>{c.label}</strong>
                  </button>
                ))}
              </div>
              {JOB_TO_V1_SHIFT[char.career.jobId] && (
                <button
                  className="btn sage"
                  style={{ marginTop: 10, width: '100%' }}
                  onClick={() => {
                    const meta = JOB_TO_V1_SHIFT[char.career.jobId as string];
                    setModal(null);
                    if (!startV1Shift(meta.shiftId)) {
                      showToast('Mini-game kerja 3D belum siap, coba lagi saat sudah di dalam dunia.', 'info');
                    }
                  }}
                >
                  🎮 Main Shift Kerja 3D di {JOB_TO_V1_SHIFT[char.career.jobId].placeLabel}
                </button>
              )}
            </div>
          ) : inInterview && char.career.pendingInterviewJobId ? (
            <div className="sub-card highlight">
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>
                🎙️ Interview · {WORKPLACE_MAP[char.career.pendingInterviewJobId]?.company}
              </strong>
              {!dressChoice ? (
                <>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700 }}>
                    Persiapan 1: Pakaian apa yang kamu pakai ke interview?
                  </p>
                  <button className="choice-btn" onClick={() => { setDressChoice('rapi'); setScore((s) => s + 1); }}>
                    <strong>Kemeja rapi disetrika</strong>
                    <small>Skor persiapan +1</small>
                  </button>
                  <button className="choice-btn" onClick={() => setDressChoice('kaus')}>
                    <strong>Kaus santai biasa</strong>
                    <small>Skor persiapan +0</small>
                  </button>
                </>
              ) : !arriveChoice ? (
                <>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700 }}>
                    Persiapan 2: Kapan kamu tiba di lokasi?
                  </p>
                  <button className="choice-btn" onClick={() => { setArriveChoice('awal'); setScore((s) => s + 1); }}>
                    <strong>Datang 15 menit lebih awal</strong>
                    <small>Skor kedatangan +1</small>
                  </button>
                  <button className="choice-btn" onClick={() => { setArriveChoice('telat'); setScore((s) => s - 1); }}>
                    <strong>Terlambat 10 menit karena ban motor bocor di jalan desa</strong>
                    <small>Skor kedatangan -1</small>
                  </button>
                </>
              ) : (
                <>
                  {lastReaction && (
                    <div style={{ background: '#FFF2D6', padding: '7px 10px', borderRadius: 10, fontSize: 12.5, fontWeight: 700 }}>
                      {lastReaction}
                    </div>
                  )}
                  <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>
                    Pertanyaan {qIdx + 1} / {activeQuestions.length}
                  </small>
                  <p style={{ margin: '2px 0 6px', fontSize: 14.5, fontWeight: 800 }}>
                    {activeQuestions[qIdx].question}
                  </p>
                  {activeQuestions[qIdx].options.map((opt, idx) => (
                    <button
                      key={idx}
                      className="choice-btn"
                      onClick={() => {
                        const nextScore = score + opt.score;
                        setScore(nextScore);
                        setLastReaction(opt.reaction);
                        if (qIdx + 1 < activeQuestions.length) {
                          setQIdx(qIdx + 1);
                        } else {
                          const targetJob = char.career.pendingInterviewJobId!;
                          setInInterview(false);
                          setDressChoice(null);
                          setArriveChoice(null);
                          setQIdx(0);
                          setScore(0);
                          setLastReaction('');
                          completeInterview(targetJob, nextScore);
                        }
                      }}
                    >
                      <strong>{opt.label}</strong>
                    </button>
                  ))}
                </>
              )}
            </div>
          ) : char.career.jobId ? (
            /* Current Job Overview */
            <div className="sub-card highlight">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>
                  <CheckCircle2 size={16} style={{ display: 'inline', marginRight: 5, color: 'var(--sage)' }} />
                  {char.career.companyName}
                </strong>
                <span style={{ background: '#FFE2B8', padding: '3px 9px', borderRadius: 99, fontSize: 12, fontWeight: 800 }}>
                  {char.career.rank}
                </span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', display: 'grid', gap: 3 }}>
                <div>Posisi: <b>{char.career.jobName}</b></div>
                <div>Gaji/Bulan: <b>{formatRp(getRankSalary(char.career.baseSalary, char.career.rank))}</b></div>
                <div>Status: <b>{char.career.probationDone ? 'Karyawan Tetap' : `Masa Percobaan (${char.career.daysWorkedTotal}/14 hari)`}</b></div>
                <div>Skor Kinerja Promosi: <b>{char.career.performanceScore}</b> (Senior: 20 hari &amp; 15 poin · Supervisor: 45 hari &amp; 35 poin)</div>
              </div>
              {JOB_TO_V1_SHIFT[char.career.jobId] && (
                <button
                  className="btn sage full"
                  style={{ marginTop: 8 }}
                  onClick={() => {
                    const meta = JOB_TO_V1_SHIFT[char.career.jobId as string];
                    setModal(null);
                    if (!startV1Shift(meta.shiftId)) {
                      showToast('Mini-game kerja 3D belum siap, coba lagi saat sudah di dalam dunia.', 'info');
                    }
                  }}
                >
                  🎮 Main Shift Kerja 3D di {JOB_TO_V1_SHIFT[char.career.jobId].placeLabel}
                </button>
              )}
            </div>
          ) : (
            /* CV Builder & Job Board */
            <>
              <div className="sub-card">
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>1. Pilih Strategi CV</strong>
                <div className="role-toggle">
                  <button
                    className={`role-chip ${char.career.cvHonest !== false ? 'active' : ''}`}
                    onClick={() => setCvHonesty(true)}
                  >
                    CV Jujur (Aman)
                  </button>
                  <button
                    className={`role-chip ${char.career.cvHonest === false ? 'active' : ''}`}
                    onClick={() => setCvHonesty(false)}
                  >
                    "Mahir Excel" (Risiko VLOOKUP)
                  </button>
                </div>
              </div>

              {char.career.pendingInterviewJobId && (
                <div className="sub-card highlight">
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>
                    📩 Undangan Interview Masuk!
                  </strong>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
                    {WORKPLACE_MAP[char.career.pendingInterviewJobId]?.company} memanggilmu untuk interview 4 pertanyaan!
                  </p>
                  <button
                    className="btn primary full"
                    onClick={() => {
                      setInInterview(true);
                      setDressChoice(null);
                      setArriveChoice(null);
                      setQIdx(0);
                      setScore(0);
                      setLastReaction('');
                    }}
                  >
                    Mulai Interview Sekarang →
                  </button>
                </div>
              )}

              <div className="sub-card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>
                    2. Kirim CV (Maks 3 Tempat/Hari)
                  </strong>
                  <small style={{ fontWeight: 800, color: 'var(--terracotta)' }}>
                    {char.career.applicationsToday}/3 hari ini
                  </small>
                </div>
                {WORKPLACES.map((wp) => {
                  const lockedMaya = wp.requiresMayaInfo && flags.KAFE_MAYA_INFO_MISSED && char.career.rejectCount < 2;
                  const already = char.career.appliedJobIds.includes(wp.id);
                  return (
                    <div
                      key={wp.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 0',
                        borderTop: '1px dashed #E5D4BA',
                      }}
                    >
                      <div>
                        <b style={{ fontSize: 13.5 }}>
                          {wp.emoji} {wp.company} · {wp.position}
                        </b>
                        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>
                          {formatRp(wp.salary)}/bln · {lockedMaya ? 'Info lowongan terlewat karena grup WA dibisukan' : wp.desc}
                        </div>
                      </div>
                      <button
                        className="btn primary sm"
                        disabled={already || lockedMaya || char.career.applicationsToday >= 3}
                        onClick={() => applyJob(wp.id)}
                      >
                        {already ? 'Terkirim' : 'Kirim CV'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

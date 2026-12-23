import { useState } from 'react';
import { PiggyBank, Receipt, Wallet, X } from 'lucide-react';
import { formatRp, getCalendarInfo, useGameStore } from '../store/useGameStore';

export function BudgetModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const day = useGameStore((s) => s.day);
  const money = useGameStore((s) => s.money);
  const billsDueNow = useGameStore((s) => s.billsDueNow);
  const payLater = useGameStore((s) => s.payLater);
  const piggyBanks = useGameStore((s) => s.piggyBanks);
  const flags = useGameStore((s) => s.flags);
  const ledger = useGameStore((s) => s.ledger);
  const rantangCount = useGameStore((s) => s.rantangCount);
  const payMonthlyBills = useGameStore((s) => s.payMonthlyBills);
  const depositPiggyBank = useGameStore((s) => s.depositPiggyBank);
  const preparePromisedSurprise = useGameStore((s) => s.preparePromisedSurprise);

  const [tab, setTab] = useState<'kas' | 'tagihan' | 'celengan'>('kas');

  if (activeModal !== 'budget') return null;

  const cal = getCalendarInfo(day);
  const nextPayday = day <= 26 ? 26 : 26 + Math.ceil((day - 26) / 28) * 28;
  const nextBillDay = day <= 29 ? 29 : 29 + Math.ceil((day - 29) / 28) * 28;
  const billTotal = 125000 + 250000 + (payLater ? payLater.monthlyAmount : 0);

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Buku Kas & Tagihan">
        <div className="modal-head">
          <h3>
            <Wallet size={19} /> Buku Kas · {formatRp(money)}
          </h3>
          <button className="btn sm" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tab-row">
            <button className={`tab-btn ${tab === 'kas' ? 'active' : ''}`} onClick={() => setTab('kas')}>
              Buku Kas
            </button>
            <button className={`tab-btn ${tab === 'tagihan' ? 'active' : ''}`} onClick={() => setTab('tagihan')}>
              <Receipt size={12} style={{ display: 'inline', marginRight: 3 }} />
              Tagihan &amp; Pajak{billsDueNow ? ' (!)' : ''}
            </button>
            <button className={`tab-btn ${tab === 'celengan' ? 'active' : ''}`} onClick={() => setTab('celengan')}>
              <PiggyBank size={12} style={{ display: 'inline', marginRight: 3 }} />
              Celengan &amp; Amplop
            </button>
          </div>

          {flags.JANJI_KEJUTAN_BESOK === day && (
            <div className="sub-card highlight">
              <b>🎂 Janji Kejutan Ulang Tahun Hari Ini!</b>
              <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
                Kemarin kamu berjanji memberi kejutan ulang tahun hari ini. Siapkan sekarang sebelum tidur!
              </p>
              <button className="btn rose sm" onClick={preparePromisedSurprise}>
                Siapkan Kejutan Ulang Tahun (Rp35.000)
              </button>
            </div>
          )}

          {tab === 'tagihan' && (
            <>
              <div className={`sub-card ${billsDueNow ? 'highlight' : ''}`}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>
                  🧾 Tagihan &amp; Pajak Bulanan (Tiap Hari 29, 57, 85...)
                </strong>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', display: 'grid', gap: 3 }}>
                  <div>• Listrik, Air &amp; Iuran Desa: <b>Rp125.000</b></div>
                  <div>• Arisan &amp; Kiriman Orang Tua: <b>Rp250.000</b></div>
                  {payLater && (
                    <div style={{ color: '#B43E3E' }}>
                      • {payLater.item} (sisa {payLater.remainingMonths} bulan): <b>{formatRp(payLater.monthlyAmount)}</b>
                    </div>
                  )}
                  <div style={{ borderTop: '1px dashed #DFCBB0', paddingTop: 5, fontSize: 14, color: 'var(--wood-dark)' }}>
                    Total Bulanan: <b>{formatRp(billTotal)}</b>
                  </div>
                </div>
                {billsDueNow ? (
                  <button className="btn primary full" onClick={payMonthlyBills}>
                    Bayar Tagihan Bulan {cal.month} ({formatRp(billTotal)})
                  </button>
                ) : (
                  <small style={{ color: 'var(--sage)', fontWeight: 800 }}>
                    Tagihan bulan ini aman! Jatuh tempo berikutnya: Hari {nextBillDay}.
                  </small>
                )}
              </div>
              <div className="sub-card">
                <small style={{ fontWeight: 700, color: 'var(--muted)' }}>
                  Jadwal Gajian berikutnya: <b>Hari {nextPayday}</b> (Jumat minggu ke-4) · Rantang anti-macet Bu Sari diterima: <b>{rantangCount}×</b>.
                </small>
              </div>
            </>
          )}

          {tab === 'celengan' && (
            <>
              <div className="sub-card">
                <b style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>
                  ✉️ Sistem Amplop: {flags.SISTEM_AMPLOP_OPEN ? 'Aktif ✓' : 'Terbuka di Bab 3'}
                </b>
                <small style={{ color: 'var(--muted)', fontWeight: 700 }}>
                  Uang Jajan Pribadi: {flags.UANG_JAJAN_OPEN ? 'Aktif ✓' : 'Belum terbuka'} · PS5 PayLater:{' '}
                  {payLater ? `Sisa ${payLater.remainingMonths}× ${formatRp(payLater.monthlyAmount)}` : 'Tidak ada cicilan'}
                </small>
              </div>

              <div className="sub-card highlight">
                <b style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>🐟 Celengan Ikan (Liburan Pangandaran)</b>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  {formatRp(piggyBanks.lautSaved)} / {formatRp(piggyBanks.lautTarget)}
                </div>
                <div className="emo-bar" style={{ height: 9 }}>
                  <i
                    style={{
                      width: `${Math.min(100, (piggyBanks.lautSaved / piggyBanks.lautTarget) * 100)}%`,
                      background: 'var(--sky)',
                    }}
                  />
                </div>
                <button className="btn sm sage" onClick={() => depositPiggyBank('laut', 100000)}>
                  Isi +Rp100.000
                </button>
              </div>

              <div className="sub-card highlight">
                <b style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}>🤖 Celengan Robot (PS5 Berdua)</b>
                <div style={{ fontSize: 13, fontWeight: 800 }}>
                  {formatRp(piggyBanks.ps5Saved)} / {formatRp(piggyBanks.ps5Target)}
                </div>
                <div className="emo-bar" style={{ height: 9 }}>
                  <i
                    style={{
                      width: `${Math.min(100, (piggyBanks.ps5Saved / piggyBanks.ps5Target) * 100)}%`,
                      background: 'var(--terracotta)',
                    }}
                  />
                </div>
                <button className="btn sm primary" onClick={() => depositPiggyBank('ps5', 100000)}>
                  Isi +Rp100.000
                </button>
              </div>
            </>
          )}

          {tab === 'kas' && (
            <div style={{ display: 'grid', gap: 6 }}>
              {ledger.slice(0, 20).map((tx) => (
                <div
                  key={tx.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '7px 10px',
                    background: '#FFF',
                    borderRadius: 11,
                    border: '1.5px solid #EAE0CF',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  <div>
                    <div>{tx.label}</div>
                    <small style={{ color: 'var(--muted)' }}>Hari {tx.day}</small>
                  </div>
                  <span style={{ color: tx.amount >= 0 ? 'var(--sage)' : '#B43E3E', fontWeight: 800 }}>
                    {tx.amount >= 0 ? '+' : ''}
                    {formatRp(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

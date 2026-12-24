import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, PiggyBank, Receipt, Trash2, Wallet, X } from 'lucide-react';
import { formatRp, getCalendarInfo, useGameStore } from '../store/useGameStore';

export function BudgetModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const activeRole = useGameStore((s) => s.activeRole);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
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
  const transferMoney = useGameStore((s) => s.transferMoney);
  const clearPurchaseHistory = useGameStore((s) => s.clearPurchaseHistory);
  const preparePromisedSurprise = useGameStore((s) => s.preparePromisedSurprise);

  const [tab, setTab] = useState<'kas' | 'tagihan' | 'celengan'>('kas');

  if (activeModal !== 'budget') return null;

  const cal = getCalendarInfo(day);
  const nextPayday = day <= 26 ? 26 : 26 + Math.ceil((day - 26) / 28) * 28;
  const nextBillDay = day <= 29 ? 29 : 29 + Math.ceil((day - 29) / 28) * 28;
  const billTotal = 125000 + 250000 + (payLater ? payLater.monthlyAmount : 0);
  const suamiBal = suami.personalMoney ?? 0;
  const istriBal = istri.personalMoney ?? 0;
  const myBal = activeRole === 'suami' ? suamiBal : istriBal;
  const myLabel = activeRole === 'suami' ? 'Suami' : 'Istri';

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Buku Kas & Tagihan">
        <div className="modal-head">
          <h3>
            <Wallet size={19} /> Keuangan Rumah Tangga
          </h3>
          <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* 3 Separated Wallets: Uang Bersama, Dompet Suami, Dompet Istri */}
          <div className="sub-card highlight" style={{ background: '#FFF5DF', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--wood-dark)' }}>🏠 Uang Bersama</span>
              <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 16, color: '#2F6E35' }}>
                {formatRp(money)}
              </strong>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              <div
                style={{
                  background: '#EEF4FA',
                  border: activeRole === 'suami' ? '2px solid #3D5068' : '1.4px solid #C5D4E3',
                  borderRadius: 11,
                  padding: '6px 8px',
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 800, color: '#3D5068' }}>👨 {suami.name} (Suami)</div>
                <div style={{ fontFamily: 'var(--v2-display)', fontSize: 13.5, fontWeight: 600 }}>
                  {formatRp(suamiBal)}
                </div>
              </div>
              <div
                style={{
                  background: '#FFF1F3',
                  border: activeRole === 'istri' ? '2px solid #DF7A84' : '1.4px solid #EAC3C8',
                  borderRadius: 11,
                  padding: '6px 8px',
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 800, color: '#B34D59' }}>👩 {istri.name} (Istri)</div>
                <div style={{ fontFamily: 'var(--v2-display)', fontSize: 13.5, fontWeight: 600 }}>
                  {formatRp(istriBal)}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                className="btn sm sage"
                style={{ flex: 1 }}
                disabled={myBal < 100000}
                onClick={() => transferMoney(activeRole, 'bersama', 100000)}
              >
                <ArrowUpRight size={13} /> Setor 100rb ({myLabel} → Bersama)
              </button>
              <button
                className="btn sm"
                style={{ flex: 1 }}
                disabled={money < 100000}
                onClick={() => transferMoney('bersama', activeRole, 100000)}
              >
                <ArrowDownLeft size={13} /> Ambil 100rb (→ {myLabel})
              </button>
            </div>
          </div>

          <div className="tab-row">
            <button className={`tab-btn ${tab === 'kas' ? 'active' : ''}`} onClick={() => setTab('kas')}>
              Riwayat
            </button>
            <button className={`tab-btn ${tab === 'tagihan' ? 'active' : ''}`} onClick={() => setTab('tagihan')}>
              <Receipt size={12} style={{ display: 'inline', marginRight: 3 }} />
              Tagihan{billsDueNow ? ' (!)' : ''}
            </button>
            <button className={`tab-btn ${tab === 'celengan' ? 'active' : ''}`} onClick={() => setTab('celengan')}>
              <PiggyBank size={12} style={{ display: 'inline', marginRight: 3 }} />
              Celengan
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
                <strong style={{ fontFamily: 'var(--v2-display)', fontSize: 15 }}>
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
                    Total Bulanan: <b>{formatRp(billTotal)}</b> (dibayar dari Uang Bersama)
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
                  Jadwal Gajian berikutnya: <b>Hari {nextPayday}</b> (masuk ke dompet pribadi masing-masing!) · Rantang Bu Sari: <b>{rantangCount}×</b>.
                </small>
              </div>
            </>
          )}

          {tab === 'celengan' && (
            <>
              <div className="sub-card">
                <b style={{ fontFamily: 'var(--v2-display)', fontSize: 14.5 }}>
                  ✉️ Sistem Amplop: {flags.SISTEM_AMPLOP_OPEN ? 'Aktif ✓' : 'Terbuka di Bab 3'}
                </b>
                <small style={{ color: 'var(--muted)', fontWeight: 700 }}>
                  Uang Jajan Pribadi: {flags.UANG_JAJAN_OPEN ? 'Aktif ✓' : 'Terpisah sejak awal'} · PS5 PayLater:{' '}
                  {payLater ? `Sisa ${payLater.remainingMonths}× ${formatRp(payLater.monthlyAmount)}` : 'Tidak ada cicilan'}
                </small>
              </div>

              <div className="sub-card highlight">
                <b style={{ fontFamily: 'var(--v2-display)', fontSize: 15 }}>🐟 Celengan Ikan (Liburan Pangandaran)</b>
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
                  Isi +Rp100.000 dari Uang Bersama
                </button>
              </div>

              <div className="sub-card highlight">
                <b style={{ fontFamily: 'var(--v2-display)', fontSize: 15 }}>🤖 Celengan Robot (PS5 Berdua)</b>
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
                  Isi +Rp100.000 dari Uang Bersama
                </button>
              </div>
            </>
          )}

          {tab === 'kas' && (
            <div style={{ display: 'grid', gap: 6 }}>
              {ledger.length === 0 ? (
                <div className="sub-card" style={{ textAlign: 'center', padding: '18px 12px', background: '#FFFFFF' }}>
                  <div style={{ fontSize: 28 }}>📒</div>
                  <b style={{ fontFamily: 'var(--v2-display)', fontSize: 14 }}>Belum Ada Riwayat Pembelian</b>
                  <small style={{ color: 'var(--muted)', fontWeight: 700 }}>
                    Semuanya mulai bersih dari nol! Saldo Uang Bersama saat ini: <b>{formatRp(money)}</b>.
                  </small>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button className="btn sm" onClick={clearPurchaseHistory}>
                      <Trash2 size={12} /> Bersihkan Riwayat
                    </button>
                  </div>
                  {ledger.slice(0, 20).map((tx) => (
                    <div
                      key={tx.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        padding: '7px 10px',
                        background: '#FFF',
                        borderRadius: 11,
                        border: '1.5px solid #EAE0CF',
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div>{tx.label}</div>
                        <small style={{ color: 'var(--muted)' }}>Hari {tx.day}</small>
                      </div>
                      <span
                        style={{
                          color: tx.amount >= 0 ? 'var(--sage)' : '#B43E3E',
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {tx.amount >= 0 ? '+' : ''}
                        {formatRp(tx.amount)}
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

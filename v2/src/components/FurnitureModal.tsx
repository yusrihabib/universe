import { useState } from 'react';
import { Home, Users, X } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { FURNITURE_CATALOG, FURNITURE_MAP } from '../data/furniture';

export function FurnitureModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const loveCoins = useGameStore((s) => s.loveCoins);
  const house = useGameStore((s) => s.house);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const pendingFurniture = useGameStore((s) => s.pendingFurniture);
  const proposeFurniture = useGameStore((s) => s.proposeFurniture);
  const respondFurnitureProposal = useGameStore((s) => s.respondFurnitureProposal);

  const [note, setNote] = useState('');

  if (activeModal !== 'furniture') return null;

  const pendingItem = pendingFurniture ? FURNITURE_MAP[pendingFurniture.furnitureId] : null;
  const proposerName = pendingFurniture?.proposedBy === 'suami' ? suami.name : istri.name;
  const responderName = pendingFurniture?.proposedBy === 'suami' ? istri.name : suami.name;

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Furnitur & Desain Rumah">
        <div className="modal-head">
          <h3>
            <Home size={19} /> Furnitur Berdua · 💛 {loveCoins} Koin Cinta
          </h3>
          <button className="btn sm" onClick={() => setModal(null)} aria-label="Tutup">
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <div className="sub-card" style={{ background: '#FFF6E6' }}>
            <b style={{ fontSize: 13.5 }}>Status Rumah 3D Saat Ini:</b>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
              Kasur: <b>{house.bed === 'none' ? 'Belum ada' : house.bed}</b> · Foto Nikah:{' '}
              <b>{house.weddingPhoto ? 'Terpasang' : 'Belum'}</b> · Kompor:{' '}
              <b>{house.stove ? 'Ada' : 'Belum'}</b> · Halaman Pagar:{' '}
              <b>{house.yard === 'kosong' ? 'Tanah kosong' : house.yard}</b>
            </div>
            <small style={{ color: 'var(--terracotta)', fontWeight: 800 }}>
              Aturan v2: Semua furnitur memakai Koin Cinta &amp; wajib [PILIH: BERDUA] agar disepakati suami-istri!
            </small>
          </div>

          {pendingFurniture && pendingItem && (
            <div className="sub-card highlight">
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={16} /> Kesepakatan Furnitur ([PILIH: BERDUA])
              </strong>
              <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700 }}>
                {proposerName} mengusulkan: <b>{pendingItem.emoji} {pendingItem.name}</b> ({pendingItem.coinCost} Koin Cinta)
              </p>
              <div style={{ background: '#FFFFFF', padding: '8px 10px', borderRadius: 10, fontSize: 12.5, fontWeight: 700 }}>
                💬 {responderName}: "{pendingItem.partnerComment}"
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn sage sm" style={{ flex: 1 }} onClick={() => respondFurnitureProposal(true)}>
                  Sepakat &amp; Pasang di Rumah 3D!
                </button>
                <button className="btn sm" onClick={() => respondFurnitureProposal(false)}>
                  Pilih Lain Saja
                </button>
              </div>
            </div>
          )}

          {FURNITURE_CATALOG.map((item) => {
            const owned = house.furnitureOwned.includes(item.id);
            const canBuy = loveCoins >= item.coinCost && !owned && !pendingFurniture;
            return (
              <div key={item.id} className="sub-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div>
                    <b style={{ fontFamily: 'var(--font-display)', fontSize: 14.5 }}>
                      {item.emoji} {item.name}
                    </b>
                    <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>{item.desc}</div>
                    <small style={{ color: 'var(--sage)', fontWeight: 800 }}>{item.bonusText}</small>
                  </div>
                  <button
                    className={`btn sm ${owned ? 'sage' : 'primary'}`}
                    disabled={!canBuy}
                    onClick={() => proposeFurniture(item.id, note)}
                  >
                    {owned ? 'Terpasang ✓' : `Ajukan (${item.coinCost} 💛)`}
                  </button>
                </div>
              </div>
            );
          })}

          <input
            className="input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Catatan manis untuk pasangan saat mengajukan furnitur (opsional)..."
          />
        </div>
      </div>
    </div>
  );
}

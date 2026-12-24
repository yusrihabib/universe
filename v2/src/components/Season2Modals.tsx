import { useState } from 'react';
import { Baby, BriefcaseMedical, Sparkles, X } from 'lucide-react';
import { formatRp, useGameStore } from '../store/useGameStore';

const BABY_NAME_SUGGESTIONS = ['Alya', 'Raka Junior', 'Kania', 'Galuh', 'Nara', 'Arga', 'Laras', 'Zayn'];

const BIRTH_BAG_ITEMS: Array<{ id: string; label: string; emoji: string; important: boolean }> = [
  { id: 'baju_bayi', label: 'Baju bayi', emoji: '👶', important: true },
  { id: 'ktp_buku', label: 'KTP & buku periksa', emoji: '🪪', important: true },
  { id: 'kain', label: 'Kain', emoji: '🧣', important: true },
  { id: 'charger', label: 'Charger HP', emoji: '🔌', important: false },
  { id: 'camilan', label: 'Camilan', emoji: '🍪', important: false },
  { id: 'baju_ibu', label: 'Baju ganti ibu', emoji: '👗', important: true },
  { id: 'stik_ps', label: 'Stik PS', emoji: '🎮', important: false },
  { id: 'bantal', label: 'Bantal kesayangan', emoji: '🛏️', important: false },
];

export function Season2Modals() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const flags = useGameStore((s) => s.flags);
  const money = useGameStore((s) => s.money);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const setBabyName = useGameStore((s) => s.setBabyName);
  const finishBirthBag = useGameStore((s) => s.finishBirthBag);
  const resetSave = useGameStore((s) => s.resetSave);

  const [nameInput, setNameInput] = useState(flags.BABY_NAME || 'Nara');
  const [selectedBag, setSelectedBag] = useState<string[]>([]);

  if (activeModal === 'baby_name') {
    return (
      <div className="modal-backdrop">
        <div className="modal-card" role="dialog" aria-label="Pilih Nama Bayi">
          <div className="modal-head">
            <h3>
              <Baby size={19} /> Pilih Nama Si Kecil
            </h3>
          </div>
          <div className="modal-body" style={{ gap: 10 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--muted)' }}>
              Tulis nama panggilan pilihan berdua untuk <b>si kecil</b> — nama ini akan dipakai di seluruh cerita Bab 8–12!
            </p>
            <input
              className="input"
              maxLength={18}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Contoh: Nara, Kania, Galuh..."
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {BABY_NAME_SUGGESTIONS.map((nm) => (
                <button
                  key={nm}
                  type="button"
                  className={`btn sm ${nameInput === nm ? 'primary' : ''}`}
                  onClick={() => setNameInput(nm)}
                >
                  {nm}
                </button>
              ))}
            </div>
            <button
              className="btn sage full"
              onClick={() => setBabyName(nameInput.trim() || 'Nara')}
            >
              Sepakati Nama "{nameInput.trim() || 'Nara'}" ❤️
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeModal === 'birth_bag') {
    const toggleItem = (id: string) => {
      setSelectedBag((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 5) return prev;
        return [...prev, id];
      });
    };

    const score = BIRTH_BAG_ITEMS.filter((it) => it.important && selectedBag.includes(it.id)).length;

    return (
      <div className="modal-backdrop">
        <div className="modal-card" role="dialog" aria-label="Siapkan Tas Lahiran">
          <div className="modal-head">
            <h3>
              <BriefcaseMedical size={19} /> Tas Lahiran · Pilih 5 dari 8 ({selectedBag.length}/5)
            </h3>
          </div>
          <div className="modal-body" style={{ gap: 10 }}>
            <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
              Pilih <b>tepat 5 barang</b> untuk dibawa ke klinik! Persiapan lengkap membuat suasana ruang bersalin tenang (ibu &amp; bayi selalu selamat).
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {BIRTH_BAG_ITEMS.map((item) => {
                const active = selectedBag.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`btn sm ${active ? 'sage' : ''}`}
                    style={{
                      justifyContent: 'flex-start',
                      padding: '8px 10px',
                      borderWidth: active ? 2.5 : 1.5,
                    }}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              className="btn primary full"
              disabled={selectedBag.length !== 5}
              onClick={() => {
                finishBirthBag(score);
                setSelectedBag([]);
              }}
            >
              {selectedBag.length === 5 ? `Kemas Tas Lahiran! (${selectedBag.length}/5)` : `Pilih ${5 - selectedBag.length} barang lagi`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeModal === 'season2_end') {
    const endType = flags.ENDING_TYPE || 'B';
    const endTitle =
      endType === 'A'
        ? 'Ending A · Rumah Impian'
        : endType === 'B'
        ? 'Ending B · Sederhana tapi Hangat'
        : 'Ending C · Mulai Lagi Bareng';
    const endQuote =
      endType === 'A'
        ? '"Dari balkon lantai 2, kita yang dulu takut nggak punya gaji juga kelihatan. Mereka hebat, ya."'
        : endType === 'B'
        ? '"Rumah kita belum jadi-jadi, Neng." — "Kitanya udah."'
        : '"Kita banyak salahnya ya, A." — "Aa boleh mulai dari yang paling besar?"';

    return (
      <div className="modal-backdrop" onClick={() => setModal(null)}>
        <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Akhir Musim 2">
          <div className="modal-head">
            <h3>
              <Sparkles size={18} /> Akhir Musim 2: Semesta Kecil Kita
            </h3>
            <button className="btn icon-close" onClick={() => setModal(null)} aria-label="Tutup">
              <X size={18} />
            </button>
          </div>
          <div className="modal-body" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 42 }}>{endType === 'A' ? '🏡✨🌟' : endType === 'B' ? '☕🏡💛' : '🤍🪑🌱'}</div>
            <h2 style={{ fontFamily: 'var(--v2-display)', margin: '0 0 4px' }}>{endTitle}</h2>
            <p style={{ margin: 0, fontSize: 13.5, fontStyle: 'italic', color: 'var(--wood-dark)', fontWeight: 700 }}>
              {endQuote}
            </p>
            <div className="sub-card" style={{ textAlign: 'left', fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
              <div>• Jalur Keluarga: <b>{flags.PUNYA_BAYI ? `Bertiga (${flags.BABY_NAME || 'Dedek'})` : 'Berdua (Cicilan si kucing)'}</b></div>
              <div>• Pagar Damai: <b>{flags.DAMAI_PAGAR ? 'YA' : 'TIDAK'}</b> · Teman Bu Mimin: <b>{flags.TEMAN_MIMIN ? 'YA' : 'TIDAK'}</b></div>
              <div>• Tolong Asep: <b>{flags.TOLONG_ASEP ? 'YA' : 'TIDAK'}</b> · Bantu Nina–Raka: <b>{flags.BANTU_NINA_RAKA ? 'YA' : 'TIDAK'}</b></div>
              <div>• Usaha Keluarga: <b>{flags.PUNYA_WARUNG ? 'YA' : 'TIDAK'}</b> · Percaya: <b>{suami.emotions.percaya}/{istri.emotions.percaya}</b></div>
              <div>• Uang Bersama: <b>{formatRp(money)}</b> · Hadiah: <b>Lampu Semesta ✨</b></div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>
              Bu Mimin (WA): "Lampunya masih nyala ya jam segini" · {istri.name}: "Iya, Bu. Masih nyala."
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn primary" style={{ flex: 1 }} onClick={() => setModal(null)}>
                Lanjut Mode Bebas di Sunnyvale
              </button>
              <button className="btn sm" onClick={resetSave}>
                Reset Preferensi
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

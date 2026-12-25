import { useEffect, useRef, useState } from 'react';
import { Bell, BellOff, Mail, Music, Receipt, Send, ShoppingBag, X } from 'lucide-react';
import { formatClock, formatRp, useGameStore } from '../store/useGameStore';
import { NPCS } from '../data/npcs';
import {
  getV1PartnerStatus,
  getV1SharedWaMessages,
  openV1PanelDirect,
  subscribeV1PartnerStatus,
  type PartnerPresenceStatus,
} from '../bridge/v1Bridge';

const STICKERS = ['🙏', '😁', '❤️', '🙈', '🍲', '💪'];

const WA_TEMPLATES_SUAMI = [
  'Sayang, aku berangkat kerja dulu ya 🏍️',
  'Udah sampai kantor, Neng 👍',
  'Jangan lupa makan siang ya ❤️',
  'Aku pulang sekarang, mau nitip apa?',
  'Maaf agak telat pulang hari ini 🙏',
  'Kangen kamu, semangat ya 🥰',
];

const WA_TEMPLATES_ISTRI = [
  'Hati-hati di jalan ya, Aa ❤️',
  'Bekal & sarapan udah siap 🍱',
  'Jangan telat makan ya 🙏',
  'Malam ini mau dimasakin apa?',
  'Di rumah aman, semangat kerjanya! 💪',
  'Aa pulang jam berapa nanti?',
];

export function SunnyPhone() {
  const activeModal = useGameStore((s) => s.activeModal);
  const setModal = useGameStore((s) => s.setModal);
  const day = useGameStore((s) => s.day);
  const clockMinutes = useGameStore((s) => s.clockMinutes);
  const waMessages = useGameStore((s) => s.waMessages);
  const waMuted = useGameStore((s) => s.waMuted);
  const waUnread = useGameStore((s) => s.waUnread);
  const markWaRead = useGameStore((s) => s.markWaRead);
  const toggleWaMute = useGameStore((s) => s.toggleWaMute);
  const sendWaMessage = useGameStore((s) => s.sendWaMessage);
  const mergeSharedWaMessages = useGameStore((s) => s.mergeSharedWaMessages);
  const paySlips = useGameStore((s) => s.paySlips);
  const mailbox = useGameStore((s) => s.mailbox);
  const collectMailbox = useGameStore((s) => s.collectMailbox);
  const suami = useGameStore((s) => s.suami);
  const istri = useGameStore((s) => s.istri);
  const activeRole = useGameStore((s) => s.activeRole);

  const [tab, setTab] = useState<'wa' | 'slip' | 'mail' | 'radio'>('wa');
  const [waChannel, setWaChannel] = useState<'warga' | 'pasangan' | 'japri'>('warga');
  const [japriNpcId, setJapriNpcId] = useState<string>('sari');
  const [draft, setDraft] = useState('');
  const [radioPlaying, setRadioPlaying] = useState(false);
  const [partnerStatus, setPartnerStatus] = useState<PartnerPresenceStatus>(() => getV1PartnerStatus());

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const partnerName = activeRole === 'suami' ? istri.name : suami.name;

  const filteredMsgs = waMessages.filter((m) => {
    if (waChannel === 'japri') return m.channel === 'japri' && m.japriNpcId === japriNpcId;
    return m.channel === waChannel;
  });

  useEffect(() => {
    const openPartner = () => {
      setTab('wa');
      setWaChannel('pasangan');
    };
    const w = window as unknown as { __oluOpenWaPartner?: boolean };
    if (activeModal === 'phone' && w.__oluOpenWaPartner) {
      w.__oluOpenWaPartner = false;
      openPartner();
    }
    window.addEventListener('olu:open-wa-partner', openPartner);
    return () => window.removeEventListener('olu:open-wa-partner', openPartner);
  }, [activeModal]);

  // Live partner online/offline presence + immediate WA pull whenever phone is open
  useEffect(() => {
    if (activeModal !== 'phone') return;
    const unsub = subscribeV1PartnerStatus(setPartnerStatus);
    const pullLatest = () => {
      const incoming = getV1SharedWaMessages();
      if (incoming.length) mergeSharedWaMessages(incoming);
    };
    pullLatest();
    const iv = setInterval(pullLatest, 2500);
    return () => {
      unsub();
      clearInterval(iv);
    };
  }, [activeModal, mergeSharedWaMessages]);

  useEffect(() => {
    if (activeModal === 'phone' && tab === 'wa' && waUnread > 0) {
      markWaRead();
    }
  }, [activeModal, tab, waUnread, markWaRead]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [filteredMsgs.length, waChannel, japriNpcId, tab, activeModal]);

  const toggleRadio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('./audio/radio-track-1.m4a');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.55;
    }
    if (radioPlaying) {
      audioRef.current.pause();
      setRadioPlaying(false);
    } else {
      audioRef.current.play().then(() => setRadioPlaying(true)).catch(() => setRadioPlaying(false));
    }
  };

  if (activeModal !== 'phone') return null;

  const uncollectedMail = mailbox.filter((m) => !m.collected).length;
  const partnerSubtitle = partnerStatus.online
    ? partnerStatus.area
      ? `🟢 Online · di ${partnerStatus.area}`
      : '🟢 Online · Langsung ke HP pasangan'
    : partnerStatus.hasPartner
    ? '⚪ Offline · Balasan otomatis siaga'
    : '⚪ Belum gabung · Bot siaga';

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="phone-shell" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="HP SunnyPhone">
        <div className="phone-status">
          <span>{formatClock(clockMinutes)}</span>
          <span>Hari {day}</span>
          <span>4G · 94%</span>
        </div>

        <div className="phone-screen">
          <div className="phone-app-head">
            <div>
              <strong>
                {tab === 'wa'
                  ? waChannel === 'warga'
                    ? 'Warga Sunnyvale'
                    : waChannel === 'pasangan'
                    ? `Chat ${partnerName}`
                    : `Japri ${NPCS.find((n) => n.id === japriNpcId)?.name ?? ''}`
                  : tab === 'slip'
                  ? 'Slip Gaji Bulanan'
                  : tab === 'mail'
                  ? 'Kotak Surat Hadiah'
                  : 'Radio Rumah'}
              </strong>
              <small style={tab === 'wa' && waChannel === 'pasangan' && partnerStatus.online ? { color: '#C8FFE4', opacity: 1 } : undefined}>
                {tab === 'wa' && waChannel === 'warga'
                  ? 'Bu Sari, Pak Budi, Nina, Raka, Bu Mimin, +4'
                  : tab === 'wa' && waChannel === 'pasangan'
                  ? partnerSubtitle
                  : 'SunnyPhone'}
              </small>
            </div>
            <div style={{ display: 'flex', gap: 5, alignItems: 'center', flexShrink: 0 }}>
              <button
                className="btn sm"
                style={{
                  minHeight: 32,
                  padding: '4px 8px',
                  fontSize: 11.5,
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FFFDF8',
                  borderColor: 'rgba(255,255,255,0.35)',
                  boxShadow: 'none',
                }}
                onClick={() => {
                  setModal(null);
                  openV1PanelDirect('phone');
                }}
                title="Buka SakuBank, Shoppy, DANA & GoPay"
              >
                <ShoppingBag size={13} /> Bank
              </button>
              {tab === 'wa' && (
                <button
                  className="btn icon-close"
                  onClick={toggleWaMute}
                  title={waMuted ? 'Bunyikan Grup' : 'Bisukan Grup'}
                  aria-label={waMuted ? 'Bunyikan Grup' : 'Bisukan Grup'}
                >
                  {waMuted ? <BellOff size={16} /> : <Bell size={16} />}
                </button>
              )}
              <button
                className="btn icon-close"
                onClick={() => setModal(null)}
                aria-label="Tutup HP"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Phone App Switcher Bar (includes Kas & Karier inside HP) */}
          <div
            style={{
              flex: 'none',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 4,
              padding: '6px 8px',
              background: '#EFE7DC',
              borderBottom: '1px solid #D8CEBF',
            }}
          >
            <button
              className={`tab-btn ${tab === 'wa' ? 'active' : ''}`}
              style={{ position: 'relative' }}
              onClick={() => setTab('wa')}
            >
              Pesan
              {waUnread > 0 && <span className="v2-tab-red-dot" aria-label={`${waUnread} pesan baru`}>{waUnread > 9 ? '9+' : waUnread}</span>}
            </button>
            <button className="tab-btn" onClick={() => setModal('budget')}>
              Kas
            </button>
            <button className="tab-btn" onClick={() => setModal('career')}>
              Karier
            </button>
            <button className={`tab-btn ${tab === 'slip' ? 'active' : ''}`} onClick={() => setTab('slip')}>
              <Receipt size={13} style={{ display: 'inline', marginRight: 3 }} />
              Slip
            </button>
            <button className={`tab-btn ${tab === 'mail' ? 'active' : ''}`} onClick={() => setTab('mail')}>
              <Mail size={13} style={{ display: 'inline', marginRight: 3 }} />
              Surat{uncollectedMail > 0 ? ` (${uncollectedMail})` : ''}
            </button>
            <button className={`tab-btn ${tab === 'radio' ? 'active' : ''}`} onClick={() => setTab('radio')}>
              <Music size={13} style={{ display: 'inline', marginRight: 3 }} />
              Radio
            </button>
          </div>

          {/* WA TAB — FULL FLEX HEIGHT, ZERO CLIPPING! */}
          {tab === 'wa' && (
            <>
              <div
                style={{
                  flex: 'none',
                  display: 'flex',
                  gap: 5,
                  padding: '6px 8px',
                  background: '#F6F0E6',
                  borderBottom: '1px solid #E2D8C8',
                  overflowX: 'auto',
                }}
              >
                <button
                  className={`btn sm ${waChannel === 'warga' ? 'sage' : ''}`}
                  onClick={() => setWaChannel('warga')}
                >
                  Grup Warga
                </button>
                <button
                  className={`btn sm ${waChannel === 'pasangan' ? 'rose' : ''}`}
                  onClick={() => setWaChannel('pasangan')}
                >
                  {partnerStatus.online ? '🟢 ' : ''}{partnerName}
                </button>
                <button
                  className={`btn sm ${waChannel === 'japri' ? 'primary' : ''}`}
                  onClick={() => setWaChannel('japri')}
                >
                  Pesan Pribadi
                </button>
                {waChannel === 'japri' && (
                  <select
                    className="input"
                    style={{ width: 'auto', padding: '4px 8px', fontSize: 16 }}
                    value={japriNpcId}
                    onChange={(e) => setJapriNpcId(e.target.value)}
                  >
                    {NPCS.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="wa-chat-scroll" ref={scrollRef}>
                {filteredMsgs.length === 0 && (
                  <div className="wa-bubble sys">Belum ada pesan di ruang ini. Mulai sapa duluan yuk!</div>
                )}
                {filteredMsgs.map((m) => {
                  const partnerRole = activeRole === 'suami' ? 'istri' : 'suami';
                  const isMine =
                    !m.isSystem &&
                    (m.senderId === activeRole ||
                      (!!m.isPlayer && m.senderId !== partnerRole && (!m.senderId || m.senderId === 'player')));
                  return (
                  <div
                    key={m.id}
                    className={`wa-bubble ${m.isSystem ? 'sys' : isMine ? 'me' : ''}`}
                  >
                    {!m.isSystem && !isMine && <div className="wa-sender">{m.sender}</div>}
                    {m.deleted ? (
                      <em style={{ color: '#7A7A7A' }}>🚫 Pesan ini telah dihapus</em>
                    ) : m.sticker ? (
                      <span style={{ fontSize: 28 }}>{m.sticker}</span>
                    ) : (
                      <span>{m.text}</span>
                    )}
                    <span className="wa-meta">
                      Hari {m.day} · {m.time}
                      {m.readBy ? ` · Dibaca ${m.readBy} orang` : ''}
                    </span>
                  </div>
                  );
                })}
              </div>

              <div className="wa-composer">
                {waChannel === 'pasangan' && (
                  <div className="wa-templates" aria-label="Template pesan cepat">
                    {(activeRole === 'suami' ? WA_TEMPLATES_SUAMI : WA_TEMPLATES_ISTRI).map((tpl) => (
                      <button
                        key={tpl}
                        type="button"
                        className="wa-tpl-btn"
                        onClick={() => sendWaMessage(tpl, 'pasangan')}
                      >
                        {tpl}
                      </button>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 5, overflowX: 'auto' }}>
                  {STICKERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className="btn sm"
                      style={{ minHeight: 28, padding: '2px 7px', fontSize: 15 }}
                      onClick={() => sendWaMessage('', waChannel, japriNpcId, st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <form
                  className="wa-input-row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!draft.trim()) return;
                    sendWaMessage(draft, waChannel, japriNpcId);
                    setDraft('');
                  }}
                >
                  <input
                    className="input"
                    style={{ flex: 1, padding: '7px 10px', fontSize: 16 }}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Ketik pesan WA..."
                  />
                  <button type="submit" className="btn sage sm" aria-label="Kirim WA">
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </>
          )}

          {/* SLIP GAJI TAB */}
          {tab === 'slip' && (
            <div className="wa-chat-scroll" style={{ background: '#FAF5EC' }}>
              {paySlips.length === 0 ? (
                <div className="sub-card">
                  <b>Belum Ada Slip Gaji</b>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
                    Gajian jatuh setiap Jumat minggu ke-4 (Hari 26, 54, 82, dst). Gaji pertama dihitung prorata (hari kerja / 20).
                  </p>
                </div>
              ) : (
                paySlips.map((sl, idx) => (
                  <div key={idx} className="sub-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                      <span>
                        {sl.name} · {sl.rank}
                      </span>
                      <span style={{ color: 'var(--sage)' }}>Bulan {sl.month}</span>
                    </div>
                    <small style={{ color: 'var(--muted)', fontWeight: 700 }}>
                      {sl.company} ({sl.daysWorked} hari kerja)
                    </small>
                    <div style={{ fontSize: 12.5, display: 'grid', gap: 2 }}>
                      <div>Gaji Pokok: <b>{formatRp(sl.basePay)}</b></div>
                      <div>Lembur: <b>+{formatRp(sl.overtime)}</b></div>
                      <div>Potongan Telat: <b>-{formatRp(sl.lateDeduction)}</b></div>
                      <div style={{ borderTop: '1px dashed #D8C5A8', paddingTop: 4, fontSize: 14 }}>
                        Terima Bersih: <b style={{ color: 'var(--sage)' }}>{formatRp(sl.netPay)}</b>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* KOTAK SURAT TAB */}
          {tab === 'mail' && (
            <div className="wa-chat-scroll" style={{ background: '#FAF5EC' }}>
              {mailbox.length === 0 ? (
                <div className="sub-card">
                  <b>Kotak Surat Kosong</b>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
                    Hadiah misi yang lupa diklaim tidak pernah hangus—otomatis dikirim ke sini!
                  </p>
                </div>
              ) : (
                mailbox.map((m) => (
                  <div key={m.id} className="sub-card">
                    <b>{m.title}</b>
                    <small style={{ color: 'var(--muted)' }}>{m.desc}</small>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--terracotta)' }}>
                        {m.coins ? `+${m.coins} Koin Cinta ` : ''}
                        {m.money ? `+${formatRp(m.money)}` : ''}
                      </span>
                      <button
                        className="btn primary sm"
                        disabled={m.collected}
                        onClick={() => collectMailbox(m.id)}
                      >
                        {m.collected ? 'Diambil' : 'Ambil'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* RADIO TAB */}
          {tab === 'radio' && (
            <div className="wa-chat-scroll" style={{ background: '#FAF5EC', justifyContent: 'center', alignItems: 'center' }}>
              <div className="sub-card" style={{ width: '100%', textAlign: 'center', padding: 20 }}>
                <div style={{ fontSize: 38 }}>📻</div>
                <b style={{ fontFamily: 'var(--font-display)', fontSize: 17 }}>Radio Sunnyvale FM</b>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
                  {radioPlaying ? 'Sedang memutar lagu santai di ruang tamu...' : 'Putar musik latar hangat sambil menata rumah.'}
                </p>
                <button className={`btn ${radioPlaying ? 'sage' : 'primary'} full`} onClick={toggleRadio}>
                  {radioPlaying ? 'Jeda Radio' : 'Putar Lagu'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

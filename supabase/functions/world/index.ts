// Edge Function `world`: satu-satunya jalan untuk mengubah dunia di cloud.
// reducer.js dibuat oleh `npm run bundle:edge` dari src/sync/reducer.ts.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { makeDoc, migrate, redact, reduce } from './reducer.js';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'content-type': 'application/json' } });
const url = Deno.env.get('SUPABASE_URL')!;
const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
/** 12 karakter acak kriptografis tanpa bias (sekitar 59 bit). */
const newCode = () => { let s = ''; while (s.length < 12) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && s.length < 12) s += ABC[b % 31]; return s; };
const hash = async (c: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(c)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const WHY: Record<string, string> = { tidak_berlaku: 'Kode undangan salah, sudah dipakai, atau kedaluwarsa.', penuh: 'Dunia ini sudah berisi dua orang.', terlalu_sering: 'Terlalu banyak percobaan. Coba lagi satu jam lagi.', bukan_anggota: 'Kamu bukan anggota dunia ini.' };
const isId = (s: unknown): s is string => typeof s === 'string' && /^[0-9a-f-]{36}$/.test(s);

// deno-lint-ignore no-explicit-any
const load = async (world: string, uid: string): Promise<any> => {
  const { data: m } = await admin.from('world_members').select('slot').eq('world_id', world).eq('user_id', uid).maybeSingle(); if (!m) return null;
  const { data } = await admin.from('couple_worlds').select('doc, seq').eq('id', world).single(); return data && { ...migrate(data.doc), seq: data.seq };
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const token = (req.headers.get('authorization') ?? '').replace(/^Bearer /, '');
    const { data: { user } } = await admin.auth.getUser(token); if (!user) return json({ err: 'Masuk dulu, ya.' }, 401);
    const raw = await req.text(); if (raw.length > 16000) return json({ err: 'Permintaan terlalu besar' }, 413);
    const b = JSON.parse(raw), uid = user.id;

    if (b.do === 'create') { const { data, error } = await admin.rpc('create_world', { p_user: uid, p_doc: makeDoc('', Date.now()) }); return error ? json({ err: 'Dunia belum bisa dibuat.' }) : json({ world: data }); }
    if (b.do === 'join') { const code = String(b.code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, ''); const { data } = await admin.rpc('join_world', { p_user: uid, p_hash: await hash(code) }); return String(data).startsWith('ok:') ? json({ world: String(data).slice(3) }) : json({ err: WHY[data] ?? WHY.tidak_berlaku }); }
    if (!isId(b.world)) return json({ err: 'Dunia tidak dikenal' }, 400);
    if (b.do === 'invite') { const code = newCode(), until = Date.now() + 3 * 86400_000; const { data } = await admin.rpc('create_invite', { p_user: uid, p_world: b.world, p_hash: await hash(code), p_until: new Date(until).toISOString() }); return data === 'ok' ? json({ code, until }) : json({ err: WHY[data] ?? 'Undangan belum bisa dibuat.' }); }
    if (b.do === 'get') { const d = await load(b.world, uid); return d ? json({ doc: redact(d, uid) }) : json({ err: WHY.bukan_anggota }, 403); }
    if (b.do === 'op') {
      const op = { ...b.op, bot: undefined }; if (typeof op.oid !== 'string' || op.oid.length > 40) return json({ err: 'Permintaan tidak valid' }, 400);
      op.by = uid; // identitas selalu dari sesi masuk, bukan dari klien
      for (let i = 0; i < 6; i++) {
        const d = await load(b.world, uid); if (!d) return json({ err: WHY.bukan_anggota }, 403);
        const ts = Date.now(), r = reduce(d, op, ts);
        if (r.err !== undefined) { const { data: old } = await admin.from('world_ops').select('seq, ts').eq('world_id', b.world).eq('oid', op.oid).maybeSingle(); return old ? json({ seq: old.seq, ts: old.ts }) : json({ err: r.err }); }
        const n = r.doc, had = (l: { id: string }[]) => new Set(l.map((x) => x.id)), tx = had(d.tx), no = had(d.notes), fo = had(d.photos);
        // Kejutan tidak disiarkan: tiap perangkat mengambil salinan yang sudah disensor untuknya.
        const secret = op.t === 'surprise' || op.t === 'reveal', msg = secret ? { muat: n.seq } : { op, ts, seq: n.seq };
        const { data, error } = await admin.rpc('commit_op', { p_world: b.world, p_user: uid, p_oid: op.oid, p_expect: d.seq, p_doc: n, p_ts: ts, p_msg: msg, p_tx: n.tx.filter((x: { id: string }) => !tx.has(x.id)), p_letters: n.notes.filter((x: { id: string }) => !no.has(x.id)), p_photos: n.photos.filter((x: { id: string }) => !fo.has(x.id)), p_photo_gone: op.t === 'photoDel' ? op.id : null });
        if (error) return json({ err: 'Belum tersimpan' }, 500);
        if (data === 'stale') continue;
        if (data === 'bukan_anggota') return json({ err: WHY.bukan_anggota }, 403);
        if (String(data).startsWith('dup:')) { const [, seq, t] = String(data).split(':'); return json({ seq: Number(seq), ts: Number(t) }); }
        if (op.t === 'photoDel' && typeof op.id === 'string' && /^[a-z0-9]{4,24}$/.test(op.id)) void admin.storage.from('album').remove([`${b.world}/${op.id}.jpg`]);
        return json(secret ? { seq: n.seq, ts, muat: true } : { seq: n.seq, ts });
      }
      return json({ err: 'sibuk' }, 503);
    }
    return json({ err: 'Tidak dikenal' }, 400);
  } catch { return json({ err: 'Permintaan tidak valid' }, 400); }
});

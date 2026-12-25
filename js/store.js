/* Mentés a böngészőbe (IndexedDB), pakli-ellenőrzés, importálás. */
(function (root) {
  'use strict';
  let dbp;
  function db() {
    return dbp || (dbp = new Promise((ok, bad) => {
      const r = indexedDB.open('mikor-volt', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => bad(r.error);
    }));
  }
  async function run(mode, fn) {
    const d = await db();
    return new Promise((ok, bad) => {
      const tx = d.transaction('kv', mode), req = fn(tx.objectStore('kv'));
      tx.oncomplete = () => ok(req.result);
      tx.onerror = tx.onabort = () => bad(tx.error);
    });
  }
  const get = k => run('readonly', s => s.get(k));
  const set = (k, v) => run('readwrite', s => s.put(v, k));
  const del = k => run('readwrite', s => s.delete(k));

  const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(36).padStart(2, '0')).join('');
  const isImg = s => typeof s === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s);

  /* Spotify-dal azonosítója linkből ("Dal linkjének másolása") vagy magából az azonosítóból; ha nem az, null. */
  function songId(s) {
    const t = String(s ?? '').trim();
    const m = t.match(/(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/|spotify:track:)([A-Za-z0-9]{22})(?![A-Za-z0-9])/i);
    return m ? m[1] : /^[A-Za-z0-9]{22}$/.test(t) ? t : null;
  }

  function cleanCard(c) {
    if (!c || typeof c !== 'object') return null;
    const text = String(c.text ?? '').trim().slice(0, 160);
    const year = c.year === null || c.year === '' ? NaN : Number(c.year);
    if (!text || !Number.isInteger(year) || Math.abs(year) > 99999) return null;
    const card = { id: uid(), text, year, note: String(c.note ?? '').trim().slice(0, 300) };
    if (isImg(c.img)) card.img = c.img;
    const song = songId(c.song);
    if (song) card.song = song;
    return card;
  }

  function parseDeckFile(text) {
    let d;
    try { d = JSON.parse(text); } catch { throw new Error('Ezt a fájlt nem tudom megnyitni, nem pakli van benne.'); }
    if (!d || !Array.isArray(d.cards)) throw new Error('Ebben a fájlban nincsenek kártyák.');
    const cards = d.cards.map(cleanCard).filter(Boolean);
    if (!cards.length) throw new Error('Ebben a fájlban egyetlen használható kártya sincs.');
    return { id: uid(), name: String(d.name || 'Importált pakli').trim().slice(0, 60), cards, dropped: d.cards.length - cards.length };
  }
  const deckFile = d => JSON.stringify({ app: 'mikor-volt', v: 1, name: d.name, cards: d.cards.map(({ text, year, note, img, song }) => ({ text, year, note, img, song })) }, null, 1);

  /* "1969; Holdra szállás", "Holdra szállás<TAB>1969", "i. e. 44 Caesar halála" */
  function parseLines(text) {
    const cards = [], bad = [];
    const Y = '((?:i\\.?\\s*e\\.?\\s*)?-?\\d{1,5})';
    const first = new RegExp('^' + Y + '(?:\\s*[;\\t|:]\\s*|\\.?\\s+(?:[-–—]\\s+)?)(.+)$', 'i');
    const last = new RegExp('^(.+?)\\s*[;\\t|]\\s*' + Y + '\\.?$', 'i');
    for (const line of text.split(/\r?\n/)) {
      /* A sorban lehet Spotify-link is: "1987; Előadó: Cím; https://open.spotify.com/track/..." */
      const link = line.match(/(?:https?:\/\/)?open\.spotify\.com\/\S+|spotify:track:\w+/i);
      const l = (link ? line.replace(link[0], '') : line).replace(/[\s;|]+$/, '').trim();
      if (!line.trim()) continue;
      let m = l.match(last), y, t;
      if (m) [, t, y] = m;
      else if ((m = l.match(first))) [, y, t] = m;
      const bc = y && /^i/i.test(y);
      const num = y && Number(y.replace(/^i\.?\s*e\.?\s*/i, ''));
      const card = m && cleanCard({ text: t, year: bc ? -Math.abs(num) : num, song: link?.[0] });
      if (card && (!link || card.song)) cards.push(card); else bad.push(line.trim());
    }
    return { cards, bad };
  }

  /* Kép kicsinyítése, hogy telefonon és hálózaton is gyors maradjon. */
  async function shrinkImage(file) {
    const url = URL.createObjectURL(file);
    try {
      const im = new Image();
      im.src = url;
      await im.decode();
      const k = Math.min(1, 480 / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.naturalWidth * k));
      c.height = Math.max(1, Math.round(im.naturalHeight * k));
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(im, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.8);
    } finally { URL.revokeObjectURL(url); }
  }

  const api = { get, set, del, uid, isImg, songId, cleanCard, parseDeckFile, deckFile, parseLines, shrinkImage };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.MV = root.MV || {}).store = api;
})(typeof window !== 'undefined' ? window : globalThis);

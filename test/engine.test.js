const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../js/engine.js');
const decks = require('../js/decks.js');
const S = require('../js/store.js');

const card = y => ({ id: 'c' + y, text: 'e' + y, year: y });
const people = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }, { id: 'c', name: 'C' }];
function game(opts = {}) {
  const s = E.create({ players: people, cards: [1, 2, 3, 4, 5, 6, 7, 8].map(y => card(y * 100)), target: 3, tokens: 2, ...opts });
  s.players[0].cards = [card(1000), card(1500)];
  s.current = card(1200);
  return s;
}

test('azonos évszám mindkét oldalon jó', () => {
  const c = [card(1900), card(1950)];
  assert.ok(E.fits(c, 0, 1900) && E.fits(c, 1, 1900) && !E.fits(c, 2, 1900));
});
test('jó lerakás, zseton nélkül rögtön felfed', () => {
  const s = game({ tokens: 0 });
  assert.ok(E.act(s, { type: 'place', pid: 'a', gap: 1, guess: 1200 }));
  assert.equal(s.phase, 'reveal');
  assert.deepEqual(s.players[0].cards.map(c => c.year), [1000, 1200, 1500]);
  assert.equal(s.players[0].tokens, 0);
  E.act(s, { type: 'next' });
  assert.deepEqual(s.winners, ['a']);
});
test('csak a soron lévő rakhat, csak érvényes helyre', () => {
  const s = game();
  assert.equal(E.act(s, { type: 'place', pid: 'b', gap: 0 }), false);
  for (const gap of [-1, 3, 0.5, '1', undefined]) assert.equal(E.act(s, { type: 'place', pid: 'a', gap }), false);
});
test('vitatás: a jó helyre tippelő viszi a kártyát', () => {
  const s = game();
  s.players[1].cards = [card(1100), card(1900)];
  E.act(s, { type: 'place', pid: 'a', gap: 0 });
  assert.equal(s.phase, 'challenge');
  assert.equal(E.act(s, { type: 'challenge', pid: 'b', gap: 0 }), false);
  assert.ok(E.act(s, { type: 'challenge', pid: 'b', gap: 1 }));
  assert.equal(E.act(s, { type: 'challenge', pid: 'c', gap: 1 }), false);
  assert.ok(E.act(s, { type: 'pass', pid: 'c' }));
  assert.equal(s.result.stolenBy, 'b');
  assert.deepEqual(s.players[1].cards.map(c => c.year), [1100, 1200, 1900]);
  assert.equal(s.players[1].tokens, 1);
  assert.equal(s.players[0].cards.length, 2);
});
test('pontos évszám zsetont ér, átugrás zsetonba kerül', () => {
  const s = game();
  assert.ok(E.act(s, { type: 'skip', pid: 'a' }));
  assert.equal(s.players[0].tokens, 1);
  const y = s.current.year;
  E.act(s, { type: 'place', pid: 'a', gap: 0, guess: y });
  E.act(s, { type: 'reveal' });
  assert.equal(s.players[0].tokens, 2);
});
test('elfogyó pakli: a legtöbb kártya nyer', () => {
  const s = game({ tokens: 0, target: 99 });
  s.deck = [];
  E.act(s, { type: 'place', pid: 'a', gap: 0 });
  E.act(s, { type: 'next' });
  assert.equal(s.phase, 'over');
  assert.deepEqual(s.winners, ['a']);
});
test('a nézet nem árulja el az évszámot felfedés előtt', () => {
  const s = game();
  s.current = { id: 'x', text: 'titok', year: 1234, note: 'megjegyzes', img: 'data:' };
  assert.ok(!/1234|megjegyzes/.test(JSON.stringify(E.view(s))));
  E.act(s, { type: 'place', pid: 'a', gap: 1, guess: 1234 });
  assert.ok(!/1234|megjegyzes/.test(JSON.stringify(E.view(s))));
  E.act(s, { type: 'reveal' });
  assert.equal(E.view(s).current.year, 1234);
});
test('teljes játszmák véletlen lépésekkel véget érnek, kártya nem vész el és nem kettőződik', () => {
  for (let n = 0; n < 200; n++) {
    const s = E.create({ players: people, cards: decks[n % decks.length].cards, target: 6, tokens: n % 4 });
    let i = 0;
    while (s.phase !== 'over') {
      assert.ok(++i < 2000);
      const act = s.players[s.turn], r = k => Math.floor(Math.random() * k);
      if (s.phase === 'place') E.act(s, { type: r(5) ? 'place' : 'skip', pid: act.id, gap: r(act.cards.length + 1), guess: 1900 });
      else if (s.phase === 'challenge') { const u = E.undecided(s)[0]; E.act(s, { type: r(2) ? 'challenge' : 'pass', pid: u.id, gap: r(act.cards.length + 1) }); }
      else E.act(s, { type: 'next' });
      for (const p of s.players) assert.ok(p.cards.every((c, j) => !j || p.cards[j - 1].year <= c.year));
      const ids = s.players.flatMap(p => p.cards.map(c => c.id));
      assert.equal(new Set(ids).size, ids.length);
      assert.ok(s.players.every(p => p.tokens >= 0));
    }
  }
});
test('beépített paklik épek', () => {
  const ids = new Set(), texts = new Set();
  for (const d of decks) {
    assert.ok(d.cards.length >= 38, d.name);
    d.cards.forEach((c, i) => {
      assert.ok(Number.isInteger(c.year) && c.text, c.text);
      assert.ok(!i || (d.cards[0].song ? d.cards[i - 1].year <= c.year : d.cards[i - 1].year < c.year), 'sorrend/ismétlés: ' + c.text);
      assert.ok(!/\b1\d{3}\b|\b20\d{2}\b/.test(c.text), 'évszám a szövegben: ' + c.text);
      assert.ok(c.song === undefined || /^[A-Za-z0-9]{22}$/.test(c.song), 'dal: ' + c.text);
      assert.ok(!ids.has(c.id) && !texts.has(c.text)); ids.add(c.id); texts.add(c.text);
    });
  }
});
test('tömeges bevitel és fájl', () => {
  const r = S.parseLines('1969; Holdra szállás\nEste volt\t2001\ni. e. 44 Caesar halála\n1848. Forradalom\n1990 - 2000 közt\nnincs év');
  assert.deepEqual(r.cards.map(c => [c.year, c.text]), [[1969, 'Holdra szállás'], [2001, 'Este volt'], [-44, 'Caesar halála'], [1848, 'Forradalom'], [1990, '2000 közt']]);
  assert.deepEqual(r.bad, ['nincs év']);
  const d = S.parseDeckFile(S.deckFile({ name: 'P', cards: [...r.cards, { text: 'x', year: 5, img: 'javascript:alert(1)' }, { text: '', year: 1 }] }));
  assert.equal(d.cards.length, 6); assert.equal(d.dropped, 1); assert.equal(d.cards[5].img, undefined);
  assert.throws(() => S.parseDeckFile('{}')); assert.throws(() => S.parseDeckFile('null'));
});

test('csapatos mód: egyenlő osztás, saját kártyát senki sem kap, több körön át', () => {
  for (let n = 2; n <= 8; n++) for (let k = 1; k <= 10; k++) for (let rep = 0; rep < 10; rep++) {
    const players = Array.from({ length: n }, (_, i) => ({ id: 't' + i, name: 'T' + i }));
    const s = E.createTeams({ players, perTeam: k, starts: players.map((_, i) => card(1000 + i)) });
    for (let round = 1; round <= 2; round++) {
      assert.equal(s.phase, 'write');
      players.forEach((p, i) => {
        assert.equal(E.act(s, { type: 'write', pid: p.id, cards: [] }), false);
        assert.ok(E.act(s, { type: 'write', pid: p.id, cards: Array.from({ length: k }, (_, j) => ({ id: `${round}-${i}-${j}`, text: 'x', year: 1234 })) }));
        if (i < n - 1) assert.equal(E.act(s, { type: 'write', pid: p.id, cards: Array(k).fill(card(1)) }), false);
        if (i < n - 1) assert.ok(!/1234/.test(JSON.stringify(E.view(s))));
      });
      const got = {}, seen = new Set();
      while (s.phase !== 'roundend') {
        const me = s.players[s.turn];
        assert.notEqual(s.current.by, me.id);
        got[me.id] = (got[me.id] || 0) + 1; seen.add(s.current.id);
        assert.ok(!/1234/.test(JSON.stringify(E.view(s).current)));
        assert.ok(E.act(s, { type: 'place', pid: me.id, gap: 0 }));
        assert.equal(s.phase, 'reveal');
        E.act(s, { type: 'next' });
      }
      assert.equal(seen.size, n * k);
      assert.ok(players.every(p => got[p.id] === k));
      if (round === 1) assert.ok(E.act(s, { type: 'again' }));
    }
    assert.ok(E.act(s, { type: 'finish' }));
    assert.equal(s.phase, 'over');
  }
});

test('dal: a cím és az év titok a felfedésig, a link nem', () => {
  const s = game({ tokens: 0 }), id = '4PTG3Z6ehGkBFwjybzWkR8';
  s.current = { id: 'x', text: 'Rick Astley', year: 1200, note: 'titkos', song: id };
  assert.ok(!/Rick|1200|titkos/.test(JSON.stringify(E.view(s))));
  assert.equal(E.view(s).current.song, id);
  E.act(s, { type: 'place', pid: 'a', gap: 1 });
  assert.equal(E.view(s).current.text, 'Rick Astley');
});
test('Spotify-linkek felismerése', () => {
  const id = '4PTG3Z6ehGkBFwjybzWkR8';
  for (const t of [id, 'spotify:track:' + id, `https://open.spotify.com/track/${id}?si=ab`, `https://open.spotify.com/intl-hu/track/${id}`]) assert.equal(S.songId(t), id);
  for (const t of ['', null, 'javascript:alert(1)', 'https://open.spotify.com/album/' + id, 'https://spotify.link/abc', id + 'x']) assert.equal(S.songId(t), null);
  const r = S.parseLines(`1987; Rick Astley: Never Gonna Give You Up; https://open.spotify.com/track/${id}?si=1\n1990; Album; https://open.spotify.com/album/${id}`);
  assert.deepEqual([r.cards.length, r.cards[0].year, r.cards[0].text, r.cards[0].song, r.bad.length], [1, 1987, 'Rick Astley: Never Gonna Give You Up', id, 1]);
  assert.equal(S.parseDeckFile(S.deckFile({ name: 'x', cards: r.cards })).cards[0].song, id);
});

test('évszámtipp: a beállított tűrésen belül jár a zseton', () => {
  for (const [tolerance, guess, jar] of [[0, 1200, 1], [0, 1201, 0], [3, 1203, 1], [3, 1197, 1], [3, 1204, 0], [3, 1196, 0], [3, null, 0], [undefined, 1201, 0]]) {
    const s = game({ tolerance });
    E.act(s, { type: 'place', pid: 'a', gap: 1, guess });
    if (s.phase !== 'reveal') E.act(s, { type: 'reveal' });
    assert.equal(s.phase, 'reveal');
    assert.equal(s.players[0].tokens, 2 + jar, `${tolerance} ${guess}`);
  }
});

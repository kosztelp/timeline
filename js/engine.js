/* Játékszabályok. Tiszta logika: nincs benne se képernyő, se hálózat. */
(function (root) {
  'use strict';
  const MAX_TOKENS = 5;

  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* Jó helyen van-e az évszám az adott résben? Azonos évnél mindkét oldal jó. */
  function fits(cards, gap, year) {
    return (gap === 0 || cards[gap - 1].year <= year) &&
      (gap === cards.length || cards[gap].year >= year);
  }

  function insertSorted(cards, card) {
    let i = 0;
    while (i < cards.length && cards[i].year <= card.year) i++;
    cards.splice(i, 0, card);
  }

  function create({ players, cards, target = 10, tokens = 2, tolerance = 0, rng = Math.random }) {
    if (!players.length) throw new Error('Legalább egy játékos kell.');
    if (cards.length < players.length + 1) throw new Error('Kevés a kártya ennyi játékoshoz.');
    const deck = shuffle(cards, rng);
    return {
      players: players.map(p => ({ id: p.id, name: p.name, color: p.color, tokens, cards: [deck.pop()] })),
      target, tokensOn: tokens > 0, tolerance,
      current: deck.pop(), deck,
      turn: 0, phase: 'place',
      placement: null, guess: null, challenges: [], passes: [],
      result: null, winners: null,
    };
  }

  /* Csapatos mód: a csapatok írják a kártyákat, és mindenki csak a többiekét kapja. */
  function createTeams({ players, starts, perTeam = 3 }) {
    if (players.length < 2) throw new Error('Legalább két csapat kell.');
    if (starts.length < players.length) throw new Error('Kevés a kezdőkártya.');
    return {
      mode: 'team', perTeam, round: 1, written: {},
      players: players.map((p, i) => ({ id: p.id, name: p.name, color: p.color, tokens: 0, cards: [starts[i]] })),
      target: 0, tokensOn: false,
      current: null, deck: [],
      turn: 0, phase: 'write',
      placement: null, guess: null, challenges: [], passes: [],
      result: null, winners: null,
    };
  }
  const unwritten = s => s.phase === 'write' ? s.players.filter(p => !s.written[p.id]).map(p => p.id) : [];

  /* Egyenlő elosztás: minden csapat perTeam kártyát kap, sajátot soha.
     A pakli a körbejárás sorrendjében áll össze, így a húzás ugyanaz, mint a sima játékban. */
  function deal(s, rng) {
    const n = s.players.length, hands = s.players.map(() => []);
    s.players.forEach((p, i) => {
      const shift = Math.floor(rng() * (n - 1));
      shuffle(s.written[p.id], rng).forEach((c, j) => hands[(i + 1 + (shift + j) % (n - 1)) % n].push({ ...c, by: p.id }));
    });
    balance(s, hands);
    const first = (s.round - 1) % n, order = [];
    const mixed = hands.map(h => shuffle(h, rng));
    for (let k = 0; k < s.perTeam; k++) for (let i = 0; i < n; i++) order.push(mixed[(first + i) % n][k]);
    s.deck = order.reverse();
    s.written = {};
    s.turn = first;
    draw(s);
  }
  /* Ha a maradék kártyák miatt valakinek több jutott, átad belőle annak, akinek kevesebb. */
  function balance(s, hands) {
    const id = i => s.players[i].id;
    for (;;) {
      const lo = hands.findIndex(h => h.length < s.perTeam);
      if (lo < 0) return;
      const from = hands.findIndex(h => h.length > s.perTeam && h.some(c => c.by !== id(lo)));
      if (from >= 0) { hands[lo].push(hands[from].splice(hands[from].findIndex(c => c.by !== id(lo)), 1)[0]); continue; }
      /* A fölösleg mind a hiányzó csapat sajátja: cserélünk egy harmadikkal. */
      const over = hands.findIndex(h => h.length > s.perTeam);
      const mid = hands.findIndex((h, i) => i !== lo && i !== over && h.some(c => c.by !== id(lo)));
      hands[lo].push(hands[mid].splice(hands[mid].findIndex(c => c.by !== id(lo)), 1)[0]);
      hands[mid].push(hands[over].splice(hands[over].findIndex(c => c.by === id(lo)), 1)[0]);
    }
  }
  function draw(s) {
    s.current = s.deck.pop();
    s.placement = null; s.guess = null; s.challenges = []; s.passes = []; s.result = null;
    s.phase = 'place';
  }

  const active = s => s.players[s.turn];
  const byId = (s, pid) => s.players.find(p => p.id === pid);

  /* Akiknek még dönteniük kell, hogy vitatják-e a lerakást. */
  function undecided(s) {
    if (s.phase !== 'challenge') return [];
    const taken = 1 + s.challenges.length;
    if (taken >= active(s).cards.length + 1) return [];
    return s.players.filter(p => p.id !== active(s).id && p.tokens > 0 &&
      !s.passes.includes(p.id) && !s.challenges.some(c => c.pid === p.id));
  }

  function resolve(s) {
    const me = active(s), card = s.current;
    const ok = fits(me.cards, s.placement, card.year);
    const thief = ok ? null : s.challenges.find(c => fits(me.cards, c.gap, card.year));
    const exact = s.guess !== null && Math.abs(s.guess - card.year) <= (s.tolerance || 0);
    if (exact) me.tokens = Math.min(MAX_TOKENS, me.tokens + 1);
    if (ok) me.cards.splice(s.placement, 0, card);
    else if (thief) insertSorted(byId(s, thief.pid).cards, card);
    s.result = { ok, exact, stolenBy: thief ? thief.pid : null };
    s.phase = 'reveal';
  }

  function finish(s) {
    const best = Math.max(...s.players.map(p => p.cards.length));
    s.winners = s.players.filter(p => p.cards.length === best).map(p => p.id);
    s.phase = 'over';
    s.current = null;
  }

  const validGap = (s, g) => Number.isInteger(g) && g >= 0 && g <= active(s).cards.length;

  /* Egy lépés végrehajtása. true, ha szabályos volt; különben az állás nem változik. */
  function act(s, a, rng = Math.random) {
    const isActive = active(s).id === a.pid;
    switch (a.type) {
      case 'place':
        if (s.phase !== 'place' || !isActive || !validGap(s, a.gap)) return false;
        s.placement = a.gap;
        s.guess = s.tokensOn && Number.isInteger(a.guess) ? a.guess : null;
        s.phase = 'challenge';
        if (!undecided(s).length) resolve(s);
        return true;
      case 'skip':
        if (s.phase !== 'place' || !isActive || active(s).tokens < 1 || !s.deck.length) return false;
        active(s).tokens--;
        s.current = s.deck.pop();
        return true;
      case 'challenge':
        if (!undecided(s).some(p => p.id === a.pid) || !validGap(s, a.gap)) return false;
        if (a.gap === s.placement || s.challenges.some(c => c.gap === a.gap)) return false;
        byId(s, a.pid).tokens--;
        s.challenges.push({ pid: a.pid, gap: a.gap });
        if (!undecided(s).length) resolve(s);
        return true;
      case 'pass':
        if (!undecided(s).some(p => p.id === a.pid)) return false;
        s.passes.push(a.pid);
        if (!undecided(s).length) resolve(s);
        return true;
      case 'reveal':
        if (s.phase !== 'challenge') return false;
        resolve(s);
        return true;
      case 'next':
        if (s.phase !== 'reveal') return false;
        if (s.mode === 'team' && !s.deck.length) { s.phase = 'roundend'; s.current = null; return true; }
        if (s.mode !== 'team' && (s.players.some(p => p.cards.length >= s.target) || !s.deck.length)) { finish(s); return true; }
        s.turn = (s.turn + 1) % s.players.length;
        draw(s);
        return true;
      case 'write':
        if (!unwritten(s).includes(a.pid) || !Array.isArray(a.cards) || a.cards.length !== s.perTeam) return false;
        s.written[a.pid] = a.cards;
        if (!unwritten(s).length) deal(s, rng);
        return true;
      case 'again':
        if (s.phase !== 'roundend') return false;
        s.round++; s.phase = 'write';
        return true;
      case 'finish':
        if (s.phase !== 'roundend') return false;
        finish(s);
        return true;
      default:
        return false;
    }
  }

  /* Amit a képernyők megkapnak: az évszám csak felfedés után van benne, kép helyett csak jelzés. */
  function view(s) {
    const strip = (c, secret) => {
      const v = { id: c.id, text: c.text, hasImg: !!c.img };
      if (c.by) v.by = c.by;
      /* Dalnál a cím is titok a felfedésig. */
      if (c.song) { v.song = c.song; if (secret) { v.text = 'Mikor jelent meg ez a dal?'; v.hasImg = false; } }
      if (!secret) { v.year = c.year; v.note = c.note || ''; }
      return v;
    };
    return {
      players: s.players.map(p => ({ id: p.id, name: p.name, color: p.color, tokens: p.tokens, cards: p.cards.map(c => strip(c)) })),
      team: s.mode === 'team', round: s.round, perTeam: s.perTeam, unwritten: unwritten(s),
      target: s.target, tokensOn: s.tokensOn, tolerance: s.tolerance || 0, turn: s.turn, phase: s.phase,
      current: s.current && strip(s.current, s.phase !== 'reveal'),
      left: s.deck.length, placement: s.placement,
      guess: s.phase === 'reveal' ? s.guess : null,
      challenges: s.challenges.slice(), undecided: undecided(s).map(p => p.id),
      result: s.result, winners: s.winners,
    };
  }

  const api = { create, createTeams, act, view, fits, undecided, shuffle, MAX_TOKENS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else (root.MV = root.MV || {}).engine = api;
})(typeof window !== 'undefined' ? window : globalThis);

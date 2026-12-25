'use strict';
/* =====================================================================
   Oyun modları, zorluk, bölgeler (biome), dalga planları ve mutasyonlar
   ===================================================================== */
const DIFFS = {
  easy:   { name: () => L('Kolay', 'Easy'),   hp: 0.8, dmg: 0.65, count: 0.8, score: 0.7 },
  normal: { name: () => L('Normal', 'Normal'), hp: 1,   dmg: 1,    count: 1,   score: 1 },
  hard:   { name: () => L('Zor', 'Hard'),     hp: 1.3, dmg: 1.4,  count: 1.2, score: 1.5 },
};
// unlock: hangi zombi türü kaçıncı dalgadan itibaren çıkar
const UNLOCK_FAST = { runner: 2, spitter: 3, bomber: 4, tank: 5, shield: 6, splitter: 7, screamer: 8, ghost: 9, leaper: 4, toxic: 6, charger: 7, dodger: 8, necro: 9 };
const MODES = {
  story: {
    name: () => L('Hikâye', 'Story'), tag: () => L('5 bölüm, 20 dalga, 7 boss.', '5 chapters, 20 waves, 7 bosses.'),
    desc: () => L('Karaorman\'da güneş üç gündür doğmuyor. Kapıyı bul, geceyi bitir.', 'The sun has not risen over Blackwood for three days. Find the Gate, end the night.'),
    total: 20, count: n => 22 + 5.6 * n, picks: 1, firstPicks: 1,
    unlock: { runner: 2, spitter: 5, tank: 6, splitter: 7, bomber: 9, shield: 10, screamer: 13, ghost: 17, leaper: 3, toxic: 11, charger: 14, dodger: 15, necro: 18 },
    bosses: { 4: ['butcher'], 8: ['plague'], 12: ['ember', 'frost'], 16: ['subject'], 20: ['boss'] }, // 20: Azrail, ardından Kapının Efendisi
    bossHp: (n, t) => (t === 'boss' ? 1.5 : 1),
  },
  classic: {
    name: () => L('Klasik', 'Classic'), tag: () => '',
    desc: () => L('Oyunun özgün hâli: 10 dalga, sonunda Azrail.', 'The original game: 10 waves with the Reaper at the end.'),
    total: 10, count: n => CONFIG.waves.counts[n - 1], unlock: { runner: 4, tank: 6 }, bosses: { 10: ['boss'] }, bossHp: () => 1, picks: 1, firstPicks: 1, biome: 'forest', pace: 1,
  },
  endless: {
    name: () => L('Sonsuz', 'Endless'), tag: () => '',
    desc: () => L('Dalgalar bitmez. Her 5 dalgada bir boss, araya giren mutasyonlar.', 'The waves never stop. A boss every 5 waves, with mutations in between.'),
    total: Infinity, count: n => Math.min(20 + 6 * n, 230), unlock: UNLOCK_FAST, mutate: true, picks: 1, firstPicks: 1,
    bossesFor: n => (n % 5 ? [] : [['butcher'], ['plague'], ['ember', 'frost'], ['subject'], ['boss'], ['king']][(n / 5 - 1) % 6]),
    bossHp: (n, t) => (t === 'king' ? 0.7 : 1) * (1 + 0.05 * Math.max(0, n - 5)),
  },
  bossrush: {
    name: () => L('Boss Avı', 'Boss Rush'), tag: () => L('6 dövüş, art arda.', '6 fights, back to back.'),
    desc: () => L('Kalabalık yok, sadece boss\'lar. Dövüşler arasında ikişer özellik seçersin.', 'No crowds, only bosses. Pick two upgrades between fights.'),
    total: 6, count: () => 14, unlock: { runner: 1 }, bosses: { 1: ['butcher'], 2: ['plague'], 3: ['ember', 'frost'], 4: ['subject'], 5: ['boss'], 6: ['king'] },
    bossHp: (n, t) => (t === 'king' ? 0.65 : t === 'boss' ? 1.25 : 0.85), bossAt: 0, flat: 0.5, picks: 2, firstPicks: 3, coins: 80,
  },
  nightmare: {
    name: () => L('Kâbus', 'Nightmare'), tag: () => L('12 dalga.', '12 waves.'),
    desc: () => L('Zifiri karanlık. Yalnızca fenerinin gösterdiğini ve gözlerini görürsün.', 'Pitch dark. You see only your flashlight beam, and their eyes.'),
    total: 12, count: n => 14 + 5 * n, unlock: UNLOCK_FAST, mutate: true, bosses: { 6: ['plague'], 12: ['boss'] }, bossHp: (n, t) => (t === 'boss' ? 1.2 : 0.9),
    dark: true, biome: 'swamp', picks: 1, firstPicks: 2,
  },
  blitz: {
    name: () => L('5 Dakika', '5 Minutes'), tag: () => '',
    desc: () => L('Akın hiç durmaz. 5 dakika dayan, olabildiğince çok puan topla.', 'The horde never lets up. Last 5 minutes and score as much as you can.'),
    total: 5, count: () => 400, waveTime: 60, unlock: { runner: 1, bomber: 1, spitter: 2, tank: 2, splitter: 3, shield: 3, screamer: 4, ghost: 4, leaper: 2, toxic: 3, charger: 3, dodger: 4, necro: 5 },
    bosses: { 3: ['butcher'], 5: ['plague'] }, bossHp: () => 0.9, picks: 1, firstPicks: 2, pace: 0.6,
  },
};
// game: o anki oyunun modu ve sayaçları
const game = { mode: 'classic', diff: 'normal', chapter: 0, mutator: null, picksLeft: 0, waveClock: 0, seen: {}, glory: 0, bossHitless: true, rerolls: 0, ending: null };
const PACE = 0.65; // doğma aralığı çarpanı (Klasik özgün hızında kalır)
const waveWait = t => (game.mode === 'classic' ? t : t * 0.55); // dalga başı ve arası beklemeler
const M = () => MODES[game.mode];
const D = () => DIFFS[game.diff];
const totalWaves = () => M().total;

/* ---------- Bölgeler: zemin paleti, ağaç türleri, hava ve renk tonu ---------- */
const BIOMES = {
  forest: { grass: null, dirt: null, tuft: null, trees: null, env: 'env', tint: '#dbe8ea', weather: null },
  swamp: {
    grass: [[0x24, 0x3d, 0x33], [0x2c, 0x4a, 0x38], [0x37, 0x57, 0x3a], [0x46, 0x66, 0x3e]], dirt: [[0x25, 0x33, 0x33], [0x2e, 0x40, 0x3c], [0x3a, 0x4e, 0x42]],
    tuft: [[0x6f, 0x8f, 0x4a], [0x1c, 0x30, 0x28]], trees: ['deadTree', 'deadTree', 'pineB', 'deadTree', 'pineA'], env: 'envSwamp', tint: '#c9e0cf', weather: 'rain',
  },
  frost: {
    grass: [[0x8f, 0xa3, 0xb5], [0xa6, 0xb8, 0xc7], [0xbd, 0xcc, 0xd8], [0xd2, 0xde, 0xe6]], dirt: [[0x4a, 0x42, 0x44], [0x5a, 0x50, 0x50], [0x6b, 0x60, 0x5e]],
    tuft: [[0xe8, 0xf0, 0xf5], [0x7d, 0x92, 0xa5]], trees: ['pineBig', 'pineA', 'pineB', 'deadTree'], env: 'envFrost', tint: '#d6e2f2', weather: 'snow',
  },
  station: {
    grass: [[0x33, 0x38, 0x41], [0x3b, 0x41, 0x4b], [0x44, 0x4b, 0x56], [0x4e, 0x56, 0x62]], dirt: [[0x2a, 0x2c, 0x38], [0x34, 0x36, 0x46], [0x41, 0x42, 0x56]],
    tuft: [[0x62, 0x6d, 0x7c], [0x23, 0x27, 0x2f]], trees: ['deadTree', 'deadTree', 'pineB'], env: 'envStation', tint: '#d5daf0', weather: 'ash',
  },
  gate: {
    grass: [[0x33, 0x1b, 0x1f], [0x40, 0x20, 0x23], [0x4d, 0x27, 0x26], [0x5c, 0x30, 0x2a]], dirt: [[0x6e, 0x2a, 0x1c], [0x8a, 0x38, 0x1e], [0xa8, 0x4c, 0x22]],
    tuft: [[0x86, 0x3c, 0x30], [0x22, 0x10, 0x14]], trees: ['deadTree'], env: 'envGate', tint: '#f2d6cf', weather: 'ember',
  },
};
const DEFAULT_GROUND = { grass: GRASS, dirt: DIRT, tuft: [[0x6d, 0xa5, 0x52], [0x2e, 0x52, 0x29]], trees: TREE_KINDS };
const LIGHT_DAY = { darkness: C.light.darkness, eyeGlow: C.light.eyeGlow, fogAlpha: C.light.fogAlpha };
let biome = 'forest';
function setBiome(id) {
  biome = id;
  const b = BIOMES[id];
  GRASS = b.grass || DEFAULT_GROUND.grass; DIRT = b.dirt || DEFAULT_GROUND.dirt; TUFTS = b.tuft || DEFAULT_GROUND.tuft; TREE_KINDS = b.trees || DEFAULT_GROUND.trees;
  C.light.tint = b.tint;
}
function applyLight() { // Kâbus modu ve "Zifiri" mutasyonu oyunun eski gece ışığını kullanır
  const dark = M().dark || game.mutator === 'dark';
  C.light.darkness = dark ? 0.9 : LIGHT_DAY.darkness; C.light.eyeGlow = dark ? 0.9 : LIGHT_DAY.eyeGlow;
  C.light.fogAlpha = dark ? 0.12 : biome === 'swamp' ? 0.16 : LIGHT_DAY.fogAlpha;
}
// Hava durumu: konumlar zamandan hesaplanır, ayrıca durum tutulmaz
function drawWeather() {
  const w = BIOMES[biome].weather;
  if (!w || !player) return;
  const t = performance.now() / 1000, n = Math.min(110, Math.round(W * H / 9000));
  const P = { rain: [-120, 900, '#9fc3d8', 0.35], snow: [-30, 70, '#ffffff', 0.8], ash: [22, 34, '#9aa0ad', 0.5], ember: [30, -60, '#ff8a3c', 0.8] }[w];
  ctx.save(); ctx.globalAlpha = P[3]; ctx.fillStyle = P[2]; ctx.strokeStyle = P[2]; ctx.lineWidth = 1.5;
  if (w === 'rain') ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const h = i * 0.6180339 % 1, h2 = i * 0.7548776 % 1, k = 0.6 + h * 0.8;
    const x = (((h2 * W * 3 + t * P[0] * k - camX * viewScale) % W) + W) % W, y = (((h * H * 3 + t * P[1] * k - camY * viewScale) % H) + H) % H;
    if (w === 'rain') { ctx.moveTo(x, y); ctx.lineTo(x - 2.5, y + 16); }
    else { const s = w === 'snow' ? 2 + h * 2 : 2 + h; ctx.fillRect(x + Math.sin(t * 1.4 + i) * 8, y, s, s); }
  }
  if (w === 'rain') ctx.stroke();
  ctx.restore();
}

/* ---------- Mutasyonlar (Sonsuz ve Kâbus) ---------- */
const MUTATORS = {
  swift:  { name: () => L('HIZLI SÜRÜ', 'SWIFT HORDE'), sub: () => L('Zombiler %25 daha hızlı', 'Zombies move 25% faster') },
  blood:  { name: () => L('KANLI AY', 'BLOOD MOON'), sub: () => L('%40 daha fazla zombi, iki kat altın', '40% more zombies, double coins'), count: 1.4 },
  dark:   { name: () => L('ZİFİRİ', 'BLACKOUT'), sub: () => L('Işıklar söndü. Fenerini kullan', 'Lights out. Use your flashlight') },
  bombs:  { name: () => L('BARUT FIÇISI', 'POWDER KEG'), sub: () => L('Patlayan zombiler her yerde', 'Exploding zombies everywhere') },
  giants: { name: () => L('DEVLER', 'GIANTS'), sub: () => L('Daha az ama daha büyük zombiler', 'Fewer but bigger zombies'), count: 0.6 },
  elite:  { name: () => L('SEÇKİNLER', 'ELITES'), sub: () => L('Altın zombiler sık çıkar', 'Golden zombies are common') },
};
function rollMutator(n) {
  if (!M().mutate || n < 3 || bossTypesFor(n).length || Math.random() > 0.45) return null;
  return pick(Object.keys(MUTATORS).filter(k => k !== game.mutator && !(k === 'dark' && M().dark)));
}

/* ---------- Dalga planı ---------- */
const TYPE_WEIGHT = { runner: 0.28, spitter: 0.1, bomber: 0.09, tank: 0.1, shield: 0.09, splitter: 0.08, screamer: 0.035, ghost: 0.1, leaper: 0.09, toxic: 0.08, charger: 0.07, dodger: 0.07, necro: 0.03 };
const SPECIAL_MAX = 0.85; // özel türlerin toplam payı: sıradan zombiler hep kalır, listenin sonundaki türler de çıkabilir
const TYPE_HINT = {
  runner:   () => L('Koşucular geliyor: hızlı ama kırılgan', 'Runners incoming: fast but fragile'),
  tank:     () => L('Tanklar geliyor: yavaş ve çok dayanıklı', 'Tanks incoming: slow and very tough'),
  spitter:  () => L('Tükürenler geliyor: asitten kaç', 'Spitters incoming: dodge the acid'),
  bomber:   () => L('Patlayanlar geliyor: uzaktan vur', 'Bombers incoming: shoot them from afar'),
  shield:   () => L('Kalkanlılar geliyor: arkadan ya da ağır silahla vur', 'Shield bearers incoming: flank them or use heavy guns'),
  splitter: () => L('Bölünenler geliyor: ölünce üçe ayrılırlar', 'Splitters incoming: they burst into three'),
  screamer: () => L('Çığırtkanlar geliyor: önce onları öldür', 'Screamers incoming: kill them first'),
  ghost:    () => L('Hayaletler geliyor: engeller onları durdurmaz', 'Ghosts incoming: obstacles will not stop them'),
  leaper:   () => L('Sıçrayanlar geliyor: işaretli yerden çekil', 'Leapers incoming: get off the marked spot'),
  toxic:    () => L('Zehirliler geliyor: öldükleri yer asit olur', 'Toxic zombies incoming: they leave acid where they die'),
  charger:  () => L('Boğalar geliyor: kırmızı hattan çık', 'Chargers incoming: leave the red lane'),
  dodger:   () => L('Sinsiler geliyor: nişan alınca kaçarlar', 'Dodgers incoming: they sidestep your aim'),
  necro:    () => L('Ölü Çağıranlar geliyor: önce onları öldür', 'Necromancers incoming: kill them first'),
};
function bossTypesFor(n) { const m = M(); return m.bossesFor ? m.bossesFor(n) : (m.bosses && m.bosses[n]) || []; }
function buildQueue(n) {
  const m = M(), bosses = bossTypesFor(n), mut = MUTATORS[game.mutator];
  let count = m.count(n) * D().count * (mut && mut.count || 1);
  if (bosses.length && game.mode !== 'classic' && game.mode !== 'bossrush' && !m.waveTime) count *= 0.7;
  count = Math.max(4, Math.round(count));
  const weights = Object.entries(m.unlock).filter(([, from]) => n >= from).map(([t]) => {
    let w = TYPE_WEIGHT[t];
    if (game.mutator === 'bombs' && t === 'bomber') w = 0.4;
    if (game.mutator === 'giants' && t === 'tank') w = 0.5;
    if (n === m.unlock[t]) w *= 1.6; // yeni tanıtılan tür o dalgada daha sık
    return [t, w];
  });
  const sum = weights.reduce((a, b) => a + b[1], 0);
  if (sum > SPECIAL_MAX) for (const e of weights) e[1] *= SPECIAL_MAX / sum;
  const q = [];
  for (let i = 0; i < count; i++) {
    let r = Math.random(), type = 'normal';
    for (const [t, w] of weights) { r -= w; if (r <= 0) { type = t; break; } }
    q.push(type);
  }
  if (bosses.length) q.splice(Math.floor(q.length * (m.bossAt ?? C.waves.bossSpawnAt)), 0, ...bosses);
  return q;
}
function startWave(n) {
  game.mutator = null; game.mutator = rollMutator(n); applyLight();
  wave.num = n; wave.queue = buildQueue(n); wave.active = true; wave.cleared = false;
  wave.startDelay = waveWait(C.waves.startDelay); wave.resumeHp = null; wave.spawnTimer = 0; wave.bosses = wave.bosses.filter(b => !b.dead);
  game.waveClock = M().waveTime || 0; game.bossHitless = true;
  if (world.barrels.length < C.barrels.count) spawnBarrels(Math.min(6, C.barrels.count - world.barrels.length)); // patlayan variller yenilenir
  deployTurrets();
  const bosses = bossTypesFor(n), fresh = Object.keys(M().unlock).filter(t => M().unlock[t] === n && n > 1).slice(0, 2);
  let title = L('DALGA ', 'WAVE ') + n, sub = '', col = '#ffffff';
  if (bosses.length) { sub = bosses.map(bossName).join(L(' ve ', ' and ')) + L(' yaklaşıyor!', bosses.length > 1 ? ' are coming!' : ' is coming!'); col = '#ff6b6b'; }
  else if (game.mutator) { const mu = MUTATORS[game.mutator]; title += ' · ' + mu.name(); sub = mu.sub(); col = '#e599f7'; }
  else if (fresh.length) sub = fresh.map(t => TYPE_HINT[t]()).join(' · ');
  else if (n === 1) sub = L('Hayatta kal!', 'Survive!');
  showBanner(title, sub, 2.6, col);
  Sound.play('wave');
  storyRadio('wave', n);
  saveRun();
}
// Zombi gücü: uzun modlarda hız sınırsız artmasın
function waveLevel(n) { const m = M(); return m.flat ? m.flat * (n - 1) : m.waveTime ? 1.6 * (n - 1) : n - 1; } // kısa modlarda dalga daha çok sayılır
function waveHpMul(n) { return (1 + (RULES.modern ? RULES.hpGrowth : C.waves.hpGrowth) * waveLevel(n)) * D().hp * (n > 20 ? 1 + 0.06 * (n - 20) : 1); }
function waveSpeedMul(n) { return Math.min(1.45, 1 + C.waves.speedGrowth * (n - 1)) * (game.mutator === 'swift' ? 1.25 : 1); }
function spawnProgress(n) { const t = totalWaves(); return clamp((n - 1) / Math.max(1, Math.min(t, game.mode === 'classic' ? t : 12) - 1), 0, 1); }

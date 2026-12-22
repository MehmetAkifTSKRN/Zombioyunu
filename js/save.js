'use strict';
/* =====================================================================
   Otomatik kayıt: oyun sürerken birkaç saniyede bir, dalga başında, kart
   ekranında, duraklatınca ve sayfa kapanırken o anki oyun saklanır.
   Açılışta yarım kalan oyun varsa "Devam Et" / "Sıfırla" sorulur.
   Harita rastgele olduğu için konumlar saklanmaz: oyuncu yeni bir haritanın
   ortasında başlar, kalan zombiler ekran dışından yeniden gelir.
   ===================================================================== */
const RUN_VERSION = 1, RUN_EVERY = 2; // saniye
const RUN_PLAYER = ['hp', 'maxHp', 'stats', 'levels', 'order', 'mag', 'ammo', 'owned', 'coins', 'grenades', 'rage', 'turretStock', 'weapon', 'shieldHp'];
let runTimer = 0;

function packPlayer() {
  const keep = {};
  for (const k of RUN_PLAYER) keep[k] = player[k];
  return JSON.parse(JSON.stringify(keep));
}
function unpackPlayer(d) { // Infinity JSON'da null olur: tabancanın yedeği geri konur
  const { stats, ammo, mag } = player, data = JSON.parse(JSON.stringify(d));
  Object.assign(player, data);
  player.stats = { ...stats, ...data.stats }; player.ammo = { ...ammo, ...data.ammo, pistol: Infinity }; player.mag = { ...mag, ...data.mag };
  if (!C.weapons[player.weapon] || !player.owned[player.weapon]) player.weapon = 'pistol';
  if (!(player.hp > 0)) player.hp = 1;
}

/* ---------- Kaydet ---------- */
function runPhase() {
  if (state === 'upgrade') return 'cards';
  if (state === 'story' && scene.kind !== 'king') return scene.kind === 'chapter' ? 'chapter' : 'after';
  return wave.active ? 'wave' : wave.cleared ? 'after' : null;
}
function saveRun() {
  if (!player || !['playing', 'paused', 'upgrade', 'story'].includes(state)) return;
  runTimer = RUN_EVERY;
  if (!player.alive) { clearRun(); return; }
  const phase = runPhase(); if (!phase) return;
  const r = {
    v: RUN_VERSION, phase, mode: game.mode, diff: game.diff, biome, chapter: game.chapter, num: wave.num, mutator: game.mutator,
    picks: game.picksLeft, rerolls: game.rerolls, kingSeen: !!game.kingSeen, hitless: game.bossHitless, glory: game.glory,
    score, kills, playTime, comboBest: combo.best, player: packPlayer(),
  };
  if (phase === 'cards') r.cards = currentCards.map(u => u.id);
  if (phase === 'wave') {
    const alive = zombies.filter(z => !z.dead), bosses = alive.filter(z => z.boss);
    r.clock = game.waveClock;
    r.bossHp = Object.fromEntries(bosses.map(z => [z.type, +(z.hp / z.maxHp).toFixed(3)]));
    r.queue = [...bosses, ...alive.filter(z => !z.boss)].map(z => z.type).concat(wave.queue);
    r.player.turretStock += turrets.length; // kurulu taretler devam edince yeniden kurulur
  }
  SAVE.run = r; saveData();
}
function clearRun() { if (SAVE.run) { SAVE.run = null; saveData(); } }

/* ---------- Devam et ---------- */
function continueRun() {
  const r = SAVE.run;
  try {
    if (!r || r.v !== RUN_VERSION || !(r.mode in MODES) || !(r.diff in DIFFS) || !(r.biome in BIOMES) || !r.player) throw new Error('kayıt okunamadı');
    SAVE.mode = r.mode; SAVE.diff = r.diff;
    resetRun(r.mode, r.diff, r.biome);
    unpackPlayer(r.player);
    Object.assign(game, { chapter: clamp(r.chapter | 0, 0, CHAPTERS.length - 1), picksLeft: r.picks | 0, rerolls: r.rerolls | 0, kingSeen: !!r.kingSeen, glory: r.glory | 0 });
    score = r.score || 0; kills = r.kills || 0; playTime = r.playTime || 0; combo.best = r.comboBest || 0; wave.num = r.num | 0;
    if (r.phase === 'chapter') chapterScene(game.chapter, wave.num === 0);
    else if (r.phase === 'cards') openUpgrade(wave.num === 0, r.cards);
    else if (r.phase === 'after') afterWave();
    else {
      game.mutator = r.mutator in MUTATORS ? r.mutator : null; game.waveClock = r.clock || 0; game.bossHitless = !!r.hitless; applyLight();
      Object.assign(wave, { queue: (r.queue || []).filter(t => C.zombies[t]), active: true, cleared: false, startDelay: 0.9, spawnTimer: 0, resumeHp: { ...r.bossHp } });
      deployTurrets(); player.invuln = 2.5;
      setState('playing', null); lastTime = performance.now();
      showBanner(L('KALDIĞIN YERDEN', 'WELCOME BACK'), L('Dalga ', 'Wave ') + wave.num + (totalWaves() === Infinity ? '' : ' / ' + totalWaves()), 1.8, '#8fe35f');
      saveRun();
    }
  } catch (e) { // bozuk kayıt oyunu kilitlemesin
    console.warn('Kayıt atlandı:', e); player = null; clearRun(); toMenu();
  }
}

/* ---------- "Devam Et" / "Sıfırla" ekranı ---------- */
// Yarım kalan oyun yoksa ama hikâyede kayıtlı bölüm varsa oradan devam edilir
const unfinished = () => SAVE.run || (SAVE.mode === 'story' && SAVE.checkpoint) || null;
function askResume() {
  const r = SAVE.run, c = SAVE.checkpoint, d = r || c, mode = MODES[r ? r.mode : 'story'];
  if (!mode || !d || !d.player) { SAVE.run = SAVE.checkpoint = null; saveData(); return false; }
  const row = (k, v) => { const p = document.createElement('div'), b = document.createElement('b'); b.textContent = v; p.append(k + ': ', b); return p; };
  const n = r ? Math.max(1, r.num + (r.phase === 'cards' || r.phase === 'chapter' ? 1 : 0)) : c.chapter * 4 + 1, ch = r ? r.chapter : c.chapter;
  $('resumeInfo').replaceChildren(
    row(L('Mod', 'Mode'), mode.name() + ' · ' + (DIFFS[d.diff] || DIFFS.normal).name()),
    ...(mode === MODES.story && CHAPTERS[ch] ? [row(L('Bölüm', 'Chapter'), `${ch + 1} · ${L(CHAPTERS[ch].tr, CHAPTERS[ch].en)}`)] : []),
    row(L('Dalga', 'Wave'), n + (mode.total === Infinity ? '' : ' / ' + mode.total)),
    row(L('Skor', 'Score'), NUM(d.score || 0)));
  showOverlay('resume'); return true;
}
function resumeContinue() { if (SAVE.run) continueRun(); else continueStory(); }
function resumeReset() { // rekorlar ve başarımlar kalır, yarım kalan oyun silinir
  SAVE.run = null; if (SAVE.mode === 'story') SAVE.checkpoint = null; saveData(); newGame();
}
function startPressed() { if (!unfinished() || !askResume()) newGame(); }

$('btnResumeRun').addEventListener('click', resumeContinue);
$('btnResetRun').addEventListener('click', resumeReset);
for (const ev of ['pagehide', 'beforeunload']) window.addEventListener(ev, saveRun);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveRun(); });

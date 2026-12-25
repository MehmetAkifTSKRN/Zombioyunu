'use strict';
/* =====================================================================
   Denge: silah değerleri, nişan dağılması, silah kartları, özellik sınırı
   ve dalgayla güçlenen zombiler. Klasik mod özgün değerleriyle oynanır:
   RULES.modern yalnızca diğer modlarda açıktır (resetRun -> applyRules).
   ===================================================================== */
const RULES = {
  modern: false,
  slots: 8,                                      // bir oyunda en fazla kaç farklı özellik alınabilir
  extraPistolDamage: 0.5,                        // kartlarla gelen ek tabanca mermilerinin hasar çarpanı
  hpGrowth: 0.10,                                // her dalgada zombi canı (Klasik: C.waves.hpGrowth)
  damageGrowth: 0.03, damageMax: 1.6,            // her dalgada zombi hasarı ve üst sınırı
  cooldownGrowth: 0.025, cooldownMin: 0.65,      // her dalgada saldırı beklemesi ve alt sınırı
  mutFrom: 4, mutPerWave: 0.04, mutMax: 0.4,     // mutasyonlu zombilerin payı
};

/* ---------- Silah değerleri: özgün değerin üstüne yazılır ---------- */
const GUN_RULES = {
  pistol: { spread: 0.012 }, shotgun: { closeMult: 1.6 }, rifle: { damage: 11, spread: 0.02 }, smg: { spread: 0.05 },
  revolver: { damage: 52 }, flame: { damage: 4 }, tesla: { damage: 34, chains: 4, cone: 0.34 },
};
// Nişan (radyan). shot: atış başına açılma, max: basılı tutunca en fazla açılma, move: tam hızda koşarken eklenen
const AIM = {
  recoverDelay: 0.12, recover: 7, touch: 0.6, // touch: dokunmatikte nişan zaten zor, eklenen dağılma azaltılır
  pistol:   { shot: 0.022, max: 0.07, move: 0.04 },
  shotgun:  { shot: 0,     max: 0,    move: 0.09 },
  rocket:   { shot: 0,     max: 0,    move: 0.07 },
  rifle:    { shot: 0.013, max: 0.13, move: 0.07 },
  sniper:   { shot: 0,     max: 0,    move: 0.14 },
  smg:      { shot: 0.007, max: 0.08, move: 0.025 },
  revolver: { shot: 0.09,  max: 0.13, move: 0.09 },
  flame:    { shot: 0,     max: 0,    move: 0.06 },
  tesla:    { shot: 0.03,  max: 0.08, move: 0.1 },
};
/* ---------- Özellik kartlarının yeni en yüksek seviyeleri ---------- */
const PERK_MAX = {
  damage: 5, firerate: 4, speed: 3, maxhp: 5, regen: 4, knockback: 3, velocity: 3, double: 2, spread: 1, pierce: 3, crit: 4, lifesteal: 3,
  blades: 4, explosive: 2, shotgunPellets: 3, rocketRadius: 3, killExplode: 2, comboTime: 3, gloryHeal: 3, revive: 1, armor: 4, greed: 3, luck: 2,
};

/* ---------- Silah kartları: yalnızca o silaha sahipken çıkar ---------- */
UPGRADES.push(
  { id: 'rifleDrum',   gun: 'rifle',    name: 'Tamburlu Şarjör',  rarity: 'rare', max: 3, desc: () => 'AK-47: şarjör +10, seri atışta %20 daha az dağılma', apply: () => {} },
  { id: 'sniperAp',    gun: 'sniper',   name: 'Zırh Delici',      rarity: 'rare', max: 3, desc: () => 'KAR98: +%25 hasar, +1 delme, %10 hızlı şarj',        apply: () => {} },
  { id: 'smgOver',     gun: 'smg',      name: 'Hızlı Mekanizma',  rarity: 'rare', max: 3, desc: () => 'MP5: +%10 atış hızı, şarjör +10',                    apply: () => {} },
  { id: 'revolverEye', gun: 'revolver', name: 'Keskin Göz',       rarity: 'rare', max: 3, desc: () => 'Magnum: +%12 kritik şansı, %15 hızlı şarj',          apply: () => {} },
  { id: 'flameNapalm', gun: 'flame',    name: 'Napalm',           rarity: 'rare', max: 3, desc: () => 'Alev makinesi: +%15 menzil, +%30 yanma hasarı',      apply: () => {} },
  { id: 'teslaCap',    gun: 'tesla',    name: 'Kondansatör',      rarity: 'rare', max: 3, desc: () => 'Tesla: +1 sıçrama, çarptığını 0,5 sn yavaşlatır',    apply: () => {} });
// Boş kalan kart yerlerini dolduran sarf malzemeleri: özellik yeri kaplamaz, tekrar alınabilir
const SUPPLIES = [
  { id: 'supCoins', icon: 'greed',    supply: true, name: 'Altın Kesesi',   rarity: 'common', max: Infinity, desc: () => '+40 altın',               apply: (s, p) => { p.coins += 40; } },
  { id: 'supHeal',  icon: 'regen',    supply: true, name: 'İlk Yardım',     rarity: 'common', max: Infinity, desc: () => '+50 can',                 apply: () => healPlayer(50) },
  { id: 'supAmmo',  icon: 'firerate', supply: true, name: 'Cephane Sandığı', rarity: 'common', max: Infinity, desc: () => 'Bütün silahların dolar', apply: (s, p) => refillAmmo(p) },
];
Object.assign(UPGRADE_BY_ID, Object.fromEntries([...UPGRADES, ...SUPPLIES].map(u => [u.id, u])));
Object.assign(UPGRADE_EN, {
  rifleDrum: ['Drum Magazine', 'AK-47: +10 magazine, 20% less spray spread'], sniperAp: ['Armor Piercer', 'KAR98: +25% damage, +1 pierce, 10% faster reload'],
  smgOver: ['Overclocked', 'MP5: +10% fire rate, +10 magazine'], revolverEye: ['Dead Eye', 'Magnum: +12% critical chance, 15% faster reload'],
  flameNapalm: ['Napalm', 'Flamethrower: +15% range, +30% burn damage'], teslaCap: ['Capacitor', 'Tesla: +1 jump, slows targets for 0.5 s'],
  supCoins: ['Coin Pouch', '+40 coins'], supHeal: ['First Aid', '+50 health'], supAmmo: ['Ammo Crate', 'Refills all your guns'],
});
Object.assign(ICON_GLYPHS, {
  rifleDrum:   ['..kkkkkk..', '.kssssssk.', '.ksSSSSsk.', '..kkkkkk..', '...kooS...', '..kooookS.', '.koyyyyok.', '.koyookok.', '.koyyyyok.', '..kkkkkk..'],
  sniperAp:    ['........kk', '.......kwk', '......kyk.', '.SS..kyk..', '.SSSkyk...', '..SkykS...', '..kokSSS..', '.kok.SSS..', 'kok...SS..', 'kk........'],
  smgOver:     ['......yy..', '.....yy...', '....yy....', 'kkkkyykkkk', 'kssyyyyssk', 'kSSSyySSSk', 'kkkyykkkkk', '.kyyk.....', '.kSSk.....', '.kkkk.....'],
  revolverEye: ['..kkkkkk..', '.kwwwwwwk.', 'kwwrrrrwwk', 'kwrrkkrrwk', 'kwrkkkkrwk', 'kwrkkkkrwk', 'kwrrkkrrwk', 'kwwrrrrwwk', '.kwwwwwwk.', '..kkkkkk..'],
  flameNapalm: ['....r.....', '...rr.....', '..rrorr...', '.rroyorr..', '.royyyor..', '.rrooorr..', '..kkkkk...', '.koooook..', '.kRRRRRk..', '..kkkkk...'],
  teslaCap:    ['.....cc...', '....ccw...', '...ccw....', '..ccwwww..', '...wwwcc..', '....wcc...', '...wcc....', '..wcc.....', '..wc......', '..w.......'],
});
const cardIcon = u => getPixelIcon(u.icon || u.id);
const halfNote = () => (RULES.modern ? L(' (ek mermiler yarı hasar)', ' (extra bullets deal half damage)') : '');
for (const id of ['double', 'spread']) { // ek mermilerin yarım hasar verdiği kartta yazar
  const u = UPGRADE_BY_ID[id], tr = u.desc, en = UPGRADE_EN[id][1];
  u.desc = lv => tr(lv) + halfNote();
  UPGRADE_EN[id][1] = lv => (typeof en === 'function' ? en(lv) : en) + halfNote();
}

/* ---------- Kuralları moda göre uygula ---------- */
const BASE_GUNS = JSON.parse(JSON.stringify(C.weapons)), BASE_MAX = Object.fromEntries(UPGRADES.map(u => [u.id, u.max]));
function applyRules(mode) {
  RULES.modern = mode !== 'classic';
  for (const w of Object.keys(C.weapons)) for (const k of Object.keys(GUN_RULES[w] || {})) C.weapons[w][k] = (RULES.modern ? GUN_RULES : BASE_GUNS)[w][k];
  for (const u of UPGRADES) u.max = (RULES.modern && PERK_MAX[u.id]) || BASE_MAX[u.id];
}

/* ---------- Özellik yerleri ---------- */
const perkCount = () => player.order.length;
const perksFull = () => RULES.modern && perkCount() >= RULES.slots;
function canOffer(u) { // rollUpgrades(): kart şu an çıkabilir mi?
  const lv = player.levels[u.id] || 0;
  if (lv >= u.max) return false;
  if (!RULES.modern) return !u.gun;
  return (!u.gun || player.owned[u.gun]) && (lv > 0 || !perksFull());
}
function fillSupplies(picks) { if (RULES.modern) for (let i = 0; picks.length < 3; i++) picks.push(SUPPLIES[i]); return picks; }
function slotText() {
  if (!RULES.modern) return '';
  return ' · ' + L('Özellik ', 'Perks ') + perkCount() + '/' + RULES.slots + (perksFull() ? L(' (dolu, yalnızca yükseltme)', ' (full, upgrades only)') : '');
}

/* ---------- Silah kartlarının etkileri ---------- */
const cardLv = (p, id) => p.levels[id] || 0;
const magSize = (p, w) => C.weapons[w].mag + (w === 'rifle' ? 10 * cardLv(p, 'rifleDrum') : w === 'smg' ? 10 * cardLv(p, 'smgOver') : 0);
const reloadTime = (p, w) => C.weapons[w].reloadTime * (w === 'sniper' ? 1 - 0.1 * cardLv(p, 'sniperAp') : w === 'revolver' ? 1 - 0.15 * cardLv(p, 'revolverEye') : 1);
const gunRate = (p, w) => (w === 'smg' ? 1 + 0.1 * cardLv(p, 'smgOver') : 1);
const gunDamage = (p, w) => (w === 'sniper' ? 1 + 0.25 * cardLv(p, 'sniperAp') : 1);
const gunPierce = (p, w) => (w === 'sniper' ? cardLv(p, 'sniperAp') : 0);
const gunCrit = (p, w) => p.stats.crit + (w === 'revolver' ? 0.12 * cardLv(p, 'revolverEye') : 0);
const flameRange = p => 1 + 0.15 * cardLv(p, 'flameNapalm');
const flameBurn = p => 1 + 0.3 * cardLv(p, 'flameNapalm');

/* ---------- Nişan: seri atış ve koşma dağılmayı artırır ---------- */
function aimExtra(p, w) { // silahın kendi dağılmasına eklenen açı
  if (!RULES.modern) return 0;
  const run = Math.min(1, Math.hypot(p.vx, p.vy) / C.player.speed);
  return (p.bloom * (w === 'rifle' ? 1 - 0.2 * cardLv(p, 'rifleDrum') : 1) + AIM[w].move * run) * (input.touchMode ? AIM.touch : 1);
}
function aimError(p, w) { return RULES.modern ? rand(-1, 1) * aimExtra(p, w) : 0; } // tek yönlü atışlar: pompalı, roket
const teslaCone = p => Math.max(0.1, C.weapons.tesla.cone - aimExtra(p, 'tesla'));
function addBloom(p, w) { if (RULES.modern) { p.bloom = Math.min(Math.max(p.bloom, AIM[w].max), p.bloom + AIM[w].shot); p.bloomT = AIM.recoverDelay; } }
function updateBloom(p, dt) { if ((p.bloomT -= dt) <= 0) p.bloom *= Math.exp(-AIM.recover * dt); if (p.bloom < 0.0005) p.bloom = 0; }
function aimHalfAngle(p) { // nişangâhın gösterdiği açı
  const w = p.weapon;
  return w === 'tesla' ? teslaCone(p) : (w === 'shotgun' ? C.weapons.shotgun.spread / 2 : C.weapons[w].spread || 0) + aimExtra(p, w);
}
function drawCrosshair() { // imlecin çevresindeki dört çizgi gerçek dağılmayı gösterir
  const p = player;
  if (!RULES.modern || state !== 'playing' || !p.alive) return;
  const c = playerHitbox(p, _hp), sx = (c.x - camX) * viewScale + W / 2, sy = (c.y - camY) * viewScale + H / 2;
  let x = input.mouseX, y = input.mouseY;
  if (input.touchMode) { if (!sticks.aim.active) return; const d = 230 * viewScale; x = sx + Math.cos(p.angle) * d; y = sy + Math.sin(p.angle) * d; }
  const r = clamp(Math.tan(Math.min(1.2, aimHalfAngle(p))) * Math.hypot(x - sx, y - sy), input.touchMode ? 6 : 15, 130);
  for (const [w, col] of [[5, 'rgba(0,0,0,0.6)'], [2.5, p.bloom > AIM[p.weapon].max * 0.7 && AIM[p.weapon].max ? '#ff8787' : '#ffffff']]) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, ca = Math.round(Math.cos(a)), sa = Math.round(Math.sin(a)); ctx.moveTo(x + ca * r, y + sa * r); ctx.lineTo(x + ca * (r + 9), y + sa * (r + 9)); }
    ctx.stroke();
  }
}

/* ---------- Zombiler her dalgada güçlenir ---------- */
function waveDamageMul(n) { return RULES.modern ? Math.min(RULES.damageMax, 1 + RULES.damageGrowth * waveLevel(n)) : 1; }
function waveCooldownMul(n) { return RULES.modern ? Math.max(RULES.cooldownMin, 1 - RULES.cooldownGrowth * waveLevel(n)) : 1; }
const MUTATIONS = {
  armored:  { glow: '120,170,255', apply: z => { z.hp *= 1.6; z.maxHp *= 1.6; z.mass *= 2; } }, // iki kat kütle: yarı geri tepme
  frenzied: { glow: '255,60,50',   apply: () => {} },  // canı yarının altına inince hızlanır
  regen:    { glow: '70,235,120',  apply: () => {} },  // bir süre vurulmazsa iyileşir
};
function mutateZombie(z, n) {
  if (!RULES.modern || z.boss || z.elite || z.type === 'crawler' || z.type === 'minion') return;
  const lvl = waveLevel(n) + 1;
  if (lvl < RULES.mutFrom || Math.random() >= Math.min(RULES.mutMax, RULES.mutPerWave * (lvl - RULES.mutFrom + 1))) return;
  z.mut = pick(Object.keys(MUTATIONS)); MUTATIONS[z.mut].apply(z);
}
const FRENZY_SPEED = 1.45;
function mutationTick(z, dt) {
  if (z.mut !== 'regen') return;
  z.sinceHit = (z.sinceHit || 0) + dt;
  if (z.sinceHit > 1.5 && z.hp < z.maxHp) z.hp = Math.min(z.maxHp, z.hp + z.maxHp * 0.06 * dt);
}

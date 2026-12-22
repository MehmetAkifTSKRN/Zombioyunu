'use strict';
/* =====================================================================
   Yeni silahlar, el bombası, öfke, güçlendiriciler, altın, pazar, taret
   ===================================================================== */
Object.assign(C.weapons, {
  smg:      { name: 'MP5', damage: 6.5, fireRate: 16, mag: 40, reloadTime: 1.3, bulletSpeed: 1050, range: 620, spread: 0.11, knockback: 0.6, shake: 2, kick: 3,
              reserveStart: 120, reserveMax: 360, pickup: 50, scale: 0.95, price: 90 },
  revolver: { name: 'Magnum .45', damage: 58, fireRate: 2.2, mag: 6, reloadTime: 1.7, bulletSpeed: 1500, range: 900, spread: 0.01, pierce: 2, knockback: 3.2, recoil: 90, shake: 7, kick: 11, hitstop: 0.03,
              reserveStart: 30, reserveMax: 90, pickup: 12, scale: 1.0, price: 130 },
  flame:    { name: 'Alev Makinesi', damage: 5, fireRate: 20, mag: 90, reloadTime: 2.1, bulletSpeed: 470, range: 255, spread: 0.2, knockback: 0.12, shake: 1.5, kick: 1, burn: 12, burnTime: 2.6,
              reserveStart: 180, reserveMax: 450, pickup: 70, scale: 1.15, price: 220 },
  tesla:    { name: 'Tesla Tüfeği', damage: 42, fireRate: 2.6, mag: 14, reloadTime: 1.8, bulletSpeed: 1, range: 480, cone: 0.5, chains: 5, chainRange: 190, falloff: 0.85, knockback: 0.8, shake: 4, kick: 5,
              reserveStart: 42, reserveMax: 126, pickup: 14, scale: 1.15, price: 300 },
});
WEAPON_ORDER.push('smg', 'revolver', 'flame', 'tesla');
const START_WEAPONS = ['pistol', 'shotgun', 'rocket', 'rifle', 'sniper'];
const WEAPON_EN = { pistol: 'Pistol', shotgun: 'Shotgun', rocket: 'Rocket Launcher', rifle: 'Assault Rifle (AK-47)', sniper: 'Sniper (KAR98)', flame: 'Flamethrower', tesla: 'Tesla Gun' };
const weaponName = w => (LANG === 'en' && WEAPON_EN[w]) || C.weapons[w].name;
Object.assign(ASSET_FILES, {
  wSmgShoot: 'assets/weapons/smg/shoot.png', wSmgReload: 'assets/weapons/smg/reload.png',
  wRevolverShoot: 'assets/weapons/revolver/shoot.png', wRevolverReload: 'assets/weapons/revolver/reload.png',
});
Object.assign(WSPR, {
  smg:      { shoot: ['wSmgShoot', 80, 48, 12], reload: ['wSmgReload', 80, 48, 16], hand: [18, 19], muzzle: [59, 7.5], eject: [31, 7], casing: 'brass', icon: [3, 3, 57, 27] },
  revolver: { shoot: ['wRevolverShoot', 64, 32, 10], reload: ['wRevolverReload', 64, 32, 29], hand: [8, 22], muzzle: [47, 13], icon: [2, 11, 45, 18] },
  flame:    { shoot: ['wFlame', 64, 28, 1], reload: ['wFlame', 64, 28, 1], hand: [20, 18], muzzle: [61, 10], icon: [1, 3, 61, 23] },
  tesla:    { shoot: ['wTesla', 64, 28, 1], reload: ['wTesla', 64, 28, 1], hand: [18, 18], muzzle: [61, 11], icon: [1, 3, 61, 23] },
});
Object.assign(PICKUP_LOOK, {
  smg:      { glow: '210,210,210', box: '#3b3f46', top: '#6b7078', label: 'MP5' },
  revolver: { glow: '255,170,110', box: '#5b3222', top: '#8a4a33', label: 'MAGNUM' },
  flame:    { glow: '255,130,50',  box: '#7a2a12', top: '#c2491d', label: 'YAKIT' },
  tesla:    { glow: '190,130,255', box: '#3a2a5e', top: '#6a4fa8', label: 'PİL' },
});
const PICKUP_EN = { shotgun: 'SHELLS', rocket: 'ROCKETS', rifle: 'RIFLE', sniper: 'SNIPER', flame: 'FUEL', tesla: 'CELLS' };
const pickupLabel = t => (LANG === 'en' && PICKUP_EN[t]) || PICKUP_LOOK[t].label;
Object.assign(C.ammo.shares, { smg: 0.25, revolver: 0.2, flame: 0.18, tesla: 0.18 }); // yalnızca sahip olunan silahlara düşer

function buildWeaponSprites() { // pakette olmayan iki silah kodla çizilir
  const mk = (key, fn) => { const c = newCanvas(64, 28), g = c.getContext('2d'); fn((col, ...rs) => { g.fillStyle = col; for (const [x, y, w = 1, h = 1] of rs) g.fillRect(x, y, w, h); }); IMG[key] = asImage(c); };
  const K = '#15121a';
  mk('wFlame', px => {
    px(K, [1, 6, 16, 11], [15, 7, 34, 8], [48, 8, 13, 5], [16, 13, 8, 11], [26, 14, 18, 12]); px('#6b4a2f', [2, 8, 13, 7]); px('#8f653f', [2, 8, 13, 2]);
    px('#5a6070', [16, 8, 32, 6]); px('#8b919c', [16, 8, 32, 2]); px('#3a3f4b', [18, 14, 5, 9]); px('#c2491d', [27, 15, 16, 10]); px('#f0803c', [27, 15, 16, 3]); px('#7a2a12', [27, 22, 16, 3], [34, 15, 1, 10]);
    px('#9aa0a8', [49, 9, 11, 3]); px('#ffd43b', [59, 6, 2, 3]); px('#ff7a1a', [57, 5, 2, 3]);
  });
  mk('wTesla', px => {
    px(K, [1, 8, 15, 9], [14, 6, 32, 12], [45, 8, 16, 7], [15, 16, 7, 10], [30, 17, 9, 8]); px('#3a2a5e', [2, 9, 13, 7]); px('#6a4fa8', [2, 9, 13, 2]);
    px('#4a5162', [15, 7, 30, 10]); px('#7f8aa3', [15, 7, 30, 2]); px('#2a2e3a', [16, 17, 5, 8], [31, 18, 7, 6]);
    for (const x of [20, 26, 32, 38]) { px('#6fe3ff', [x, 9, 3, 6]); px('#ffffff', [x, 9, 1, 3]); }
    for (const x of [47, 51, 55]) px('#c98a3c', [x, 6, 2, 11]); px('#8b919c', [46, 10, 13, 3]); px('#b9f3ff', [58, 8, 3, 7]);
  });
}
const EXTRA_SYNTH = { // Sound.synth() bilmediği sesleri burada arar
  smg(t) { this.noise(t, 0.1, 'lowpass', 5000, 900, 0.42); this.tone(t, 0.05, 'square', 320, 130, 0.13); },
  revolver(t) { this.noise(t, 0.4, 'lowpass', 4600, 200, 0.95); this.tone(t, 0.25, 'sine', 190, 42, 0.85); },
  flame(t) { this.noise(t, 0.16, 'bandpass', 700, 380, 0.3, 0.7); },
  zap(t) { this.tone(t, 0.16, 'sawtooth', 1500, 120, 0.2); this.noise(t, 0.14, 'highpass', 3500, 1500, 0.35); },
  tesla(t) { this.tone(t, 0.2, 'sawtooth', 1900, 90, 0.24); this.noise(t, 0.2, 'highpass', 4200, 1200, 0.4); },
  spit(t) { this.noise(t, 0.16, 'bandpass', 900, 300, 0.4, 3); },
  scream(t) { this.tone(t, 0.6, 'sawtooth', 900, 420, 0.16); this.tone(t, 0.6, 'square', 1240, 600, 0.07); },
  fuse(t) { for (let i = 0; i < 4; i++) this.tone(t + i * 0.13, 0.05, 'square', 900 + i * 180, 900 + i * 180, 0.13); },
  ice(t) { this.tone(t, 0.3, 'triangle', 2400, 900, 0.25); this.noise(t, 0.2, 'highpass', 5200, 3000, 0.2); },
  beam(t) { this.tone(t, 1.4, 'sawtooth', 110, 90, 0.25); this.noise(t, 1.2, 'bandpass', 1800, 900, 0.25, 4); },
  coin(t) { this.tone(t, 0.05, 'square', 1100, 1100, 0.07); this.tone(t + 0.05, 0.09, 'square', 1650, 1650, 0.07); },
  rage(t) { this.tone(t, 0.9, 'sawtooth', 70, 230, 0.4); this.noise(t, 0.7, 'lowpass', 1400, 200, 0.6); },
  block(t) { this.tone(t, 0.08, 'square', 1500, 900, 0.09); this.noise(t, 0.05, 'bandpass', 3800, 2600, 0.25, 4); },
  power(t) { [523, 659, 784, 1047].forEach((f, i) => this.tone(t + i * 0.06, 0.12, 'square', f, f, 0.11)); },
  blip(t) { this.tone(t, 0.03, 'square', 520, 480, 0.035); },
  trophy(t) { [659, 784, 988, 1319].forEach((f, i) => this.tone(t + i * 0.1, 0.22, 'triangle', f, f, 0.25)); },
};

/* ---------- Yeni özellik kartları ---------- */
UPGRADES.push(
  { id: 'armor',     name: 'Zırh Yeleği',     rarity: 'common',    max: 5, desc: () => 'Alınan hasar %10 azalır',                     apply: s => { s.armor += 1; } },
  { id: 'dashCd',    name: 'Çevik Refleks',   rarity: 'common',    max: 3, desc: () => 'Dash %20 daha hızlı dolar',                   apply: s => { s.dashCd += 1; } },
  { id: 'burn',      name: 'Yakıcı Mermi',    rarity: 'rare',      max: 4, desc: () => 'Vurduğun zombiler yanar: 3 sn boyunca saniyede +6 hasar', apply: s => { s.burn += 1; } },
  { id: 'frostShot', name: 'Dondurucu Mermi', rarity: 'rare',      max: 3, desc: () => 'Mermiler zombileri +0,8 sn yavaşlatır',        apply: s => { s.frostShot += 1; } },
  { id: 'grenadier', name: 'Bombacı',         rarity: 'rare',      max: 3, desc: () => 'Her dalga +1 bomba, bomba alanı %20 büyür',   apply: (s, p) => { s.grenadier += 1; p.grenades = Math.min(C.grenade.max, p.grenades + 2); } },
  { id: 'rageGain',  name: 'Kana Susamış',    rarity: 'rare',      max: 3, desc: () => 'Öfke %40 daha hızlı dolar',                   apply: s => { s.rageGain += 1; } },
  { id: 'greed',     name: 'Açgözlü',         rarity: 'common',    max: 4, desc: () => '+%30 altın',                                  apply: s => { s.greed += 1; } },
  { id: 'luck',      name: 'Şanslı',          rarity: 'legendary', max: 3, desc: () => 'Güçlendiriciler iki kat sık düşer',           apply: s => { s.luck += 1; } });
Object.assign(UPGRADE_BY_ID, Object.fromEntries(UPGRADES.map(u => [u.id, u])));
const UPGRADE_EN = {
  damage: ['Heavy Rounds', '+25% bullet damage'], speed: ['Light Feet', '+15% movement speed'], firerate: ['Rapid Fire', '+20% fire rate'], maxhp: ['Tough Body', '+30 max health and heal 30'],
  regen: ['Regeneration', 'Restore +1 health per second'], knockback: ['Concussive Rounds', 'Bullets push zombies back much harder'], velocity: ['Fast Rounds', '+20% bullet speed and range'],
  double: ['Double Shot', 'Pistol: +1 parallel bullet per shot'], spread: ['Spread Shot', lv => (lv ? 'Pistol: +2 more bullets in the spread' : 'Pistol: bullets spread 3 ways')], pierce: ['Piercing Rounds', 'Bullets pass through +1 zombie'],
  crit: ['Critical Hit', '+10% critical chance (2x damage)'], lifesteal: ['Vampire', 'Every kill restores +2 health'], blades: ['Guardian Blades', '+1 sharp blade orbiting you'], explosive: ['Explosive Rounds', 'Bullets explode on impact and hurt nearby zombies'],
  shotgunPellets: ['Packed Shells', 'Shotgun fires +2 pellets'], rocketRadius: ['Big Boom', 'Rocket blast radius grows 30%'], dashDamage: ['Battering Ram', 'Dashing into zombies hurts them'], killExplode: ['Chain Reaction', 'Killed zombies explode'],
  comboTime: ['Cold Blooded', 'Combos last +1 second'], gloryHeal: ['Blood Price', () => 'Executions restore +' + C.glory.healPerLevel + ' more health'], revive: ['Second Chance', 'Revive once with 50% health'],
  armor: ['Body Armor', 'Take 10% less damage'], dashCd: ['Quick Reflexes', 'Dash recharges 20% faster'], burn: ['Incendiary Rounds', 'Zombies you hit burn: +6 damage per second for 3 s'], frostShot: ['Cryo Rounds', 'Bullets slow zombies for +0.8 s'],
  grenadier: ['Grenadier', '+1 grenade per wave, blast radius grows 20%'], rageGain: ['Bloodthirst', 'Rage fills 40% faster'], greed: ['Greedy', '+30% coins'], luck: ['Lucky', 'Power-ups drop twice as often'],
};
const upgradeName = u => (LANG === 'en' && UPGRADE_EN[u.id] ? UPGRADE_EN[u.id][0] : u.name);
const upgradeDesc = (u, lv) => { const e = LANG === 'en' && UPGRADE_EN[u.id]; return e ? (typeof e[1] === 'function' ? e[1](lv) : e[1]) : u.desc(lv); };
Object.assign(ICON_GLYPHS, {
  armor:     ['.ss....ss.', 'sSSs..sSSs', 'sSSSssSSSs', 'sSSSSSSSSs', '.sSbbbbSs.', '.sSbbbbSs.', '.sSbbbbSs.', '.sSSSSSSs.', '.sSSSSSSs.', '..ssssss..'],
  dashCd:    ['..cccccc..', '.c..ww..c.', 'c...ww...c', 'c...ww...c', 'c...wwww.c', 'c...wwww.c', 'c........c', '.c......c.', '..cccccc..', '..........'],
  burn:      ['....r.....', '...rr..r..', '..rrr.rr..', '..roorrr..', '.rrooorrr.', '.rooyoorr.', '.royyyoor.', '.royyyyor.', '..ryyyor..', '...rrrr...'],
  frostShot: ['....cc....', '.c..cc..c.', '..c.cc.c..', '...cwwc...', 'cccwwwwccc', 'cccwwwwccc', '...cwwc...', '..c.cc.c..', '.c..cc..c.', '....cc....'],
  grenadier: ['....kkyy..', '....kk..y.', '...kkkk...', '..kGGGGk..', '.kGgGGGGk.', '.kGgGGGGk.', '.kGGGGGGk.', '.kGGGGGGk.', '..kGGGGk..', '...kkkk...'],
  rageGain:  ['r........r', 'rr......rr', '.rrr..rrr.', '..rwrrwr..', '..rrrrrr..', '..rRRRRr..', '..rwRRwr..', '..rRRRRr..', '...rwwr...', '....rr....'],
  greed:     ['...yyyy...', '..yooooy..', '.yooyyooy.', '.yoyooooy.', '.yooyyooy.', '.yooooyoy.', '.yooyyooy.', '..yooooy..', '...yyyy...', '..........'],
  luck:      ['..gg..gg..', '.gGGggGGg.', '.gGGGGGGg.', '..gGGGGg..', '.gGGGGGGg.', '.gGGggGGg.', '..gg.Ggg..', '.....G....', '....G.....', '...G......'],
});

/* ---------- Ateş: alev ve zincir şimşek ---------- */
function shootFlame() {
  const p = player, s = p.stats, Wc = C.weapons.flame, mz = gunMuzzle(p);
  const a = p.angle + rand(-1, 1) * Wc.spread, sp = Wc.bulletSpeed * rand(0.8, 1.15);
  bullets.push({ kind: 'flame', x: mz.x, y: mz.y, vx: Math.cos(a) * sp + p.vx * 0.4, vy: Math.sin(a) * sp + p.vy * 0.4, speed: sp, life: Wc.range / Wc.bulletSpeed, maxLife: Wc.range / Wc.bulletSpeed,
    dmg: Wc.damage * s.damageMult, kb: Wc.knockback, crit: false, pierce: 99, hits: [], size: 13, fromX: p.x, fromY: p.y - 20 });
  p.muzzle = 0.05; p.recoil = 0.25; p.flash = C.light.muzzleTime; shake = Math.max(shake, Wc.shake); Sound.synth('flame');
}
function shootTesla() {
  const p = player, s = p.stats, Wc = C.weapons.tesla, mz = gunMuzzle(p), hit = new Set();
  let from = { x: mz.x, y: mz.y }, dmg = Wc.damage * s.damageMult, cur = null, best = 1e9;
  for (const z of zombies) { // ilk hedef: nişan konisi içindeki en yakın zombi
    if (z.dead) continue;
    const h = zombieHitbox(z, _hz), dx = h.x - mz.x, dy = h.y - mz.y, d = Math.hypot(dx, dy) - h.r, da = Math.abs(lerpAngle(0, Math.atan2(dy, dx) - p.angle, 1));
    if (d < Wc.range * s.velocityMult && (da < Wc.cone || d < 40) && d + da * 260 < best && !segmentHitsObstacle(p.x, p.y, z.x, z.y)) { best = d + da * 260; cur = z; }
  }
  if (!cur) arcs.push({ pts: zigzag(mz.x, mz.y, mz.x + Math.cos(p.angle) * 260, mz.y + Math.sin(p.angle) * 260), life: 0.14, max: 0.14, col: '#6fe3ff', w: 3 });
  for (let k = 0; cur && k <= Wc.chains + s.pierce; k++) {
    const h = zombieHitbox(cur, {}), dx = h.x - from.x, dy = h.y - from.y, d = Math.hypot(dx, dy) || 1, crit = Math.random() < s.crit;
    arcs.push({ pts: zigzag(from.x, from.y, h.x, h.y), life: 0.2, max: 0.2, col: '#6fe3ff', w: 4 });
    hit.add(cur); hitZombie(cur, dmg * (crit ? C.player.critMultiplier : 1), dx / d, dy / d, 3, crit, h.x, h.y); // şimşek kalkanı deler
    dmg *= Wc.falloff; from = { x: h.x, y: h.y };
    let nb = null, nd = Wc.chainRange;
    for (const z of zombies) { if (z.dead || hit.has(z)) continue; const q = zombieHitbox(z, _hz), e = Math.hypot(q.x - from.x, q.y - from.y); if (e < nd) { nd = e; nb = z; } }
    cur = nb;
  }
  p.muzzle = 0.06; p.recoil = 0.8; p.flash = C.light.muzzleTime * 1.5; shake = Math.max(shake, Wc.shake); kickCamera(p.angle, Wc.kick); addLight(mz.x, mz.y, 260, 0.15); Sound.synth('tesla');
}
function drawFlame(b) {
  const k = 1 - b.life / b.maxLife, s = 26 + k * 62;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.75 * (1 - k * 0.8);
  ctx.drawImage(glowSprite(k < 0.35 ? '255,240,170' : k < 0.7 ? '255,160,60' : '255,90,30'), b.x - s / 2, b.y - s / 2, s, s); ctx.restore();
}
function igniteZombie(z, dps, time) { z.burnDps = z.burnT > 0 ? Math.max(z.burnDps, dps) : dps; z.burnT = Math.max(z.burnT || 0, time); }
// hitZombie() her isabette çağırır: hasarı değiştirir ve durum etkilerini uygular
function modifyHit(z, dmg, dirx, diry, kb) {
  const p = player, s = p.stats;
  if (shieldBlocks(z, dirx, diry, kb)) { dmg *= 1 - C.zombies.shield.block; Sound.synth('block'); }
  if (s.burn > 0) igniteZombie(z, 6 * s.burn, 3);
  if (s.frostShot > 0) z.slowT = Math.max(z.slowT || 0, 0.8 * s.frostShot);
  return dmg * (p.rageT > 0 ? C.rage.damage : 1) * (p.buffs.quad > 0 ? 3 : 1);
}

/* ---------- El bombası ---------- */
C.grenade = { start: 3, max: 8, perWave: 1, damage: 150, radius: 125, range: 480, time: 0.55, cooldown: 0.5 };
const grenades = [];
function throwGrenade() {
  const p = player;
  if (state !== 'playing' || !p || !p.alive || p.glory || p.grenadeCd > 0) return;
  if (p.grenades <= 0) { addText(p.x, p.y - 72, L('BOMBA YOK', 'NO GRENADES'), '#ff6b6b', 14, 0.7); Sound.synth('empty'); p.grenadeCd = 0.4; return; }
  p.grenades--; p.grenadeCd = C.grenade.cooldown;
  let tx, ty;
  if (input.touchMode) { tx = p.x + Math.cos(p.angle) * 260; ty = p.y + Math.sin(p.angle) * 260; }
  else { const m = screenToWorld(input.mouseX, input.mouseY), dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, C.grenade.range / d); tx = p.x + dx * k; ty = p.y + dy * k; }
  grenades.push({ x0: p.x, y0: p.y, x1: tx, y1: ty, t: 0, dur: C.grenade.time }); Sound.synth('dash');
}
function updateGrenades(dt) {
  for (let i = grenades.length - 1; i >= 0; i--) {
    const g = grenades[i]; g.t += dt;
    if (g.t < g.dur) continue;
    grenades.splice(i, 1);
    detonate(g.x1, g.y1, { radius: C.grenade.radius * (1 + 0.2 * player.stats.grenadier), damage: C.grenade.damage * player.stats.damageMult, type: 'rocket', shake: 16, hitstop: 0.05, kb: 7 });
  }
}
function drawGrenades() {
  for (const g of grenades) {
    const k = g.t / g.dur, x = lerp(g.x0, g.x1, k), y = lerp(g.y0, g.y1, k), z = Math.sin(k * Math.PI) * 110 + 14 * (1 - k);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ell(x, y, 7, 3); ctx.strokeStyle = 'rgba(255,212,59,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.x1, g.y1, 20, 0, TAU); ctx.stroke();
    ctx.save(); ctx.translate(x, y - z); ctx.rotate(k * 12); ctx.fillStyle = '#15121a'; ctx.fillRect(-7, -8, 14, 16); ctx.fillStyle = '#4f7a3a'; ctx.fillRect(-5, -4, 10, 10); ctx.fillStyle = '#8fc46a'; ctx.fillRect(-5, -4, 3, 10); ctx.fillStyle = '#c9ced6'; ctx.fillRect(-3, -7, 6, 3); ctx.restore();
  }
}

/* ---------- Öfke: öldürdükçe dolar, F ile kısa süreli güç ---------- */
C.rage = { max: 100, perKill: 1.6, glory: 8, elite: 8, boss: 40, time: 7, damage: 1.6, fireRate: 1.5, speed: 1.2 };
function gainRage(v) { const p = player; if (p.rageT > 0) return; const was = p.rage; p.rage = Math.min(C.rage.max, p.rage + v * (1 + 0.4 * p.stats.rageGain)); if (was < C.rage.max && p.rage >= C.rage.max) addText(p.x, p.y - 80, input.touchMode ? L('ÖFKE HAZIR!', 'RAGE READY!') : L('ÖFKE HAZIR! [F]', 'RAGE READY! [F]'), '#ff4d4d', 20, 1.4); }
function tryRage() {
  const p = player;
  if (state !== 'playing' || !p || !p.alive || p.rageT > 0 || p.rage < C.rage.max) return;
  p.rage = 0; p.rageT = C.rage.time; p.reload = null; shake = 14; Sound.synth('rage');
  for (const w of Object.keys(p.mag)) if (p.owned[w] && totalAmmo(p, w) > 0) p.mag[w] = Math.max(p.mag[w], 1);
  combo.callout = { text: L('ÖFKE!', 'RAGE!'), color: '#ff2d2d', t: 0 };
  addParticle({ kind: 2, x: p.x, y: p.y, vx: 0, vy: 0, life: 0.5, max: 0.5, size: 20, grow: 500, color: '#ff3b3b', drag: 0 });
  for (const z of zombies) { const dx = z.x - p.x, dy = z.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < 260) { z.kbx += dx / d * 800 / z.mass; z.kby += dy / d * 800 / z.mass; } }
}
const freeAmmo = () => player.rageT > 0;
function playerSpeedMul(p) { return (p.rageT > 0 ? C.rage.speed : 1) * (p.slowT > 0 ? 0.6 : 1); }
// Oyuncuya gelen hasar: zorluk, zırh ve kalkan güçlendiricisi
function incomingDamage(v) {
  const p = player; v *= D().dmg * Math.max(0.4, 1 - 0.1 * p.stats.armor);
  if (p.shieldHp > 0) { const a = Math.min(p.shieldHp, v); p.shieldHp -= a; v -= a; if (p.shieldHp <= 0) addText(p.x, p.y - 60, L('KALKAN KIRILDI', 'SHIELD BROKEN'), '#74c0fc', 16, 0.8); }
  if (v > 0) game.bossHitless = false;
  return v;
}

/* ---------- Güçlendiriciler (yerde parlayan küreler) ---------- */
C.boost = { chance: 0.014, life: 14, pickRadius: 38 };
const BOOSTS = {
  quad:   { col: '190,90,255', w: 1,   glyph: 'damage',   text: () => L('ÜÇ KAT HASAR!', 'TRIPLE DAMAGE!'), take: p => { p.buffs.quad = 8; } },
  freeze: { col: '110,215,255', w: 1,  glyph: 'frostShot', text: () => L('DONDURMA!', 'FREEZE!'), take: p => { p.buffs.freeze = 5; } },
  nuke:   { col: '255,140,50', w: 0.6, glyph: 'explosive', text: () => L('KIYAMET BOMBASI!', 'NUKE!'), take: p => { shake = 26; Sound.play('boom', 0); addLight(p.x, p.y, 1400, 0.5); game.flash = 1; for (const z of [...zombies]) if (!z.dead) { if (z.boss) hitZombie(z, 350, 0, 0, 3, false, z.x, z.y - 40); else if (Math.hypot(z.x - p.x, z.y - p.y) < 1100) killZombie(z); } } },
  heal:   { col: '105,219,124', w: 1.6, glyph: 'regen',   text: () => L('+40 CAN', '+40 HEALTH'), take: () => healPlayer(40) },
  ammo:   { col: '255,212,59', w: 1.4, glyph: 'firerate', text: () => L('CEPHANE DOLU!', 'MAX AMMO!'), take: p => refillAmmo(p) },
  shield: { col: '116,192,252', w: 1.2, glyph: 'armor',   text: () => L('+50 KALKAN', '+50 SHIELD'), take: p => { p.shieldHp = Math.min(100, p.shieldHp + 50); } },
};
const boosts = [];
function refillAmmo(p) { for (const w of WEAPON_ORDER) if (p.owned[w]) { p.mag[w] = C.weapons[w].mag; p.ammo[w] = C.weapons[w].reserveMax; } p.reload = null; }
function dropBoost(x, y) { let r = Math.random() * Object.values(BOOSTS).reduce((a, b) => a + b.w, 0), id = 'heal'; for (const [k, b] of Object.entries(BOOSTS)) { r -= b.w; if (r <= 0) { id = k; break; } } boosts.push({ id, x, y, t: 0, life: C.boost.life }); }
function updateBoosts(dt) {
  const p = player;
  for (let i = boosts.length - 1; i >= 0; i--) {
    const b = boosts[i]; b.t += dt; b.life -= dt;
    if (p.alive && Math.hypot(p.x - b.x, p.y - b.y) < C.boost.pickRadius) { boosts.splice(i, 1); const B = BOOSTS[b.id]; addText(p.x, p.y - 80, B.text(), `rgb(${B.col})`, 24, 1.3); Sound.synth('power'); B.take(p); continue; }
    if (b.life <= 0) boosts.splice(i, 1);
  }
}
function drawBoosts() {
  for (const b of boosts) {
    if (!inView(b.x, b.y, 60) || (b.life < 3 && Math.floor(b.life * 8) % 2 === 0)) continue;
    const B = BOOSTS[b.id], y = b.y - 24 - Math.sin(b.t * 4) * 5;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.75; ctx.drawImage(glowSprite(B.col), b.x - 48, y - 48, 96, 96); ctx.restore();
    ctx.strokeStyle = `rgb(${B.col})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(b.x, y, 24 + Math.sin(b.t * 6) * 2, 0, TAU); ctx.stroke();
    ctx.drawImage(getPixelIcon(B.glyph), b.x - 16, y - 16, 32, 32);
  }
}

/* ---------- Taret: pazardan alınır, dalga başında yanına kurulur ---------- */
C.turret = { damage: 9, fireRate: 7, range: 430, life: 50 };
let turrets = [];
function deployTurrets() {
  const p = player;
  while (p.turretStock > 0) {
    p.turretStock--;
    for (let k = 0; k < 24; k++) { const a = rand(0, TAU), x = p.x + Math.cos(a) * 90, y = p.y + Math.sin(a) * 90; if (k < 23 && pointInObstacles(x, y, 20)) continue; turrets.push({ dk: 'turret', x, y, sortY: y, a: 0, cd: 0, life: C.turret.life, flash: 0 }); break; }
  }
}
function updateTurrets(dt) {
  const T = C.turret;
  for (const t of turrets) {
    t.life -= dt; t.cd -= dt; t.flash -= dt;
    let best = null, bd = T.range;
    for (const z of zombies) { if (z.dead) continue; const d = Math.hypot(z.x - t.x, z.y - t.y); if (d < bd) { bd = d; best = z; } }
    if (!best) { t.a += dt * 0.6; continue; }
    const h = zombieHitbox(best, _hz); t.a = lerpAngle(t.a, Math.atan2(h.y - (t.y - 26), h.x - t.x), 1 - Math.exp(-14 * dt));
    if (t.cd <= 0) {
      t.cd = 1 / T.fireRate; t.flash = 0.04; const c = Math.cos(t.a), s = Math.sin(t.a);
      bullets.push({ kind: 'rifle', x: t.x + c * 24, y: t.y - 26 + s * 24, vx: c * 1000, vy: s * 1000, speed: 1000, life: 0.5, dmg: T.damage * player.stats.damageMult, kb: 0.6, crit: false, pierce: 0, hits: [], size: 3 });
      Sound.synth('smg');
    }
  }
  if (turrets.some(t => t.life <= 0)) { for (const t of turrets) if (t.life <= 0) for (let i = 0; i < 8; i++) addParticle({ kind: 3, x: t.x, y: t.y - 15, vx: rand(-60, 60), vy: rand(-90, 0), life: 0.7, max: 0.7, size: 7, grow: 20, color: '#555', drag: 3 }); turrets = turrets.filter(t => t.life > 0); }
}
function drawTurret(t) {
  const x = Math.round(t.x), y = Math.round(t.y);
  if (t.life < 6 && Math.floor(t.life * 6) % 2) ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#15121a'; ctx.fillRect(x - 16, y - 8, 32, 10); ctx.fillRect(x - 6, y - 24, 12, 18); ctx.fillStyle = '#5a6070'; ctx.fillRect(x - 14, y - 6, 28, 6); ctx.fillRect(x - 4, y - 22, 8, 16);
  ctx.save(); ctx.translate(x, y - 26); ctx.rotate(t.a); if (Math.cos(t.a) < 0) ctx.scale(1, -1);
  ctx.fillStyle = '#15121a'; ctx.fillRect(-14, -11, 28, 20); ctx.fillRect(12, -6, 20, 8); ctx.fillStyle = '#4f7a3a'; ctx.fillRect(-12, -9, 24, 16); ctx.fillStyle = '#8fc46a'; ctx.fillRect(-12, -9, 24, 4); ctx.fillStyle = '#9aa0a8'; ctx.fillRect(12, -4, 18, 4); ctx.fillStyle = '#ff4d4d'; ctx.fillRect(3, -3, 4, 4);
  if (t.flash > 0) { ctx.fillStyle = '#ffe066'; ctx.fillRect(32, -7, 9, 10); }
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ---------- Altın ve öldürme ödülleri ---------- */
function addCoins(v) { player.coins += Math.round(v * (1 + 0.3 * player.stats.greed) * (game.mutator === 'blood' ? 2 : 1)); }
function killRewards(z, opts) {
  const p = player, T = C.zombies[z.type];
  addCoins((T.coin || 0) + (z.elite ? C.elite.coin : 0));
  gainRage((opts.glory ? C.rage.glory : 0) + (z.boss ? C.rage.boss : z.elite ? C.rage.elite : C.rage.perKill));
  if (p.rageT > 0) healPlayer(1);
  const ch = z.elite ? C.elite.dropChance : z.type === 'crawler' ? 0 : C.boost.chance * Math.pow(2, p.stats.luck);
  if (z.boss) { dropBoost(z.x - 50, z.y); dropBoost(z.x + 50, z.y); } else if (Math.random() < ch) dropBoost(z.x, z.y);
  SAVE.kills++; if (opts.glory) game.glory++;
  achieveKill(z);
}

/* ---------- Pazar (kart ekranının altında) ---------- */
const SHOP = [
  { id: 'heal',    icon: 'maxhp',     price: () => 40, name: () => L('Yarım can doldur', 'Heal half your health'), ok: p => p.hp < p.maxHp, buy: p => healPlayer(p.maxHp * 0.5) },
  { id: 'ammo',    icon: 'firerate',  price: () => 45, name: () => L('Tüm cephaneyi doldur', 'Refill all ammo'), ok: p => WEAPON_ORDER.some(w => p.owned[w] && w !== 'pistol' && (p.ammo[w] < C.weapons[w].reserveMax || p.mag[w] < C.weapons[w].mag)), buy: refillAmmo },
  { id: 'grenade', icon: 'grenadier', price: () => 25, name: () => L('2 el bombası', '2 grenades'), ok: p => p.grenades < C.grenade.max, buy: p => { p.grenades = Math.min(C.grenade.max, p.grenades + 2); } },
  { id: 'turret',  icon: 'crit',      price: () => 85, name: () => L('Taret (sıradaki dalga)', 'Turret (next wave)'), ok: p => p.turretStock < 3, buy: p => { p.turretStock++; } },
  { id: 'card',    icon: 'damage',    price: () => 60 + 20 * Object.values(player.levels).reduce((x, y) => x + y, 0), name: () => L('+1 kart hakkı', '+1 card pick'), ok: () => game.picksLeft < 4, buy: () => { game.picksLeft++; updatePickText(); } },
  ...['smg', 'revolver', 'flame', 'tesla'].map(w => ({ id: w, weapon: w, price: () => C.weapons[w].price, name: () => weaponName(w), ok: p => !p.owned[w], once: true, buy: p => { p.owned[w] = true; p.weapon = w; p.reload = null; achieveArsenal(); } })),
];
const rerollPrice = () => 15 + 15 * game.rerolls;
function renderShop() {
  const box = $('shop'), p = player; box.innerHTML = '';
  $('shopCoins').textContent = NUM(p.coins);
  for (const it of SHOP) {
    if (it.once && !it.ok(p)) continue;
    const b = document.createElement('button'), price = it.price(), can = it.ok(p);
    b.className = 'shopitem' + (it.weapon ? ' weapon' : ''); b.disabled = !can || p.coins < price;
    const cv = document.createElement('canvas'); cv.width = it.weapon ? 64 : 16; cv.height = it.weapon ? 28 : 16; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    if (it.weapon) { const [ix, iy, iw, ih] = WSPR[it.weapon].icon, k = Math.min(64 / iw, 28 / ih); if (wReady(it.weapon)) g.drawImage(IMG[WSPR[it.weapon].shoot[0]], ix, iy, iw, ih, (64 - iw * k) / 2, (28 - ih * k) / 2, iw * k, ih * k); } else g.drawImage(getPixelIcon(it.icon), 0, 0, 16, 16);
    const n = document.createElement('span'); n.className = 'sn'; n.textContent = it.name();
    const c = document.createElement('span'); c.className = 'sp'; c.textContent = can ? NUM(price) : L('DOLU', 'FULL');
    b.append(cv, n, c);
    b.addEventListener('click', () => { if (state !== 'upgrade' || !it.ok(player) || player.coins < price) return; player.coins -= price; it.buy(player); Sound.synth('coin'); renderShop(); saveRun(); });
    box.appendChild(b);
  }
  const rr = $('btnReroll'); rr.disabled = p.coins < rerollPrice(); rr.textContent = L('Kartları yenile', 'Reroll cards') + ' · ' + rerollPrice();
}

/* ---------- Oyuncu alanları, güncelleme ve HUD ---------- */
function extendPlayer(p) {
  Object.assign(p.stats, { armor: 0, dashCd: 0, burn: 0, frostShot: 0, grenadier: 0, rageGain: 0, greed: 0, luck: 0 });
  Object.assign(p, { owned: Object.fromEntries(START_WEAPONS.map(w => [w, true])), coins: M().coins || 0, grenades: C.grenade.start, grenadeCd: 0, rage: 0, rageT: 0, buffs: { quad: 0, freeze: 0 }, shieldHp: 0, slowT: 0, turretStock: 0 });
  return p;
}
function updateArsenal(dt) {
  const p = player;
  p.grenadeCd -= dt; p.slowT -= dt; if (p.rageT > 0) p.rageT -= dt;
  for (const k of Object.keys(p.buffs)) if (p.buffs[k] > 0) p.buffs[k] -= dt;
  game.flash = Math.max(0, (game.flash || 0) - dt * 1.6);
  updateGrenades(dt); updateBoosts(dt); updateTurrets(dt);
}
function clearArsenal() { grenades.length = boosts.length = 0; turrets = []; }
function drawPlayerAura() { // karakterin arkasında: öfke, üç kat hasar, kalkan
  const p = player, c = playerHitbox(p, _hp), g = (col, s, a) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(glowSprite(col), c.x - s / 2, c.y - s / 2, s, s); ctx.restore(); };
  if (p.rageT > 0) g('255,50,40', 170 + 14 * Math.sin(performance.now() / 60), 0.8);
  if (p.buffs.quad > 0) g('190,90,255', 150, 0.7);
  if (p.shieldHp > 0) { ctx.strokeStyle = `rgba(116,192,252,${0.35 + 0.5 * p.shieldHp / 100})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, 34, 0, TAU); ctx.stroke(); }
}
function coinIcon(x, y, s) { ctx.fillStyle = '#000'; circle(x, y, s + 2); ctx.fillStyle = '#ffd43b'; circle(x, y, s); ctx.fillStyle = '#f2a53f'; circle(x, y, s * 0.55); }
function drawArsenalHUD() {
  const p = player, narrow = W < 780, touch = input.touchMode, right = W - 12 - safe.right, top = 12 + safe.top;
  // altın
  const cx = narrow ? right : right - 168, cy = narrow ? top + 100 : top + 72;
  hudText(NUM(p.coins), cx, cy, narrow ? 14 : 17, '#ffd43b', 'right'); coinIcon(cx - ctx.measureText(NUM(p.coins)).width - 13, cy, narrow ? 5 : 6);
  // öfke ve bomba (masaüstünde silah panelinin solunda, dokunmatikte butonların üstünde)
  if (!touch) {
    const pw = W < 640 ? 178 : 236, x = right - pw - 14, y = H - 22 - safe.bottom, bh = 96, bw = 16, k = p.rageT > 0 ? p.rageT / C.rage.time : p.rage / C.rage.max, full = p.rageT > 0 || p.rage >= C.rage.max;
    ctx.fillStyle = '#000'; ctx.fillRect(x - bw - 2, y - bh - 2, bw + 4, bh + 4); ctx.fillStyle = '#3a1518'; ctx.fillRect(x - bw, y - bh, bw, bh);
    ctx.fillStyle = full && Math.floor(performance.now() / 120) % 2 ? '#ffd43b' : '#ff3b3b'; ctx.fillRect(x - bw, y - bh * k, bw, bh * k);
    hudText('F', x - bw / 2, y - bh - 14, 13, full ? '#ffd43b' : '#adb5bd', 'center');
    ctx.drawImage(getPixelIcon('grenadier'), x - bw - 48, y - 34, 32, 32); hudText('x' + p.grenades, x - bw - 14, y - 8, 14, p.grenades ? '#ffd43b' : '#ff6b6b', 'right'); hudText('G', x - bw - 32, y - 46, 13, '#adb5bd', 'center');
  }
  // etkin güçlendiriciler
  const list = [[p.buffs.quad, 8, '190,90,255', 'damage'], [p.buffs.freeze, 5, '110,215,255', 'frostShot'], [p.rageT, C.rage.time, '255,60,50', 'rageGain'], [p.shieldHp, 100, '116,192,252', 'armor'], [p.slowT > 0.05 ? p.slowT : 0, 1.6, '160,170,190', 'dashCd']].filter(b => b[0] > 0);
  list.forEach(([v, max, col, ic], i) => { const x = W / 2 + (i - (list.length - 1) / 2) * 46, y = H - safe.bottom - (touch ? 40 : 44); ctx.fillStyle = 'rgba(0,0,0,0.5)'; circle(x, y, 20); ctx.strokeStyle = `rgb(${col})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 20, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(v / max, 0, 1)); ctx.stroke(); ctx.drawImage(getPixelIcon(ic), x - 12, y - 12, 24, 24); });
  if (game.flash > 0) { ctx.fillStyle = `rgba(255,244,214,${game.flash * 0.8})`; ctx.fillRect(0, 0, W, H); }
}

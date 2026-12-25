'use strict';
/* =====================================================================
   Yeni zombiler ve boss'lar: ayarlar, piksel görselleri, saldırı alanları,
   düşman mermileri, ışınlar ve yapay zekâ
   ===================================================================== */
Object.assign(C.zombies, {
  //           can      hız         yarıçap     hasar       puan       kütle
  spitter:  { hp: 26,  speed: 78,  radius: 16, damage: 8,  score: 20, mass: 1,   coin: 2, shotDamage: 11, shotSpeed: 330, cooldown: 2.6, range: 430, keep: 270 },
  bomber:   { hp: 22,  speed: 128, radius: 15, damage: 5,  score: 20, mass: 0.9, coin: 2, fuse: 0.6, blast: 105, blastDamage: 60, playerDamage: 34 },
  shield:   { hp: 62,  speed: 78,  radius: 17, damage: 14, score: 30, mass: 2,   coin: 3, block: 0.8, breakKb: 3 }, // breakKb: bu geri tepmenin üstü kalkanı deler
  screamer: { hp: 48,  speed: 70,  radius: 16, damage: 6,  score: 45, mass: 1,   coin: 4, cooldown: 6, range: 340, haste: 3, keep: 300 },
  splitter: { hp: 78,  speed: 72,  radius: 19, damage: 14, score: 25, mass: 1.8, coin: 2, pieces: 3 },
  crawler:  { hp: 9,   speed: 172, radius: 10, damage: 6,  score: 5,  mass: 0.5, coin: 0 },
  ghost:    { hp: 36,  speed: 112, radius: 15, damage: 11, score: 25, mass: 0.8, coin: 2 },
  // leap: sıçrama. crouch: çömelme (uyarı) süresi, air: havada kalma, landR/landDamage: iniş alanı ve hasarı
  leaper:   { hp: 28,  speed: 100, radius: 15, damage: 10, score: 25, mass: 0.9, coin: 2, range: 380, minRange: 120, crouch: 0.65, air: 0.45, landR: 62, landDamage: 15, cooldown: 4 },
  charger:  { hp: 85,  speed: 84,  radius: 20, damage: 15, score: 35, mass: 2.6, coin: 3, range: 440, minRange: 130, cooldown: 4.5, windup: 0.75, dashSpeed: 560, dashTime: 0.7, daze: 1.3 },
  dodger:   { hp: 30,  speed: 118, radius: 14, damage: 11, score: 30, mass: 0.8, coin: 3, range: 560, minRange: 110, cooldown: 1.7, dodgeSpeed: 430, dodgeTime: 0.22 },
  toxic:    { hp: 48,  speed: 80,  radius: 17, damage: 12, score: 25, mass: 1.3, coin: 2, poolR: 66, pool: 3.5, poolDamage: 8 },
  necro:    { hp: 58,  speed: 66,  radius: 16, damage: 8,  score: 50, mass: 1,   coin: 5, range: 620, keep: 320, cooldown: 6.5, cast: 1, raise: 3, casts: 4, brood: 18 }, // casts: en fazla kaç kez çağırır (dalga uzamasın)
  // Boss'lar
  butcher:  { hp: 1700,  speed: 98,  radius: 36, damage: 24, score: 800,  mass: 22, coin: 60 },
  plague:   { hp: 2900,  speed: 66,  radius: 34, damage: 20, score: 1100, mass: 22, coin: 70, keep: 280 },
  ember:    { hp: 2500,  speed: 96,  radius: 32, damage: 22, score: 800,  mass: 18, coin: 45 },
  frost:    { hp: 2500,  speed: 70,  radius: 32, damage: 18, score: 800,  mass: 18, coin: 45, keep: 300 },
  subject:  { hp: 6200,  speed: 74,  radius: 36, damage: 24, score: 1600, mass: 24, coin: 90, keep: 260 },
  king:     { hp: 10000, speed: 88,  radius: 50, damage: 32, score: 4000, mass: 40, coin: 200 },
});
Object.assign(C.zombies.normal, { coin: 1 }); Object.assign(C.zombies.runner, { coin: 1 }); Object.assign(C.zombies.tank, { coin: 5 });
Object.assign(C.zombies.boss, { coin: 100 }); Object.assign(C.zombies.minion, { coin: 1 });
C.elite = { from: 6, chance: 0.03, perWave: 0.003, hp: 3, damage: 1.3, scale: 1.25, coin: 8, dropChance: 0.5 };

Object.assign(C.sprites, { spitter: 2.4, bomber: 2.4, shield: 2.5, screamer: 2.5, splitter: 2.8, crawler: 1.5, ghost: 2.4, leaper: 2.3, charger: 3, dodger: 2.3, toxic: 2.6, necro: 2.5,
  butcher: 5.4, plague: 5, ember: 4.6, frost: 4.6, subject: 5.2, king: 3.3 });
Object.assign(C.anim, {
  spitter: { freq: 2, bob: 5, squash: 0.12, sway: 0.1 }, bomber: { freq: 3.6, bob: 5, squash: 0.12, sway: 0.14 }, shield: { freq: 1.8, bob: 3, squash: 0.08, sway: 0.05 },
  screamer: { freq: 2.2, bob: 6, squash: 0.1, sway: 0.14 }, splitter: { freq: 1.7, bob: 4, squash: 0.16, sway: 0.08 }, crawler: { freq: 5, bob: 4, squash: 0.16, sway: 0.2 },
  leaper: { freq: 2.6, bob: 7, squash: 0.16, sway: 0.1 }, charger: { freq: 2, bob: 4, squash: 0.12, sway: 0.06 }, dodger: { freq: 3, bob: 4, squash: 0.1, sway: 0.16 },
  toxic: { freq: 1.7, bob: 4, squash: 0.18, sway: 0.1 }, necro: { freq: 1.2, bob: 7, squash: 0.06, sway: 0.05 },
  ghost: { freq: 1.1, bob: 9, squash: 0.05, sway: 0.08 }, butcher: { freq: 1.5, bob: 6, squash: 0.1, sway: 0.06 }, plague: { freq: 1.1, bob: 6, squash: 0.12, sway: 0.07 },
  ember: { freq: 2, bob: 8, squash: 0.08, sway: 0.07 }, frost: { freq: 1.2, bob: 7, squash: 0.05, sway: 0.04 }, subject: { freq: 1.2, bob: 5, squash: 0.06, sway: 0.04 }, king: { freq: 0.8, bob: 10, squash: 0.03, sway: 0.03 },
});
for (const [t, skin, shirt] of [['spitter', '#8fd14f', '#4d6b2a'], ['bomber', '#9ab06a', '#a63d2a'], ['shield', '#7fa07f', '#33415c'], ['screamer', '#b58ad6', '#5b3a6e'], ['splitter', '#7fb069', '#2f6b4f'],
  ['crawler', '#93bf74', '#4f5d45'], ['ghost', '#bfe3ff', '#7fa8c9'], ['leaper', '#c9a06a', '#6b3f1f'], ['charger', '#a0604a', '#4a2018'], ['dodger', '#8fa3b8', '#23283a'], ['toxic', '#b7d13a', '#5a5f1c'], ['necro', '#8f86b8', '#2a1f3d'], ['butcher', '#8aa36a', '#d9d4c7'], ['plague', '#9fd44a', '#47602a'], ['ember', '#ff8a3c', '#7a2a12'], ['frost', '#9fdcff', '#2f5f8a'], ['subject', '#b7a6d9', '#e9ecef'], ['king', '#40202a', '#5a1020']])
  ZOMBIE_LOOKS[t] = { skins: [skin], shirts: [shirt], pants: '#22242e' };

const BOSS_INFO = {
  butcher: { tr: 'KASAP', en: 'THE BUTCHER', hint: () => L('Kancası seni çeker, satırı yeri yarar', 'His hook drags you in, his cleaver splits the ground') },
  plague:  { tr: 'VEBA ANA', en: 'PLAGUE MOTHER', hint: () => L('Yeşil alanlardan uzak dur, yavrularını temizle', 'Stay out of the green, clear her brood') },
  ember:   { tr: 'KÖZ', en: 'EMBER', hint: () => L('İkisini birlikte zayıflat: kalan öfkelenir', 'Weaken both together: the survivor enrages') },
  frost:   { tr: 'AYAZ', en: 'FROST', hint: () => L('İkisini birlikte zayıflat: kalan öfkelenir', 'Weaken both together: the survivor enrages') },
  subject: { tr: 'DENEK-13', en: 'SUBJECT 13', hint: () => L('Işının dönüş yönünde koş ya da dash ile içinden geç', 'Run with the beam, or dash through it') },
  boss:    { tr: 'AZRAİL', en: 'THE REAPER', hint: () => L('Kırmızı alandan kaç, tırpanına yaklaşma!', 'Leave the red lane, keep away from the scythe!') },
  king:    { tr: 'KAPININ EFENDİSİ', en: 'LORD OF THE GATE', hint: () => L('Üç evresi var. Durma!', 'It has three phases. Keep moving!') },
};
const isBossType = t => !!BOSS_INFO[t];
const bossName = t => L(BOSS_INFO[t].tr, BOSS_INFO[t].en);

/* ---------- Piksel görseller: ZombiePack karelerinin üstüne ayrıntı işlenir ----------
   48x40'lık tuval, 32x32'lik zombi karesi (8,8)'e oturur; ayak noktası (24,38). */
const CUSTOM = {};
function asImage(c) { c.complete = true; c.naturalWidth = c.width; c.naturalHeight = c.height; return c; } // imgOk() tuvali de kabul etsin
function newCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function overlayCopy(im, color, alpha) { // sprite'ın renk kaplanmış kopyası
  const c = newCanvas(im.naturalWidth, im.naturalHeight), g = c.getContext('2d');
  g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = alpha; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
  return asImage(c);
}
function customSprite(type, cell, color, alpha, back, front) {
  const c = newCanvas(48, 40), g = c.getContext('2d');
  const px = (col, ...rects) => { g.fillStyle = col; for (const [x, y, w = 1, h = 1] of rects) g.fillRect(x, y, w, h); };
  if (back) back(px);
  const t = newCanvas(32, 32), tg = t.getContext('2d');
  tg.drawImage(IMG.zpack, (cell % 8) * 32, (cell >> 3) * 32, 32, 32, 0, 0, 32, 32);
  if (alpha) { tg.globalCompositeOperation = 'source-atop'; tg.globalAlpha = alpha; tg.fillStyle = color; tg.fillRect(0, 0, 32, 32); }
  g.drawImage(t, 8, 8);
  if (front) front(px);
  IMG['spr_' + type] = asImage(c); CUSTOM[type] = { key: 'spr_' + type, cell };
}
function buildCustomSprites() {
  if (!imgOk(IMG.zpack)) return; // yedek kod-çizimi kullanılır
  const K = '#15121a';
  customSprite('spitter', 43, '#8dff3c', 0.38, null, px => { px('#d6ff6b', [20, 23, 8, 1]); px('#5fae1f', [21, 24, 6, 2]); px('#a8f04a', [22, 26, 1, 3], [25, 26, 1, 2]); });
  customSprite('bomber', 12, '#ff5a2a', 0.22, null, px => { px(K, [18, 26, 12, 6]); for (const x of [19, 22, 25]) { px('#d9362b', [x, 27, 2, 4]); px('#ff7a6b', [x, 27, 1, 4]); } px('#ffd43b', [28, 27, 1, 2]); px('#c9a26b', [28, 24, 1, 2]); });
  customSprite('shield', 14, '#3f5f8a', 0.3, null, px => { px(K, [17, 11, 14, 5]); px('#2f3b52', [18, 12, 12, 3]); px('#5f7596', [18, 12, 12, 1]); px('#9fc3e8', [19, 16, 10, 1]); });
  customSprite('screamer', 17, '#b04cff', 0.3, null, px => { px(K, [21, 21, 6, 5]); px('#ff4d6d', [22, 22, 4, 3]); px('#ffffff', [22, 22, 1], [25, 22, 1]); });
  customSprite('splitter', 62, '#1f8a5a', 0.25, null, px => { px('#1a0d10', [24, 11, 1, 22]); for (let y = 13; y < 32; y += 3) px('#c2255c', [23, y, 3, 1]); });
  customSprite('crawler', 53, '#6b8f4a', 0.3);
  customSprite('ghost', 47, '#bfe3ff', 0.72);
  customSprite('leaper', 40, '#e08a2a', 0.3, null, px => { px(K, [17, 34, 5, 4], [26, 34, 5, 4]); px('#ffb54a', [18, 35, 3, 2], [27, 35, 3, 2]); px('#ff4d2a', [18, 14, 12, 2]); px('#c92a2a', [30, 14, 4, 1], [31, 15, 4, 1]); });                            // yaylı ayaklar, alın bandı
  customSprite('charger', 31, '#c2452a', 0.34, null, px => { px(K, [13, 9, 6, 6], [29, 9, 6, 6]); px('#f1e3c4', [14, 10, 2, 4], [16, 12, 3, 2], [32, 10, 2, 4], [29, 12, 3, 2]); px('#ff3b3b', [20, 18, 2, 1], [26, 18, 2, 1]); px('#e0b04a', [23, 22, 2, 2]); }); // boynuzlar
  customSprite('dodger', 34, '#1c2238', 0.5, null, px => { px(K, [18, 19, 12, 5]); px('#3b4570', [18, 20, 12, 3]); px('#7df9ff', [20, 17, 2, 2], [26, 17, 2, 2]); px('#c92a4a', [29, 21, 5, 2], [32, 23, 3, 2]); });                                                  // yüz örtüsü, atkı
  customSprite('toxic', 62, '#c8e01e', 0.45, px => { px(K, [13, 22, 5, 11], [30, 22, 5, 11]); px('#d4e63a', [14, 23, 3, 9], [31, 23, 3, 9]); }, px => { px('#5a6b10', [19, 26, 3, 3], [25, 29, 4, 3], [22, 13, 3, 2]); px('#f4ff8a', [20, 26, 1, 1], [26, 29, 2, 1], [22, 13, 1, 1]); }); // zehir tüpleri, çıbanlar
  customSprite('necro', 33, '#3a1f66', 0.45, px => { px(K, [36, 8, 3, 30]); px('#7a5a3a', [37, 9, 1, 28]); }, px => { px(K, [17, 8, 14, 7], [16, 11, 2, 10], [30, 11, 2, 10]); px('#4a2a80', [18, 9, 12, 5], [16, 12, 1, 8], [31, 12, 1, 8]); px('#6b3fb0', [18, 9, 12, 1]); px('#8dff7a', [20, 18, 2, 2], [26, 18, 2, 2]); px(K, [34, 4, 7, 7]); px('#e8e4d4', [35, 5, 5, 4]); px(K, [36, 6, 1, 2], [38, 6, 1, 2]); }); // kukuleta, kurukafalı asa
  customSprite('butcher', 33, '#7a2a1a', 0.12, null, px => {
    px(K, [18, 25, 12, 11]); px('#d9d4c7', [19, 25, 10, 10]); px('#b8b2a2', [19, 33, 10, 2]); px('#8a1016', [20, 27, 3, 2], [25, 29, 3, 3], [21, 32, 2, 2], [27, 26]);   // önlük
    px(K, [17, 16, 14, 6]); px('#6b7078', [18, 17, 12, 4]); px('#9aa0a8', [18, 17, 12, 1]); px('#ff3b3b', [20, 18, 2, 2], [26, 18, 2, 2]);                                // demir maske
    px(K, [33, 25, 3, 9], [32, 13, 12, 13]); px('#6d4c2f', [34, 26, 1, 7]); px('#c9ced6', [33, 14, 10, 11]); px('#eef1f5', [33, 14, 10, 2]); px('#8a1016', [40, 16, 3, 9], [37, 22, 3, 3]); px(K, [41, 16, 1, 2]); // satır
  });
  customSprite('plague', 47, '#7bd12a', 0.42, px => {
    for (const [x, y, w, h] of [[9, 18, 4, 14], [6, 12, 4, 8], [35, 18, 4, 14], [38, 11, 4, 9], [12, 30, 24, 4]]) { px(K, [x - 1, y - 1, w + 2, h + 2]); px('#3f6b1f', [x, y, w, h]); px('#6fae34', [x, y, 1, h]); } // dokunaçlar
    px('#b7ff4a', [7, 13, 2, 2], [39, 13, 2, 2]);
  }, px => { px('#d6ff6b', [18, 14, 2, 2], [28, 16, 2, 2], [20, 27, 3, 3], [26, 30, 2, 2], [30, 24, 2, 2]); px('#f5ffd0', [18, 14], [20, 27], [30, 24]); px(K, [17, 6, 2, 4], [23, 4, 2, 6], [29, 6, 2, 4]); px('#8a5fc2', [17, 7, 2, 3], [23, 5, 2, 5], [29, 7, 2, 3]); });
  customSprite('ember', 29, '#ff5a14', 0.5, px => { px('#ff7a1a', [15, 8, 18, 10]); px('#ffc93c', [18, 5, 4, 8], [26, 3, 4, 9]); }, px => { px('#ffe066', [18, 9, 3, 3], [23, 7, 3, 5], [28, 9, 2, 3]); px('#ff8a1a', [16, 10, 2, 4], [30, 10, 2, 4]); px('#ffffff', [20, 18, 2, 2], [26, 18, 2, 2]); px('#ffd43b', [22, 27, 4, 5]); });
  customSprite('frost', 41, '#5fc8ff', 0.45, px => { px('#d6f3ff', [12, 20, 4, 8], [32, 20, 4, 8], [14, 16, 2, 5], [32, 16, 2, 5]); px('#8fd3f5', [15, 21, 1, 7], [32, 21, 1, 7]); }, px => { px('#e8f9ff', [17, 6, 2, 6], [20, 3, 2, 9], [24, 1, 2, 11], [28, 4, 2, 8]); px('#8fd3f5', [18, 7, 1, 5], [21, 4, 1, 8], [25, 2, 1, 10], [29, 5, 1, 7]); px('#ffffff', [20, 18, 2, 2], [26, 18, 2, 2]); });
  customSprite('subject', 37, '#8a5cff', 0.2, px => {
    px(K, [9, 7, 3, 22], [36, 7, 3, 22]); px('#5a6070', [10, 8, 1, 20], [37, 8, 1, 20]); px('#6fe3ff', [8, 4, 5, 4], [35, 4, 5, 4]); px('#ffffff', [9, 5, 2, 1], [36, 5, 2, 1]); // bobinler
  }, px => { px(K, [18, 16, 12, 5]); px('#6fe3ff', [19, 17, 10, 3]); px('#ffffff', [21, 17, 3, 1]); px(K, [22, 26, 5, 5]); px('#b46bff', [23, 27, 3, 3]); px(K, [30, 25, 6, 9]); px('#8b919c', [31, 26, 4, 7]); px('#6fe3ff', [32, 31, 2, 2]); px('#c92a2a', [18, 32, 2, 1], [27, 24, 2, 1]); });
  for (const [k, src] of [['kIdle', 'bossIdle'], ['kAttack', 'bossAttack'], ['kSkill', 'bossSkill'], ['kSummon', 'bossSummon'], ['kDeath', 'bossDeath']]) if (imgOk(IMG[src])) IMG[k] = overlayCopy(IMG[src], '#8a1230', 0.5);
  if (imgOk(IMG.env)) { IMG.envSwamp = overlayCopy(IMG.env, '#1f3f3a', 0.4); IMG.envFrost = overlayCopy(IMG.env, '#dcebf7', 0.55); IMG.envStation = overlayCopy(IMG.env, '#3a4154', 0.5); IMG.envGate = overlayCopy(IMG.env, '#4a1016', 0.55); }
  for (const k of [...Object.values(CUSTOM).map(c => c.key), 'kIdle', 'kAttack', 'kSkill', 'kSummon']) { makeTint(k, '#ffffff'); makeTint(k, '#ff2020'); makeTint(k, '#ff9a1a'); makeTint(k, '#ffd43b'); }
  for (const k of ['zpack', 'runner1', 'runner2']) makeTint(k, '#ffd43b');
}
const KING_ANIM = { idle: ['kIdle', 100, 100, 8, 4], attack: ['kAttack', 100, 100, 13, 6], skill: ['kSkill', 100, 100, 12, 6], summon: ['kSummon', 100, 100, 5, 4], death: ['kDeath', 100, 100, 18, 10] };
function customZombieSprite(z) { // zombieSprite() bunu önce dener; özel görsel yoksa null
  if (z.type === 'king' && imgOk(IMG.kIdle)) {
    const t = z.animClock || 0, dp = z.dashP; let r;
    if (z.state === 'windup') r = animRect(KING_ANIM.skill, (1 - z.timer / dp.windup) * 6);
    else if (z.state === 'dash') r = animRect(KING_ANIM.skill, 6 + (t * 14) % 4);
    else if (z.state === 'recover') r = animRect(KING_ANIM.skill, 10 + (1 - z.timer / dp.recover) * 2);
    else if (z.state === 'cast') r = animRect(z.pose === 'attack' ? KING_ANIM.attack : KING_ANIM.summon, (1 - z.timer / z.castDur) * (z.pose === 'attack' ? 13 : 5));
    else r = animRect(KING_ANIM.idle, (t * 9) % 8);
    r.ax = BOSS_FOOT[0]; r.ay = BOSS_FOOT[1]; r.top = 63; r.s = C.sprites.king; return r;
  }
  const c = CUSTOM[z.type];
  return c && imgOk(IMG[c.key]) ? { key: c.key, sx: 0, sy: 0, sw: 48, sh: 40, ax: 24, ay: 38, top: 28, s: C.sprites[z.type] } : null;
}
function customHitbox(z) { return z.type === 'king' && imgOk(IMG.kIdle) ? HB_BOSS : CUSTOM[z.type] ? HB_ZPACK[CUSTOM[z.type].cell] : null; }

/* =====================================================================
   Saldırı alanları (hazard), düşman mermileri ve ışınlar
   ===================================================================== */
const hazards = [], eshots = [], beams = [], arcs = [];
const ZONE_COL = { acid: '140,230,60', fire: '255,120,40', ice: '130,215,255', slam: '255,60,50', bolt: '190,130,255', hole: '200,40,90', meteor: '255,90,30' };
// warn: uyarı süresi, dmg: vurunca hasar, pool: sonrasında yerde kalma süresi, poolDmg: içinde durunca hasar
// owner: alanın sahibi zombi ölür ya da donarsa alan iptal olur (sıçrayan)
function addZone(o) { if (hazards.length < 90) hazards.push({ kind: 'slam', warn: 0.8, dmg: 20, pool: 0, poolDmg: 8, ...o, max: Math.max(0.01, o.warn ?? 0.8), life: o.pool || 0 }); }
function addShot(o) { if (eshots.length < 260) eshots.push({ r: 7, dmg: 12, life: 4, kind: 'acid', ...o }); }
function aimShot(x, y, ang, sp, o) { addShot({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, ...o }); }
function footDist(x, y) { return Math.hypot(player.x - x, player.y - y); }
function slowPlayer(t) { player.slowT = Math.max(player.slowT || 0, t); }

function updateHazards(dt) {
  const p = player;
  for (let i = hazards.length - 1; i >= 0; i--) {
    const h = hazards[i];
    if (h.owner && (h.owner.dead || h.owner.frozen || freezeActive())) { h.owner.leap = null; h.owner.hop = 0; hazards.splice(i, 1); continue; }
    if (h.warn > 0) { h.warn -= dt; if (h.warn > 0) continue; zoneBurst(h); if (h.life <= 0) { hazards.splice(i, 1); continue; } }
    h.life -= dt;
    if (h.life <= 0) { hazards.splice(i, 1); continue; }
    if (h.kind === 'hole') { // kara delik: oyuncuyu merkeze çeker
      const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy) || 1;
      if (d < h.r && p.dashT <= 0) { const f = 1500 * (1 - d / h.r * 0.5) * dt; p.kbx += dx / d * f; p.kby += dy / d * f; }
      if (d < 42) damagePlayer(h.poolDmg, h.x, h.y);
      if (Math.random() < 0.8) { const a = rand(0, TAU); addParticle({ kind: 1, x: h.x + Math.cos(a) * h.r, y: h.y + Math.sin(a) * h.r, vx: -Math.cos(a) * h.r * 2, vy: -Math.sin(a) * h.r * 2, life: 0.45, max: 0.45, size: 2, color: '#ff6b9a', drag: 0 }); }
      continue;
    }
    if (p.alive && footDist(h.x, h.y) < h.r) { if (h.kind === 'ice') slowPlayer(0.4); if (h.poolDmg) damagePlayer(h.poolDmg, h.x, h.y); }
    if (Math.random() < 0.12) addParticle({ kind: h.kind === 'fire' ? 5 : 3, x: h.x + rand(-h.r, h.r) * 0.7, y: h.y + rand(-h.r, h.r) * 0.6, vx: 0, vy: -40, life: 0.5, max: 0.5, size: 7, grow: 6, drag: 1, color: h.kind === 'fire' ? pick(FIRE_COLORS) : `rgb(${ZONE_COL[h.kind]})` });
  }
  for (let i = eshots.length - 1; i >= 0; i--) {
    const s = eshots[i], px = s.x, py = s.y;
    s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
    let dead = s.life <= 0 || s.x < 0 || s.y < 0 || s.x > WW || s.y > WH;
    if (!dead && !s.through && pointInObstacles(s.x, s.y + 18, 0)) dead = true;
    if (!dead && p.alive) {
      const ph = playerHitbox(p, _hp);
      if (segCircle(px, py, s.x, s.y, ph.x, ph.y, ph.r + s.r * 0.75) && p.dashT <= 0) {
        if (s.kind === 'hook') { const d = Math.hypot(s.ox - p.x, s.oy - p.y) || 1; p.kbx += (s.ox - p.x) / d * 1500; p.kby += (s.oy - p.y) / d * 1500; addText(p.x, p.y - 60, L('YAKALANDIN!', 'HOOKED!'), '#ff6b6b', 20, 0.7); }
        damagePlayer(s.dmg, px, py); if (s.kind === 'ice') slowPlayer(1.2); dead = true;
      }
    }
    if (dead) {
      if (s.pool) addZone({ x: s.x, y: s.y + 16, r: s.pool, kind: s.kind, warn: 0, dmg: 0, pool: 2.6, poolDmg: 6 });
      for (let k = 0; k < 3; k++) addParticle({ kind: 1, x: s.x, y: s.y, vx: rand(-120, 120), vy: rand(-120, 120), life: 0.2, max: 0.2, size: 2, color: `rgb(${ZONE_COL[s.kind] || '200,206,214'})`, drag: 4 });
      eshots[i] = eshots[eshots.length - 1]; eshots.pop();
    }
  }
  for (let i = beams.length - 1; i >= 0; i--) {
    const b = beams[i];
    if (b.z.dead) { beams.splice(i, 1); continue; }
    if (b.warn > 0) { b.warn -= dt; if (b.warn <= 0) { Sound.synth('beam'); shake = Math.max(shake, 8); } continue; }
    b.life -= dt; b.ang += b.rot * dt;
    if (b.life <= 0) { beams.splice(i, 1); continue; }
    const o = zombieHitbox(b.z, _hz), ph = playerHitbox(p, _hp);
    if (p.alive) for (let k = 0; k < b.n; k++) {
      const a = b.ang + k * TAU / b.n, ex = o.x + Math.cos(a) * b.len, ey = o.y + Math.sin(a) * b.len;
      if (segCircle(o.x, o.y, ex, ey, ph.x, ph.y, ph.r + b.w / 2)) { damagePlayer(b.dmg, o.x, o.y); break; }
    }
  }
  for (let i = arcs.length - 1; i >= 0; i--) if ((arcs[i].life -= dt) <= 0) arcs.splice(i, 1);
}
function zoneBurst(h) {
  const p = player, c = ZONE_COL[h.kind];
  if (h.kind === 'hole') { Sound.synth('summon'); return; }
  if (h.dmg > 0) {
    if (p.alive && footDist(h.x, h.y) < h.r + 6) { damagePlayer(h.dmg, h.x, h.y); if (h.kind === 'ice') slowPlayer(1.6); }
    addParticle({ kind: 2, x: h.x, y: h.y, vx: 0, vy: 0, life: 0.3, max: 0.3, size: h.r * 0.3, grow: h.r * 3, color: `rgb(${c})`, drag: 0 });
    for (let k = 0; k < 10; k++) { const a = rand(0, TAU); addParticle({ kind: h.kind === 'slam' ? 3 : 5, x: h.x + Math.cos(a) * h.r * 0.5, y: h.y + Math.sin(a) * h.r * 0.4, vx: Math.cos(a) * 160, vy: Math.sin(a) * 110 - 30, life: 0.5, max: 0.5, size: 12, grow: 24, drag: 3, color: h.kind === 'slam' ? '#8a7f6a' : c }); }
    shake = Math.max(shake, h.kind === 'slam' || h.kind === 'meteor' ? 10 : 4);
    if (h.kind === 'meteor') { Sound.synth('explosion', 'kill'); addLight(h.x, h.y, h.r * 3, 0.3); } else if (h.kind === 'bolt') { Sound.synth('zap'); arcs.push({ pts: zigzag(h.x + rand(-60, 60), h.y - 520, h.x, h.y), life: 0.18, max: 0.18, col: '#d0b3ff', w: 4 }); } else Sound.synth('explosion', 'kill');
  }
}
function zigzag(x0, y0, x1, y1) { // şimşek yolu
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.ceil(d / 28)), nx = -(y1 - y0) / (d || 1), ny = (x1 - x0) / (d || 1), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, o = i === 0 || i === n ? 0 : rand(-12, 12); pts.push([x0 + (x1 - x0) * t + nx * o, y0 + (y1 - y0) * t + ny * o]); }
  return pts;
}
function clearHazards() { hazards.length = eshots.length = beams.length = arcs.length = 0; }

function drawHazards() { // zemine çizilir
  for (const h of hazards) {
    if (!inView(h.x, h.y, h.r + 20)) continue;
    const c = ZONE_COL[h.kind];
    if (h.warn > 0) {
      const k = 1 - h.warn / h.max;
      ctx.fillStyle = `rgba(${c},0.16)`; circle(h.x, h.y, h.r); ctx.fillStyle = `rgba(${c},0.3)`; circle(h.x, h.y, h.r * k);
      ctx.strokeStyle = `rgba(${c},0.95)`; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    } else if (h.kind === 'hole') {
      const t = performance.now() / 300;
      ctx.fillStyle = 'rgba(12,2,10,0.55)'; circle(h.x, h.y, h.r * 0.55); ctx.fillStyle = '#08020a'; circle(h.x, h.y, 42);
      ctx.strokeStyle = `rgba(${c},0.6)`; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(h.x, h.y, 50 + i * h.r * 0.2, -t + i, -t + i + 2.2); ctx.stroke(); }
    } else {
      const a = Math.min(1, h.life * 1.5);
      ctx.fillStyle = `rgba(${c},${0.32 * a})`; circle(h.x, h.y, h.r); ctx.fillStyle = `rgba(${c},${0.3 * a})`; circle(h.x + Math.sin(h.x) * 6, h.y, h.r * 0.66);
      ctx.strokeStyle = `rgba(${c},${0.7 * a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, TAU); ctx.stroke();
    }
  }
}
function drawEnemyShots() { // karartmanın üstüne çizilir
  for (const b of beams) {
    const o = zombieHitbox(b.z, _hz), warm = b.warn > 0;
    ctx.lineCap = 'round';
    for (let k = 0; k < b.n; k++) {
      const a = b.ang + k * TAU / b.n, ex = o.x + Math.cos(a) * b.len, ey = o.y + Math.sin(a) * b.len;
      if (warm) { ctx.strokeStyle = `rgba(${b.col},0.55)`; ctx.lineWidth = 3; ctx.setLineDash([16, 12]); line(o.x, o.y, ex, ey); ctx.setLineDash([]); }
      else { ctx.strokeStyle = `rgba(${b.col},0.35)`; ctx.lineWidth = b.w * 1.8; line(o.x, o.y, ex, ey); ctx.strokeStyle = `rgba(${b.col},0.9)`; ctx.lineWidth = b.w; line(o.x, o.y, ex, ey); ctx.strokeStyle = '#fff'; ctx.lineWidth = b.w * 0.4; line(o.x, o.y, ex, ey); }
    }
  }
  for (const s of eshots) {
    if (!inView(s.x, s.y, 40)) continue;
    if (s.kind === 'hook') { ctx.strokeStyle = '#15121a'; ctx.lineWidth = 6; line(s.ox, s.oy, s.x, s.y); ctx.strokeStyle = '#9aa0a8'; ctx.lineWidth = 3; ctx.setLineDash([7, 5]); line(s.ox, s.oy, s.x, s.y); ctx.setLineDash([]); ctx.fillStyle = '#15121a'; circle(s.x, s.y, 10); ctx.fillStyle = '#d0d4da'; circle(s.x, s.y, 7); continue; }
    const c = ZONE_COL[s.kind];
    ctx.drawImage(glowSprite(c), s.x - s.r * 2.6, s.y - s.r * 2.6, s.r * 5.2, s.r * 5.2);
    ctx.fillStyle = '#15121a'; circle(s.x, s.y, s.r); ctx.fillStyle = `rgb(${c})`; circle(s.x, s.y, s.r - 2); ctx.fillStyle = '#fff'; circle(s.x - s.r * 0.25, s.y - s.r * 0.25, s.r * 0.3);
  }
  for (const a of arcs) { ctx.globalAlpha = a.life / a.max; for (const [col, w] of [[a.col, a.w * 2.2], ['#ffffff', a.w * 0.8]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); a.pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); } }
  ctx.globalAlpha = 1;
}

/* =====================================================================
   Yeni zombi davranışları
   ===================================================================== */
const freezeActive = () => (player.buffs && player.buffs.freeze > 0);
// Her zombinin ortak durumu: yanma, donma. true dönerse o karede hareket etmez.
function zombieStatus(z, dt) {
  if (z.burnT > 0) {
    z.burnT -= dt; z.hp -= z.burnDps * dt; z.sinceHit = 0;
    if (Math.random() < dt * 9) addParticle({ kind: 5, x: z.x + rand(-8, 8), y: z.y - rand(8, 40), vx: 0, vy: -50, life: 0.35, max: 0.35, size: 9, grow: -8, drag: 1, color: pick(FIRE_COLORS) });
    if (z.hp <= 0) { killZombie(z); return true; }
  }
  z.slowT -= dt; z.haste -= dt; mutationTick(z, dt); // js/balance.js
  if (freezeActive() && !z.boss) { z.vx = z.vy = 0; return true; }
  return false;
}
function zombieSpeedMul(z) { return (z.slowT > 0 ? (z.boss ? 0.85 : 0.6) : 1) * (z.haste > 0 ? 1.45 : 1) * (z.mut === 'frenzied' && z.hp < z.maxHp * 0.5 ? FRENZY_SPEED : 1) * (z.boss && freezeActive() ? 0.5 : 1); }
function keepAway(z, dist) { // menzilli türler: mesafesini korur
  const dx = player.x - z.x, dy = player.y - z.y, d = Math.hypot(dx, dy) || 1;
  if (d > dist * 1.15 || !z.direct) return null;
  const s = z.speed * zombieSpeedMul(z) * (d < dist * 0.75 ? -0.75 : 0), side = (z.id % 2 ? 1 : -1) * z.speed * 0.45;
  return { vx: dx / d * s - dy / d * side, vy: dy / d * s + dx / d * side };
}
// Özel hareket: {vx,vy} dönerse zombi o hızla gider, null ise normal kovalama
function zombieBrain(z, dt) {
  const T = C.zombies[z.type], p = player, dx = p.x - z.x, dy = p.y - z.y, d = Math.hypot(dx, dy) || 1;
  if (T.keep) { z.think -= dt; if (z.think <= 0) think(z); } // mesafe koruyanlar da görüş kontrolü yapar
  if (z.boss) return bossBrain(z, dt, dx, dy, d);
  switch (z.type) {
    case 'spitter':
      z.cd = (z.cd ?? rand(0.6, 2)) - dt;
      if (z.cd <= 0 && p.alive && d < T.range && navLOS(z.x, z.y, p.x, p.y)) {
        z.cd = T.cooldown * rand(0.85, 1.2) * z.cdMul; const h = zombieHitbox(z, _hz), ph = playerHitbox(p, _hp);
        aimShot(h.x, h.y, Math.atan2(ph.y - h.y, ph.x - h.x), T.shotSpeed, { dmg: T.shotDamage * z.dmgMul, life: 1.8, r: 8 }); Sound.synth('spit');
      }
      return keepAway(z, T.keep);
    case 'screamer':
      z.cd = (z.cd ?? rand(1.5, 4)) - dt;
      if (z.cd <= 0 && d < 700) {
        z.cd = T.cooldown * z.cdMul; Sound.synth('scream');
        addParticle({ kind: 2, x: z.x, y: z.y - 24, vx: 0, vy: 0, life: 0.6, max: 0.6, size: 10, grow: T.range * 1.6, color: '#c77dff', drag: 0 });
        for (const o of zombies) if (!o.dead && !o.boss && o !== z && Math.hypot(o.x - z.x, o.y - z.y) < T.range) { o.haste = T.haste; o.hp = Math.min(o.maxHp, o.hp + o.maxHp * 0.12); }
      }
      return keepAway(z, T.keep);
    case 'bomber':
      if (z.fuse > 0) { z.fuse -= dt; z.hitFlash = Math.floor(z.fuse * 20) % 2 ? 0.05 : 0; if (z.fuse <= 0) killZombie(z); return { vx: dx / d * 40, vy: dy / d * 40 }; }
      if (d < 72 && p.alive) { z.fuse = T.fuse; Sound.synth('fuse'); }
      return null;
    case 'leaper': return leaperBrain(z, T, dt, dx, dy, d);
    case 'charger': {
      const move = dashStates(z, dt, dx, dy, d); if (move) return z.state === 'recover' ? { vx: 0, vy: 0 } : move; // sersemken durur
      z.cd = (z.cd ?? rand(0.8, 2.5)) - dt;
      if (z.cd <= 0 && p.alive && d < T.range && d > T.minRange && navLOS(z.x, z.y, p.x, p.y)) { z.cd = T.cooldown * rand(0.85, 1.2) * z.cdMul; bossDash(z, dx, dy, d, { windup: T.windup, speed: T.dashSpeed, dur: T.dashTime, recover: T.daze }); }
      return null;
    }
    case 'dodger': {
      z.cd = (z.cd ?? rand(0.2, 1)) - dt;
      if (z.dodgeT > 0) {
        z.dodgeT -= dt;
        if (Math.random() < 0.6) addParticle({ kind: 3, x: z.x, y: z.y - 20, vx: 0, vy: 0, life: 0.25, max: 0.25, size: 12, grow: -20, color: '#3b4570', drag: 2 });
        return { vx: -dy / d * T.dodgeSpeed * z.dodgeDir + dx / d * 60, vy: dx / d * T.dodgeSpeed * z.dodgeDir + dy / d * 60 };
      }
      if (z.cd <= 0 && p.alive && d < T.range && d > T.minRange) { // nişan üstündeyse yana kaçar
        const off = lerpAngle(0, Math.atan2(-dy, -dx) - p.angle, 1);
        if (Math.abs(off) < 0.14) { z.cd = T.cooldown * rand(0.8, 1.3) * z.cdMul; z.dodgeT = T.dodgeTime; z.dodgeDir = Math.random() < 0.5 ? 1 : -1; }
      }
      return null;
    }
    case 'necro':
      if (z.raiseT > 0) {
        z.raiseT -= dt; z.face = dx > 0 ? 1 : -1;
        if (Math.random() < 0.5) addParticle({ kind: 5, x: z.x + rand(-26, 26), y: z.y - rand(0, 60), vx: 0, vy: -60, life: 0.4, max: 0.4, size: 8, grow: -8, drag: 1, color: '141,255,122' }); // tür 5: 'r,g,b'
        if (z.raiseT <= 0) summonAround(z, 'crawler', T.raise, 64);
        return { vx: 0, vy: 0 };
      }
      z.cd = (z.cd ?? rand(1.5, 3.5)) - dt; z.casts ??= T.casts;
      if (z.cd <= 0 && z.casts > 0 && p.alive && d < T.range && zombies.filter(o => o.type === 'crawler' && !o.dead).length < T.brood) { z.cd = T.cooldown * rand(0.85, 1.2) * z.cdMul; z.casts--; z.raiseT = T.cast; Sound.synth('summon'); }
      return keepAway(z, T.keep);
  }
  return null;
}
const passesWalls = z => z.type === 'ghost' || z.hop > 0;
function leaperBrain(z, T, dt, dx, dy, d) { // çömelir, ineceği yeri işaretler, oraya sıçrar
  const p = player, l = z.leap;
  if (l) {
    l.t += dt;
    if (l.t < T.crouch) { z.face = l.x > z.x ? 1 : -1; return { vx: 0, vy: 0 }; }
    const left = T.crouch + T.air - l.t;
    if (left <= 0) { z.leap = null; z.hop = 0; z.x = l.x; z.y = l.y; return { vx: 0, vy: 0 }; }
    z.hop = Math.max(0.1, Math.sin((1 - left / T.air) * Math.PI) * 90);
    return { vx: (l.x - z.x) / Math.max(left, dt), vy: (l.y - z.y) / Math.max(left, dt) };
  }
  z.cd = (z.cd ?? rand(0.5, 2.5)) - dt;
  if (z.cd <= 0 && p.alive && d < T.range && d > T.minRange && hazards.length < 90) {
    const to = lead(0.4); z.cd = 0.4;
    if (!pointInObstacles(to.x, to.y, z.r + 4)) {
      z.cd = T.cooldown * rand(0.85, 1.25) * z.cdMul; z.leap = { t: 0, x: to.x, y: to.y }; Sound.synth('swing');
      addZone({ x: to.x, y: to.y, r: T.landR, kind: 'slam', warn: T.crouch + T.air, dmg: T.landDamage * z.dmgMul, owner: z });
      return { vx: 0, vy: 0 };
    }
  }
  return null;
}
// Kalkan: önden gelen hafif mermileri keser
function shieldBlocks(z, dirx, diry, kb) {
  if (z.type !== 'shield' || kb >= C.zombies.shield.breakKb || (dirx === 0 && diry === 0)) return false;
  return dirx * Math.cos(z.angle) + diry * Math.sin(z.angle) < -0.25;
}
// Ölünce olanlar (altın, öfke ve başarımlar arsenal.js'te)
function zombieDeath(z) {
  if (z.type === 'bomber') { const T = C.zombies.bomber; queueExplosion(z.x, z.y - 14, { radius: T.blast, damage: T.blastDamage, type: 'rocket', shake: 9, kb: 5, playerDamage: T.playerDamage * z.dmgMul }, 0.02); }
  if (z.type === 'toxic') { const T = C.zombies.toxic; addZone({ x: z.x, y: z.y, r: T.poolR, kind: 'acid', warn: 0.4, dmg: 0, pool: T.pool, poolDmg: T.poolDamage * z.dmgMul }); Sound.synth('spit'); }
  if (z.type === 'splitter') for (let i = 0; i < C.zombies.splitter.pieces; i++) { const c = spawnZombie('crawler', clamp(z.x + rand(-22, 22), 20, WW - 20), clamp(z.y + rand(-22, 22), 20, WH - 20)); c.kbx = rand(-260, 260); c.kby = rand(-260, 260); }
}

/* =====================================================================
   Boss yapay zekâsı. Ortak durumlar: chase | windup > dash > recover | cast
   ===================================================================== */
function bossDash(z, dx, dy, d, o) { z.state = 'windup'; z.dashP = { windup: 0.7, speed: 620, dur: 0.55, recover: 0.7, ...o }; z.timer = z.dashP.windup; z.dirX = dx / d; z.dirY = dy / d; Sound.play('dash', 0.2); }
function bossCast(z, time, fn, pose) { z.state = 'cast'; z.timer = z.castDur = time; z.castFn = fn; z.pose = pose; }
function summonAround(z, type, n, dist = 100) {
  for (let i = 0; i < n; i++) { const a = i / n * TAU + rand(-0.3, 0.3), x = clamp(z.x + Math.cos(a) * dist, 40, WW - 40), y = clamp(z.y + Math.sin(a) * dist * 0.75, 40, WH - 40); if (!pointInObstacles(x, y, 14) && zombies.length < C.waves.maxAlive) spawnZombie(type, x, y); }
  Sound.synth('summon');
}
function shotRing(z, n, sp, o, off = 0) { const h = zombieHitbox(z, _hz); for (let i = 0; i < n; i++) aimShot(h.x, h.y, off + i / n * TAU, sp, { life: 3.2, ...o }); }
function shotFan(z, n, spread, sp, o) { const h = zombieHitbox(z, _hz), ph = playerHitbox(player, _hp), a = Math.atan2(ph.y - h.y, ph.x - h.x), x = h.x, y = h.y; for (let i = 0; i < n; i++) aimShot(x, y, a + (n > 1 ? i / (n - 1) - 0.5 : 0) * spread, sp, { life: 2.8, ...o }); }
function lead(t) { return { x: clamp(player.x + player.vx * t, 30, WW - 30), y: clamp(player.y + player.vy * t, 30, WH - 30) }; } // oyuncunun gideceği yer
function addBeam(z, o) { const h = zombieHitbox(z, _hz), ph = playerHitbox(player, _hp); beams.push({ z, ang: Math.atan2(ph.y - h.y, ph.x - h.x) - Math.sign(o.rot) * 0.7, n: 1, rot: 0.8, warn: 0.9, life: 2.4, w: 18, len: 900, dmg: 20, col: '110,227,255', ...o }); }

// Atılma durumları (boss'lar ve boğa): uyarı -> atılma -> toparlanma. Atılmıyorsa null
function dashStates(z, dt, dx, dy, d) {
  const P = z.dashP;
  switch (z.state) {
    case 'windup':
      z.timer -= dt;
      if (z.timer > 0.22) { z.dirX = dx / d; z.dirY = dy / d; }
      z.angle = Math.atan2(z.dirY, z.dirX); z.face = z.dirX > 0 ? 1 : -1;
      if (z.timer <= 0) { z.state = 'dash'; z.timer = P.dur; shake = Math.max(shake, 5); }
      return { vx: 0, vy: 0 };
    case 'dash':
      z.timer -= dt; z.trailT = (z.trailT || 0) - dt;
      if (P.trail && z.trailT <= 0) { z.trailT = 0.07; addZone({ x: z.x, y: z.y, r: 34, kind: P.trail, warn: 0, dmg: 0, pool: 3, poolDmg: 9 }); }
      if (z.timer <= 0) { if ((P.again || 0) > 0) { z.dashP = { ...P, windup: 0.42, again: P.again - 1 }; z.state = 'windup'; z.timer = 0.42; } else { z.state = 'recover'; z.timer = P.recover; } }
      return { vx: z.dirX * P.speed, vy: z.dirY * P.speed };
    case 'recover': z.timer -= dt; if (z.timer <= 0) z.state = 'chase'; return { vx: dx / d * z.speed * 0.3, vy: dy / d * z.speed * 0.3 };
  }
  return null;
}
function bossBrain(z, dt, dx, dy, d) {
  const p = player;
  if (!z.enraged && z.hp < z.maxHp * 0.5) { z.enraged = true; showBanner(bossName(z.type) + L(' ÖFKELENDİ!', ' IS ENRAGED!'), L('Daha hızlı ve daha sık saldırıyor', 'Attacks are faster and more frequent'), 1.8, '#ff6b6b'); }
  const rage = z.enraged ? 0.68 : 1, move = dashStates(z, dt, dx, dy, d);
  if (move) return move;
  if (z.state === 'cast') { z.timer -= dt; z.face = dx > 0 ? 1 : -1; if (z.timer <= 0) { z.state = 'chase'; const f = z.castFn; z.castFn = null; if (f && p.alive) f(); } return { vx: 0, vy: 0 }; }
  z.atk = (z.atk ?? 1.6) - dt;
  if (p.alive && z.atk <= 0 && d < 1000) z.atk = BOSS_AI[z.type](z, dx, dy, d) * rage;
  return C.zombies[z.type].keep ? keepAway(z, C.zombies[z.type].keep) : null;
}
// Her fonksiyon bir saldırı seçer ve sonraki saldırıya kadar bekleme süresini döndürür
const BOSS_AI = {
  butcher(z, dx, dy, d) {
    if (d < 170) { // yere satır
      bossCast(z, 0.75, () => { shake = Math.max(shake, 14); if (z.enraged) shotRing(z, 10, 300, { kind: 'slam', dmg: 12 }); }, 'attack');
      addZone({ x: z.x, y: z.y, r: 165, kind: 'slam', warn: 0.75, dmg: 30 }); return 2;
    }
    if (d < 620 && Math.random() < 0.5) { // kanca
      bossCast(z, 0.55, () => { const h = zombieHitbox(z, _hz), ph = playerHitbox(player, _hp); aimShot(h.x, h.y, Math.atan2(ph.y - h.y, ph.x - h.x), 820, { kind: 'hook', r: 12, dmg: 14, life: 0.8, ox: h.x, oy: h.y }); Sound.synth('swing'); }); return 1.7;
    }
    bossDash(z, dx, dy, d, { speed: 640, again: z.enraged ? 1 : 0 }); return 2.4;
  },
  plague(z, dx, dy, d) {
    const r = Math.random(), brood = zombies.filter(o => o.type === 'crawler' && !o.dead).length;
    if (r < 0.28 && brood < 14) { bossCast(z, 0.7, () => summonAround(z, 'crawler', z.enraged ? 8 : 5)); return 2.6; }
    if (r < 0.62) { // asit topları: oyuncunun önüne düşer ve gölet bırakır
      const n = z.enraged ? 6 : 4; for (let i = 0; i < n; i++) { const t = lead(0.5); addZone({ x: t.x + (i ? rand(-170, 170) : 0), y: t.y + (i ? rand(-150, 150) : 0), r: 72, kind: 'acid', warn: 0.95 + i * 0.12, dmg: 18, pool: 4.5, poolDmg: 8 }); }
      bossCast(z, 0.5, null); Sound.synth('spit'); return 2.4;
    }
    bossCast(z, 0.45, () => { shotFan(z, z.enraged ? 11 : 7, 1.1, 340, { dmg: 12, r: 8 }); Sound.synth('spit'); }); return 1.7;
  },
  ember(z, dx, dy, d) {
    if (d < 560 && Math.random() < 0.5) { bossDash(z, dx, dy, d, { speed: 700, dur: 0.5, trail: 'fire', again: z.enraged ? 1 : 0 }); return 2.2; }
    if (Math.random() < 0.5) { bossCast(z, 0.4, () => { shotFan(z, z.enraged ? 7 : 3, z.enraged ? 0.9 : 0.4, 420, { kind: 'fire', dmg: 15, r: 9, pool: 36 }); Sound.synth('flame'); }); return 1.6; }
    for (let i = 0; i < 3; i++) { const t = lead(0.4 + i * 0.35); addZone({ x: t.x, y: t.y, r: 80, kind: 'meteor', warn: 0.8 + i * 0.3, dmg: 24 }); } return 2.6;
  },
  frost(z, dx, dy) {
    const r = Math.random();
    if (r < 0.4) { const off = rand(0, 1); bossCast(z, 0.55, () => { shotRing(z, z.enraged ? 22 : 16, 250, { kind: 'ice', dmg: 12, r: 7 }, off); Sound.synth('ice'); }); return 2; }
    if (r < 0.72) { const t = lead(0.45); addZone({ x: t.x, y: t.y, r: 130, kind: 'ice', warn: 1, dmg: 16, pool: 5, poolDmg: 0 }); return 1.8; }
    const a = Math.atan2(dy, dx), n = z.enraged ? 9 : 6; // buz dikenleri: düz bir hat boyunca sırayla
    for (let i = 1; i <= n; i++) addZone({ x: z.x + Math.cos(a) * i * 85, y: z.y + Math.sin(a) * i * 85, r: 48, kind: 'ice', warn: 0.45 + i * 0.1, dmg: 20 }); return 2;
  },
  subject(z, dx, dy, d) {
    const r = Math.random();
    if (z.enraged && !z.over) { z.over = true; bossCast(z, 1, () => { for (let k = 0; k < 3; k++) shotRing(z, 18, 200 + k * 70, { kind: 'bolt', dmg: 13 }, k * 0.17); }); return 2; }
    if (r < 0.3 && !beams.length) { addBeam(z, { rot: (Math.random() < 0.5 ? -1 : 1) * (z.enraged ? 1 : 0.75), n: z.enraged ? 2 : 1, dmg: 24 }); return z.enraged ? 2.6 : 3.4; }
    if (r < 0.55) { for (let i = 0; i < (z.enraged ? 9 : 6); i++) { const t = lead(0.3); addZone({ x: t.x + (i ? rand(-260, 260) : 0), y: t.y + (i ? rand(-220, 220) : 0), r: 62, kind: 'bolt', warn: 0.7 + i * 0.09, dmg: 22 }); } return 2.2; }
    if (r < 0.75) { // ışınlanma + mermi halkası
      bossCast(z, 0.35, () => {
        for (let k = 0; k < 20; k++) { const a = rand(0, TAU), nx = clamp(player.x + Math.cos(a) * 300, 80, WW - 80), ny = clamp(player.y + Math.sin(a) * 260, 80, WH - 80); if (pointInObstacles(nx, ny, z.r)) continue; arcs.push({ pts: zigzag(z.x, z.y - 40, nx, ny - 40), life: 0.35, max: 0.35, col: '#b46bff', w: 5 }); z.x = nx; z.y = ny; break; }
        shotRing(z, 14, 270, { kind: 'bolt', dmg: 13 }); Sound.synth('zap');
      }); return 1.8;
    }
    if (r < 0.87 && zombies.length < 40) { bossCast(z, 0.6, () => summonAround(z, 'bomber', 3, 130)); return 2.4; }
    bossCast(z, 0.3, () => { shotFan(z, 5, 0.5, 520, { kind: 'bolt', dmg: 14 }); Sound.synth('zap'); }); return 1.1;
  },
  king(z, dx, dy, d) {
    const f = z.hp / z.maxHp, phase = f < 0.33 ? 3 : f < 0.66 ? 2 : 1, r = Math.random();
    if (phase !== (z.phase || 1)) { // evre geçişi
      z.phase = phase; shake = 18; storyRadio('king', phase);
      showBanner(L('EVRE ', 'PHASE ') + phase, phase === 2 ? L('Kapı genişliyor', 'The Gate is widening') : L('Kapı açılıyor!', 'The Gate is opening!'), 1.8, '#ff6b9a');
      bossCast(z, 0.9, () => { shotRing(z, 26, 260, { kind: 'hole', dmg: 15 }); if (phase === 3) addZone({ x: z.x, y: z.y, r: 420, kind: 'hole', warn: 0.6, dmg: 0, pool: 5, poolDmg: 14 }); }, 'summon'); return 2;
    }
    if (d < 190 && r < 0.6) { bossCast(z, 0.7, () => { shake = Math.max(shake, 14); Sound.synth('swing'); shotFan(z, 7, 1.4, 380, { kind: 'hole', dmg: 14 }); }, 'attack'); addZone({ x: z.x + Math.sign(dx) * 60, y: z.y, r: 175, kind: 'slam', warn: 0.7, dmg: 34 }); return 1.6; }
    if (r < 0.28) { const n = 5 + phase * 3; for (let i = 0; i < n; i++) { const t = lead(0.35); addZone({ x: t.x + (i % 4 ? rand(-320, 320) : 0), y: t.y + (i % 4 ? rand(-260, 260) : 0), r: 78, kind: 'meteor', warn: 0.75 + i * 0.13, dmg: 26, pool: phase > 1 ? 2.2 : 0, poolDmg: 8 }); } return 2.4; }
    if (r < 0.5) { bossDash(z, dx, dy, d, { speed: 760, dur: 0.5, again: phase - 1, trail: phase > 1 ? 'fire' : null }); return 2; }
    if (r < 0.66 && phase > 1 && !beams.length) { addBeam(z, { rot: (Math.random() < 0.5 ? -1 : 1) * 0.62, n: phase === 3 ? 4 : 2, warn: 1.1, life: 3.4, dmg: 26, w: 20, col: '255,70,110', len: 1000 }); return 3.2; }
    if (r < 0.8 && zombies.length < 45) { bossCast(z, 0.7, () => summonAround(z, phase === 3 ? 'ghost' : 'minion', 4 + phase, 130), 'summon'); return 2.4; }
    if (r < 0.88 && phase === 3) { const t = lead(0); addZone({ x: t.x + rand(-160, 160), y: t.y + rand(-160, 160), r: 360, kind: 'hole', warn: 0.9, dmg: 0, pool: 3.6, poolDmg: 14 }); return 2; }
    const n = 3; bossCast(z, 0.45, () => { for (let k = 0; k < n; k++) shotRing(z, 9 + phase * 3, 190 + k * 60, { kind: 'hole', dmg: 14 }, z.animClock + k * 0.22); }, 'summon'); return 1.9; // sarmal
  },
};
// İkizlerden biri ölünce diğeri öfkelenir
function twinDeath(z) {
  const other = zombies.find(o => !o.dead && ((z.type === 'ember' && o.type === 'frost') || (z.type === 'frost' && o.type === 'ember')));
  if (!other) return;
  other.hp = Math.min(other.maxHp, other.hp + other.maxHp * 0.2); if (!other.enraged) other.enraged = true;
  showBanner(bossName(other.type) + L(' ÖFKELENDİ!', ' IS ENRAGED!'), L('Kardeşinin gücünü emdi', 'It absorbed its twin\'s power'), 2, '#ff6b6b');
}

/* ---------- Sprite üstü ayrıntılar: kalkan, seçkin halesi, boss auraları ---------- */
function drawZombieBack(z) { // sprite'tan önce
  if (z.elite) { const s = z.r * 5; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45 + 0.15 * Math.sin(performance.now() / 160 + z.id); ctx.drawImage(glowSprite('255,212,59'), z.x - s / 2, z.y - 24 - s / 2, s, s); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
  if (z.mut) { // ayaklarının altında renkli halka: çimende parıltıdan daha iyi seçilir
    ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r * 1.7, z.r * 0.75, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = `rgb(${MUTATIONS[z.mut].glow})`; ctx.lineWidth = 3; ctx.stroke();
    const s = z.r * 5.5, hot = z.mut === 'frenzied' && z.hp < z.maxHp * 0.5; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = hot ? 0.9 : 0.5; ctx.drawImage(glowSprite(MUTATIONS[z.mut].glow), z.x - s / 2, z.y - 24 - s / 2, s, s); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  }
  const aura = { ember: '255,120,40', frost: '120,210,255', subject: '150,100,255', king: '255,40,90', plague: '140,230,60' }[z.type];
  if (aura) { const s = z.r * (z.type === 'king' ? 9 : 6.5) * (1 + 0.06 * Math.sin(performance.now() / 200)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5; ctx.drawImage(glowSprite(aura), z.x - s / 2, z.y - z.r * 1.8 - s / 2, s, s); ctx.restore(); }
}
function drawZombieFront(z) {
  if (z.type === 'shield') {
    const h = zombieHitbox(z, _hb2), a = z.angle, w = 9 + 13 * Math.abs(Math.sin(a)), x = Math.round(h.x + Math.cos(a) * 21), y = Math.round(h.y + Math.sin(a) * 10 - 16);
    ctx.fillStyle = '#15121a'; ctx.fillRect(x - w / 2 - 2, y - 2, w + 4, 40); ctx.fillStyle = '#4a6285'; ctx.fillRect(x - w / 2, y, w, 36);
    ctx.fillStyle = '#7f9cc4'; ctx.fillRect(x - w / 2, y, w, 4); ctx.fillStyle = 'rgba(190,225,255,0.75)'; ctx.fillRect(x - w / 2 + 3, y + 8, Math.max(2, w - 6), 7);
  }
  if (z.haste > 0 && !z.boss) { ctx.fillStyle = '#c77dff'; const t = performance.now() / 120; for (let i = 0; i < 2; i++) ctx.fillRect(z.x - 8 + i * 12, z.y - 74 - ((t + i * 3) % 6), 4, 4); }
  if (z.type === 'charger' && z.state === 'recover') { const t = performance.now() / 220; ctx.fillStyle = '#ffd43b'; for (let i = 0; i < 3; i++) ctx.fillRect(z.x + Math.cos(t + i * TAU / 3) * 18 - 2, z.y - 74 + Math.sin(t + i * TAU / 3) * 6 - 2, 5, 5); } // sersem yıldızları
  if (state !== 'playing') return; // duraklatınca efekt birikmesin
  if (z.type === 'subject' && arcs.length < 40 && Math.random() < 0.25) { const s = C.sprites.subject; arcs.push({ pts: zigzag(z.x - 14 * s, z.y - 32 * s, z.x + 14 * s, z.y - 32 * s), life: 0.08, max: 0.08, col: '#6fe3ff', w: 2 }); }
  if (z.type === 'ember' && Math.random() < 0.4) addParticle({ kind: 5, x: z.x + rand(-25, 25), y: z.y - rand(50, 150), vx: 0, vy: -70, life: 0.4, max: 0.4, size: 12, grow: -10, drag: 1, color: pick(FIRE_COLORS) });
}

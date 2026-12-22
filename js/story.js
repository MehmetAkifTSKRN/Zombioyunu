'use strict';
/* =====================================================================
   Hikâye: bölümler, ara sahneler, telsiz mesajları, sonlar, kayıt noktaları
   ve başarımlar. Konuşma satırı: [kim, türkçe, english]
   ===================================================================== */
const CAST = {
  deniz:  { tr: 'KORUCU DENİZ', en: 'RANGER DENIZ', col: '#8fe35f' },
  elif:   { tr: 'DR. ELİF (telsiz)', en: 'DR. ELIF (radio)', col: '#6fe3ff', cell: 47 },
  voice:  { tr: 'SES', en: 'THE VOICE', col: '#ff4d6d' },
  butcher: { tr: 'KASAP', en: 'THE BUTCHER', col: '#ff922b' }, plague: { tr: 'VEBA ANA', en: 'PLAGUE MOTHER', col: '#a9e34b' },
  ember:  { tr: 'KÖZ', en: 'EMBER', col: '#ff922b' }, frost: { tr: 'AYAZ', en: 'FROST', col: '#99e9f2' },
  subject: { tr: 'DENEK-13', en: 'SUBJECT 13', col: '#b197fc' }, reaper: { tr: 'AZRAİL', en: 'THE REAPER', col: '#dee2e6' },
  king:   { tr: 'KAPININ EFENDİSİ', en: 'LORD OF THE GATE', col: '#ff4d6d' }, narr: { tr: '', en: '', col: '#ced4da' },
};
const CHAPTERS = [ // tempo düşmesin: bölüm başına en fazla üç kısa satır
  { biome: 'forest', tr: 'Sessiz Köy', en: 'The Silent Village', lines: [
    ['narr', 'Karaorman, 03.12. Güneş üç gündür doğmuyor. Mezarlık boş.', 'Blackwood, 3:12 a.m. The sun has not risen for three days. The graveyard is empty.'],
    ['elif', 'Korucu Deniz? Ben Dr. Elif, ormanın altındaki Şafak İstasyonu\'ndayım. Burada bir Kapı açtık. Onu Bekçiler ayakta tutuyor.', 'Ranger Deniz? This is Dr. Elif, in Dawn Station under the forest. We opened a Gate down here. Its Wardens hold it in place.'],
    ['elif', 'Hepsini öldür, gece bitsin. İlki köy meydanında. Eskiden kasaptı.', 'Kill them all and the night will end. The first is in the village square. He used to be the butcher.']] },
  { biome: 'swamp', tr: 'Çürüyen Bataklık', en: 'The Rotting Swamp', lines: [
    ['deniz', 'Kasap Rıza düştü. Ölürken tek bir şey söyledi: "Kilitler..."', 'Butcher Rıza is down. He said one word as he died: "Locks..."'],
    ['elif', 'Hezeyan, Deniz. Bataklığa in. İkinci Bekçi köyün ebesi Hacer. Artık doğurttuğu şeyler çocuk değil.', 'Delirium, Deniz. Go down to the swamp. The second Warden is Hacer, the village midwife. What she delivers now are not children.']] },
  { biome: 'frost', tr: 'Kül ve Buz', en: 'Ash and Ice', lines: [
    ['narr', 'Hacer\'in kulübesinde, duvara kazınmış bir yazı: "ELİF\'E İNANMA."', 'Scratched into the wall of Hacer\'s hut: "DO NOT TRUST ELIF."'],
    ['deniz', 'Doktor. Hacer seni tanıyor muydu?', 'Doctor. Did Hacer know you?'],
    ['elif', '...Sinyal kötü. Tepeye çık. Köz ve Ayaz orada. Denek 11 ve 12. İkizdiler.', '...Bad signal. Climb the hill. Ember and Frost are there. Subjects 11 and 12. They were twins.']] },
  { biome: 'station', tr: 'Şafak İstasyonu', en: 'Dawn Station', lines: [
    ['deniz', 'İstasyondayım. Girişte bir ceset var. Yaka kartı: "Dr. Elif Soylu." Üç gündür ölü.', 'I am in the station. There is a body at the door. The name tag says "Dr. Elif Soylu." Dead for three days.'],
    ['voice', 'Çok iyi gidiyordun, korucu. Neden aşağı baktın?', 'You were doing so well, ranger. Why did you have to look down?'],
    ['voice', 'Ben Kapının ardındakiyim. Geriye son bir insan kaldı: Kerem, Elif\'in kocası. Bitir işini.', 'I am the one behind the Gate. One human remains: Kerem, Elif\'s husband. Finish it.']] },
  { biome: 'gate', tr: 'Kapı', en: 'The Gate', lines: [
    ['subject', 'Altı kilit vardı: beş gönüllü ve ölümün kendisi. Bekçiler Kapı\'yı açık tutmuyordu. KAPALI tutuyordu.', 'There were six locks: five volunteers, and Death itself. The Wardens did not hold the Gate open. They held it SHUT.'],
    ['deniz', 'Ve ben beşini öldürdüm.', 'And I killed five of them.'],
    ['voice', 'Son kilide Azrail diyorlar. O seni artık düşman biliyor. Sana seçenek bırakmayacak.', 'They call the last lock the Reaper. It knows you as an enemy now. It will leave you no choice.']] },
];
const KING_SCENE = [
  ['reaper', 'Aptal... Ben ölümü getirmiyordum. Onu içeride tutuyordum.', 'Fool... I was not bringing death. I was keeping it in.'],
  ['king', 'Altı kilit, altı ceset. Teşekkür ederim, korucu. Şimdi diz çök.', 'Six locks, six corpses. Thank you, ranger. Now kneel.'],
  ['deniz', 'Kapı iki yöne de açılır. Seni geldiğin yere göndereceğim.', 'A gate swings both ways. I am sending you back where you came from.'],
];
const ENDING = [
  ['narr', 'Efendi düştü. Ama Kapı hâlâ açık ve ardındaki karanlık kıpırdıyor.', 'The Lord has fallen. But the Gate is still open, and the dark behind it stirs.'],
  ['deniz', 'Altı kilit gerek. Bende tek bir can var. Bir de Azrail\'in tırpanı.', 'It needs six locks. I have one life. And the Reaper\'s scythe.'],
];
const ENDINGS = {
  dawn: { btn: ['Kapıyı içeriden kapat', 'Close the Gate from inside'], title: ['ŞAFAK', 'DAWN'], lines: [
    ['deniz', 'Hacer, Rıza, Kerem, Elif... Sıra bende.', 'Hacer, Rıza, Kerem, Elif... It is my turn.'],
    ['narr', 'Kapı kapandı. Dördüncü sabah, Karaorman\'ın üstüne güneş doğdu.', 'The Gate closed. On the fourth morning, the sun rose over Blackwood.'],
    ['narr', 'Köy yeniden kuruldu. Ormanda bir tabela var: "Korucu nöbette."', 'The village was rebuilt. A sign stands in the forest: "The ranger is on duty."']] },
  reaper: { btn: ['Tırpanı al', 'Take up the scythe'], title: ['YENİ AZRAİL', 'THE NEW REAPER'], lines: [
    ['deniz', 'Altı kilide gerek yok. Tek bir bekçi yeter.', 'It does not need six locks. One keeper is enough.'],
    ['narr', 'Tırpan ağır değildi. Hiç olmamıştı.', 'The scythe was not heavy. It never had been.'],
    ['narr', 'Karaorman\'da güneş doğdu. Ama geceleri, ağaçların arasında, biri hâlâ sayım yapıyor.', 'The sun rose over Blackwood. But at night, between the trees, someone still keeps count.']] },
};
// Telsiz: oyunu durdurmayan kısa mesajlar. Anahtar: dalga numarası
const RADIO = {
  2: ['elif', 'Koşanlar da var. Sırtını ağaçlara verme.', 'Some of them run. Do not get cornered by the trees.'],
  3: ['elif', 'Kırmızı varilleri kullan. Köyün yakıt deposuydu.', 'Use the red barrels. They were the village fuel supply.'],
  5: ['elif', 'Bataklıktakiler tükürüyor. Yerdeki yeşilden uzak dur.', 'The swamp ones spit. Stay off the green ground.'],
  7: ['deniz', 'Bir tanesi ikiye... hayır, üçe bölündü!', 'One of them split in two... no, three!'],
  9: ['elif', 'Üzerlerinde maden patlayıcıları var. Yaklaştırma.', 'They are strapped with mining charges. Keep your distance.'],
  11: ['deniz', 'Bunlar istasyonun güvenlik ekibi. Üniformaları hâlâ üstlerinde.', 'This is the station security team. Still in uniform.'],
  13: ['voice', 'Artık rol yapmama gerek yok. Rahatladım doğrusu.', 'I can stop pretending now. A relief, honestly.'],
  15: ['voice', 'Elif de senin gibi direndi. Üç dakika.', 'Elif resisted too, like you. Three minutes.'],
  17: ['voice', 'Bunlar Kapı\'dan sızanlar. Duvarlar onlara işlemez.', 'These ones leaked through the Gate. Walls mean nothing to them.'],
  19: ['deniz', 'Bir gece daha. Sonra güneş.', 'One more night. Then the sun.'],
};
const KING_RADIO = { 2: ['king', 'Dört gün oldu mu? Zamanı hep karıştırırım.', 'Has it been four days? I always lose track of time.'], 3: ['king', 'HAYIR. Geri dönmeyeceğim!', 'NO. I will not go back!'] };
let radio = null;
function storyRadio(kind, n) {
  if (game.mode !== 'story') return;
  const r = kind === 'king' ? KING_RADIO[n] : RADIO[n];
  if (r) radio = { who: r[0], text: L(r[1], r[2]), t: kind === 'king' ? 0 : -2.2, dur: 7 };
}

/* ---------- Portreler ---------- */
const portraits = {};
function portrait(who) {
  if (portraits[who]) return portraits[who];
  const c = newCanvas(32, 32), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  g.fillStyle = '#16131a'; g.fillRect(0, 0, 32, 32); g.fillStyle = CAST[who].col; g.globalAlpha = 0.22; g.fillRect(0, 0, 32, 32); g.globalAlpha = 1;
  if (who === 'deniz') { if (!imgOk(IMG.player1)) return c; g.save(); g.translate(32, 0); g.scale(-1, 1); g.drawImage(IMG.player1, 16, 10, 15, 13, 1, 4, 30, 26); g.restore(); }
  else if (who === 'reaper' || who === 'king') { const im = IMG[who === 'king' ? 'kIdle' : 'bossIdle']; if (!imgOk(im)) return c; g.drawImage(im, 32, 18, 34, 34, 0, 0, 32, 32); }
  else if (who === 'voice') { g.fillStyle = '#ff4d6d'; for (let i = 0; i < 13; i++) { const h = [4, 8, 14, 6, 18, 24, 12, 22, 16, 7, 13, 6, 3][i]; g.fillRect(3 + i * 2, 16 - h / 2, 1, h); } }
  else if (CUSTOM[who]) g.drawImage(IMG[CUSTOM[who].key], 14, 8, 20, 20, 1, 1, 30, 30);
  else if (CAST[who].cell !== undefined && imgOk(IMG.zpack)) { // Elif: telsizde sadece bir silüet
    const t = newCanvas(32, 32), q = t.getContext('2d'); q.drawImage(IMG.zpack, (CAST[who].cell % 8) * 32, (CAST[who].cell >> 3) * 32, 32, 32, 0, 0, 32, 32); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#2f6f8a'; q.globalAlpha = 0.85; q.fillRect(0, 0, 32, 32);
    g.drawImage(t, 6, 2, 20, 18, 1, 2, 30, 28); g.fillStyle = 'rgba(111,227,255,0.25)'; for (let y = 0; y < 32; y += 3) g.fillRect(0, y, 32, 1);
  }
  return (portraits[who] = c);
}

/* ---------- Ara sahne oynatıcı (daktilo etkisi, seçimli son) ---------- */
const scene = { lines: [], i: 0, shown: 0, timer: 0, done: null, choices: null, kind: 'end' };
function playScene(lines, done, opts = {}) {
  Object.assign(scene, { lines, i: 0, done, choices: opts.choices || null, kind: opts.kind || 'end' }); // kind: kayıttan devam için (js/save.js)
  releaseInputs(); $('storyChapter').textContent = opts.title || ''; $('storyChapter').style.display = opts.title ? '' : 'none';
  setState('story', 'story'); showLine();
}
function showLine() {
  const [who, tr, en] = scene.lines[scene.i], c = CAST[who];
  scene.text = L(tr, en); scene.shown = 0; $('storyText').textContent = ''; $('storyName').textContent = L(c.tr, c.en); $('storyName').style.color = c.col;
  $('storyPortrait').style.display = who === 'narr' ? 'none' : ''; $('storyText').classList.toggle('narr', who === 'narr');
  if (who !== 'narr') { const g = $('storyPortrait').getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 32, 32); g.drawImage(portrait(who), 0, 0); }
  $('storyChoices').innerHTML = ''; $('storyNext').style.display = ''; $('storySkip').style.display = '';
}
function tickScene(dt) {
  if (state !== 'story' || scene.shown >= scene.text.length) return;
  const was = Math.floor(scene.shown); scene.shown = Math.min(scene.text.length, scene.shown + dt * 95);
  if (Math.floor(scene.shown) !== was) { $('storyText').textContent = scene.text.slice(0, Math.floor(scene.shown)); if (was % 3 === 0) Sound.synth('blip'); }
}
function storyNext() {
  if (state !== 'story') return;
  if (scene.shown < scene.text.length) { scene.shown = scene.text.length; $('storyText').textContent = scene.text; return; }
  if (scene.i < scene.lines.length - 1) { scene.i++; showLine(); return; }
  endScene();
}
function storySkip() { if (state !== 'story') return; scene.i = scene.lines.length - 1; showLine(); scene.shown = scene.text.length; $('storyText').textContent = scene.text; endScene(); }
function endScene() {
  if (scene.choices) { // seçim: butonlar çıkar, devam tuşu gizlenir
    if ($('storyChoices').children.length) return;
    $('storyNext').style.display = $('storySkip').style.display = 'none';
    for (const ch of scene.choices) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = ch.label; b.addEventListener('click', () => { scene.choices = null; ch.go(); }); $('storyChoices').appendChild(b); }
    return;
  }
  const d = scene.done; scene.done = null; if (d) d();
}
function resumePlay() { setState('playing', null); lastTime = performance.now(); }

/* ---------- Bölüm akışı ve kayıt noktası ---------- */
const chapterOf = n => Math.min(CHAPTERS.length - 1, Math.floor((n - 1) / 4));
function chapterTitle(i) { return L(`BÖLÜM ${i + 1} · `, `CHAPTER ${i + 1} · `) + UP(L(CHAPTERS[i].tr, CHAPTERS[i].en)); }
function chapterScene(i, first) { playScene(CHAPTERS[i].lines, () => openUpgrade(first), { title: chapterTitle(i), kind: 'chapter' }); }
function beginChapter(i, first) {
  game.chapter = i;
  if (!first) { setBiome(CHAPTERS[i].biome); freshArena(); saveCheckpoint(); }
  chapterScene(i, first);
}
function saveCheckpoint() { // ölünce "Bölüm Başından" devam etmek için; anlık kayıt js/save.js içinde
  SAVE.checkpoint = { chapter: game.chapter, diff: game.diff, player: packPlayer(), score, kills, playTime, glory: game.glory }; saveData();
}
function continueStory() {
  const c = SAVE.checkpoint; if (!c || !CHAPTERS[c.chapter]) return;
  SAVE.mode = 'story'; if (c.diff in DIFFS) SAVE.diff = c.diff;
  resetRun('story', c.diff in DIFFS ? c.diff : 'normal', CHAPTERS[c.chapter].biome);
  unpackPlayer(c.player);
  player.hp = player.maxHp; score = c.score; kills = c.kills; playTime = c.playTime; game.glory = c.glory || 0; wave.num = c.chapter * 4; game.chapter = c.chapter;
  chapterScene(c.chapter, false);
}
// Dalga bitti: hikâyede bölüm sonu mu, son mu, yoksa sıradaki kart ekranı mı?
function afterWave() {
  if (wave.num >= totalWaves()) {
    if (game.mode === 'story') playScene(ENDING, null, { title: L('KAPI HÂLÂ AÇIK', 'THE GATE IS STILL OPEN'), choices: Object.entries(ENDINGS).map(([id, e]) => ({ label: L(e.btn[0], e.btn[1]), go: () => { game.ending = id; SAVE.checkpoint = null; saveData(); achieve('end_' + id); playScene(e.lines, winGame, { title: L(e.title[0], e.title[1]) }); } })) });
    else winGame();
    return;
  }
  game.rerolls = 0; player.grenades = Math.min(C.grenade.max, player.grenades + C.grenade.perWave + player.stats.grenadier);
  if (game.mode === 'story' && wave.num % 4 === 0) beginChapter(chapterOf(wave.num + 1), false);
  else openUpgrade(false);
}
function bossKilled(z) {
  if (z.type === 'ember' || z.type === 'frost') twinDeath(z);
  if (!wave.boss) { achieve('boss1'); if (game.bossHitless) achieve('hitless'); }
  if (z.type === 'boss' && game.mode === 'story') wave.queue.push('king'); // son kilit kırıldı
}
function bossArrived(type) { // true: sahne açıldı
  if (type !== 'king' || game.mode !== 'story' || game.kingSeen) return false;
  clearHazards(); playScene(KING_SCENE, () => { game.kingSeen = true; resumePlay(); }, { title: L('SON KİLİT', 'THE LAST LOCK'), kind: 'king' }); return true;
}

function drawRadio(dt) {
  if (!radio) return;
  if (state === 'playing') radio.t += dt;
  if (radio.t < 0) return;
  if (radio.t > radio.dur) { radio = null; return; }
  const a = Math.min(1, radio.t * 4, (radio.dur - radio.t) * 3), narrow = W < 780, w = Math.min(narrow ? W - 24 : 400, W - 24), c = CAST[radio.who], fs = narrow ? 12 : 14;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${fs}px ${FONT}`;
  const words = radio.text.split(' '), rows = ['']; for (const wd of words) { const t = rows[rows.length - 1] + (rows[rows.length - 1] ? ' ' : '') + wd; if (ctx.measureText(t).width > w - 86) rows.push(wd); else rows[rows.length - 1] = t; }
  const h = Math.max(66, 34 + rows.length * (fs + 5)), x = 12 + safe.left, y = input.touchMode || narrow ? H * 0.42 : H - 22 - safe.bottom - h;
  ctx.fillStyle = 'rgba(10,12,18,0.82)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = c.col; ctx.fillRect(x, y, 4, h);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(portrait(radio.who), x + 12, y + 9, 48, 48);
  hudText(L(c.tr, c.en), x + 70, y + 16, narrow ? 10 : 11, c.col); const n = Math.floor(radio.t * 42); let used = 0;
  rows.forEach((r, i) => { hudText(r.slice(0, Math.max(0, n - used)), x + 70, y + 35 + i * (fs + 5), fs, '#f1f3f5', 'left', 700); used += r.length; });
  ctx.restore();
}

/* =====================================================================
   Başarımlar
   ===================================================================== */
const ACHIEVEMENTS = [
  ['boss1', 'İlk Kilit', 'First Lock', 'Bir boss yen', 'Defeat a boss'],
  ['hitless', 'Dokunulmaz', 'Untouchable', 'Boss dalgasını hasar almadan bitir', 'Beat a boss wave without taking damage'],
  ['end_dawn', 'Şafak', 'Dawn', 'Hikâyede kapıyı içeriden kapat', 'Close the Gate from inside in Story'],
  ['end_reaper', 'Yeni Azrail', 'The New Reaper', 'Hikâyede tırpanı al', 'Take up the scythe in Story'],
  ['classic', 'Eski Usul', 'Old School', 'Klasik modu bitir', 'Finish Classic mode'],
  ['bossrush', 'Boss Avcısı', 'Boss Hunter', 'Boss Avı modunu bitir', 'Finish Boss Rush'],
  ['nightmare', 'Karanlığın İçinden', 'Through the Dark', 'Kâbus modunu bitir', 'Finish Nightmare mode'],
  ['blitz', 'Beş Uzun Dakika', 'Five Long Minutes', '5 Dakika modunda hayatta kal', 'Survive 5 Minutes mode'],
  ['endless15', 'Uykusuz', 'Sleepless', 'Sonsuz modda 15. dalgayı bitir', 'Clear wave 15 in Endless'],
  ['hard', 'Zoru Sever', 'The Hard Way', 'Herhangi bir modu Zor\'da bitir', 'Finish any mode on Hard'],
  ['combo50', 'Tanrısal', 'Godlike', '50 kombo yap', 'Reach a 50 combo'],
  ['glory25', 'Cellat', 'Executioner', 'Bir oyunda 25 infaz yap', 'Perform 25 executions in one run'],
  ['kills1000', 'Mezarcı', 'Gravedigger', 'Toplam 1000 zombi öldür', 'Kill 1,000 zombies in total'],
  ['arsenal', 'Cephanelik', 'Full Arsenal', 'Bir oyunda bütün silahlara sahip ol', 'Own every weapon in one run'],
  ['rich', 'Altın Avcısı', 'Gold Rush', 'Aynı anda 400 altının olsun', 'Hold 400 coins at once'],
];
const toasts = [];
function achieve(id) { if (SAVE.ach[id]) return; const a = ACHIEVEMENTS.find(x => x[0] === id); if (!a) return; SAVE.ach[id] = 1; saveData(); toasts.push({ a, t: 0 }); Sound.synth('trophy'); }
function achieveKill() { if (combo.count >= 50) achieve('combo50'); if (game.glory >= 25) achieve('glory25'); if (SAVE.kills >= 1000) achieve('kills1000'); if (player.coins >= 400) achieve('rich'); }
function achieveArsenal() { if (WEAPON_ORDER.every(w => player.owned[w])) achieve('arsenal'); }
function achieveWin() { if (MODES[game.mode].total !== Infinity) { achieve(game.mode); if (game.diff === 'hard') achieve('hard'); } }
function drawToasts(dt) {
  const T = toasts[0]; if (!T) return;
  T.t += dt; if (T.t > 3.6) { toasts.shift(); return; }
  const k = Math.min(1, T.t * 5, (3.6 - T.t) * 4), w = 290, x = W / 2 - w / 2, y = safe.top + 8 - (1 - k) * 80;
  ctx.fillStyle = '#000'; ctx.fillRect(x - 3, y - 3, w + 6, 60); ctx.fillStyle = '#3a2b0c'; ctx.fillRect(x, y, w, 54); ctx.fillStyle = '#ffd43b'; ctx.fillRect(x, y, 5, 54);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(getPixelIcon('revive'), x + 14, y + 11, 32, 32);
  hudText(L('BAŞARIM AÇILDI', 'ACHIEVEMENT UNLOCKED'), x + 58, y + 17, 11, '#ffd43b'); hudText(L(T.a[1], T.a[2]), x + 58, y + 37, 17, '#fff');
}
function renderAchievements() {
  const box = $('achList'); box.innerHTML = '';
  for (const [id, tr, en, dtr, den] of ACHIEVEMENTS) {
    const d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span');
    d.className = 'ach' + (SAVE.ach[id] ? ' got' : ''); b.textContent = (SAVE.ach[id] ? '★ ' : '☆ ') + L(tr, en); s.textContent = L(dtr, den); d.append(b, s); box.appendChild(d);
  }
  $('achCount').textContent = `${ACHIEVEMENTS.filter(a => SAVE.ach[a[0]]).length} / ${ACHIEVEMENTS.length} · ` + L('toplam öldürme: ', 'total kills: ') + NUM(SAVE.kills);
}

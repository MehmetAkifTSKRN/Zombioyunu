'use strict';
/* =====================================================================
   Dil / Language: L('türkçe', 'english') seçili dile göre metni döndürür.
   Sabit HTML metinleri data-en özniteliği ile çevrilir (Türkçesi sayfanın içinde).
   Kayıt: tek bir localStorage anahtarında dil, başarımlar, rekorlar ve hikâye kaydı.
   ===================================================================== */
const SAVE_KEY = 'zombiDalgasi_genisleme';
const SAVE = { lang: null, ach: {}, kills: 0, best: {}, bestWave: {}, checkpoint: null, run: null, mode: 'story', diff: 'normal' };
try { Object.assign(SAVE, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { /* kayıt yok ya da bozuk */ }
function saveData() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {} }

let LANG = SAVE.lang === 'en' ? 'en' : 'tr'; // oyun Türkçedir; İngilizce İpuçları ekranından seçilebilir
const L = (tr, en) => (LANG === 'tr' ? tr : en);
const UP = s => s.toLocaleUpperCase(LANG === 'tr' ? 'tr-TR' : 'en-US');
const NUM = n => n.toLocaleString(LANG === 'tr' ? 'tr-TR' : 'en-US');
function applyLang() {
  document.documentElement.lang = LANG;
  document.title = L('Zombi Dalgası: Kapı', 'Zombie Wave: The Gate');
  for (const el of document.querySelectorAll('[data-en]')) {
    if (el.dataset.tr === undefined) el.dataset.tr = el.innerHTML; // çeviriler yalnızca bu dosyalardaki sabit metinlerdir
    el.innerHTML = LANG === 'tr' ? el.dataset.tr : el.dataset.en;
  }
}
function setLang(l) { LANG = l; SAVE.lang = l; saveData(); applyLang(); }

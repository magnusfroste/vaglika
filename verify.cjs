#!/usr/bin/env node
/* verify.cjs — kontrollerar Balansvågen utan webbläsare.
 * Kör: node verify.cjs   (0 fel krävs före publicering)
 */
const fs = require('fs');
const path = require('path');
global.window = {};
require('./public/data.js');
const B = window.BAL;

let fel = 0, koll = 0;
function ok(namn, villkor, extra) {
  koll++;
  if (!villkor) { fel++; console.log('FEL:', namn, extra === undefined ? '' : extra); }
}

/* egen räknare, oberoende av appens */
function rakna(tokens, svar) {
  let v = null, op = '+';
  for (const t of tokens) {
    if (t === '+' || t === '−') { op = t; continue; }
    const n = t === '?' ? svar : Number(t);
    if (!Number.isInteger(n)) return NaN;
    if (v === null) v = n;
    else v = op === '+' ? v + n : v - n;
  }
  return v;
}

const antal = { 1: 0, 2: 0, 3: 0 };
const allaMeningar = new Set([B.FRAGA, B.FEL1, B.HINT, B.SLUT, ...B.INTRO, ...B.NIVAKLAR]);

for (const n of [1, 2, 3]) {
  const lista = B.NIVA[n];
  ok('nivå ' + n + ' har fem uppgifter', lista.length === 5, lista.length);
  lista.forEach((u, i) => {
    antal[n]++;
    const namn = `N${n}#${i + 1}`;
    const qVanster = u.vanster.filter(t => t === '?').length;
    const qHoger = u.hoger.filter(t => t === '?').length;
    ok(namn + ' har exakt ett frågetecken', qVanster + qHoger === 1, qVanster + qHoger);
    ok(namn + ' svar är ett heltal 1–20', Number.isInteger(u.svar) && u.svar >= 1 && u.svar <= 20, u.svar);
    ok(namn + ' svaret står inte i uttrycket', !u.vanster.includes(String(u.svar)) || qVanster === 1);
    // aritmetik: med rätt svar väger sidorna lika
    const lv = rakna(u.vanster, u.svar), rv = rakna(u.hoger, u.svar);
    ok(namn + ' rätt svar gör sidorna lika', lv === rv, `${lv} vs ${rv}`);
    // alla alternativ räknade: exakt ett ger likhet
    const lika = u.alt.filter(v => rakna(u.vanster, v) === rakna(u.hoger, v));
    ok(namn + ' exakt ett alternativ balanserar', lika.length === 1 && lika[0] === u.svar, lika);
    ok(namn + ' tre unika alternativ', new Set(u.alt).size === 3 && u.alt.length === 3, u.alt);
    ok(namn + ' rätt svar finns bland alternativen', u.alt.includes(u.svar), u.alt);
    // varje felalternativ tippar vågen (ingen likhet) och har en mening
    u.alt.filter(v => v !== u.svar).forEach(v => {
      ok(namn + ' fel ' + v + ' tippar vågen', rakna(u.vanster, v) !== rakna(u.hoger, v));
      const m = B.felMening(u, v);
      ok(namn + ' felmening ' + v + ' är en mening', /\.$/.test(m) && m.length > 12, m);
      allaMeningar.add(m);
    });
    const m = B.mening(u);
    ok(namn + ' rätt mening nämner svaret', m.toLowerCase().includes(B.talOrd(u.svar)) && /Vågen står rakt!$/.test(m), m);
    allaMeningar.add(m);
    // nivåregler
    if (n === 1) ok(namn + ' nivå 1 är a + b = ?', u.hoger.length === 1 && u.hoger[0] === '?' && u.vanster.length === 3);
    if (n === 2) ok(namn + ' nivå 2 har uttryck på båda sidor', u.vanster.length === 3 && u.hoger.length === 3);
    if (n === 3) ok(namn + ' nivå 3 är inte samma form som nivå 2', !(u.vanster.length === 3 && u.hoger.length === 3));
  });
}
ok('15 uppgifter totalt', antal[1] + antal[2] + antal[3] === 15);

/* röst: varje mening appen kan säga har en fil */
const linesPath = path.join(__dirname, 'public', 'ljud', 'lines.js');
ok('lines.js finns', fs.existsSync(linesPath));
if (fs.existsSync(linesPath)) {
  global.window = {};
  require(linesPath);
  const ROST = window.__ROST || {};
  for (const m of allaMeningar) ok('röst saknas: ' + m.slice(0, 40), !!ROST[m]);
  const frågor = Object.keys(ROST).filter(k => k.includes('?'));
  ok('frågorna är inlästa (minst 2)', frågor.length >= 2, frågor.length);
  console.log('röstnycklar:', Object.keys(ROST).length, 'varav frågor:', frågor.length);
}

/* kodregler */
const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
ok('ingen talsyntes i app.js', !/speechSynthesis/.test(app));
ok('ingen talsyntes i index.html', !/speechSynthesis/.test(html));
ok('kodsnutten kotten.js finns', /skolappar\.org\/kotten\.js/.test(html));
ok('appen anropar __rost', /window\.__rost/.test(app));
ok('rosten.js finns och använder Audio', /new Audio/.test(fs.readFileSync(path.join(__dirname, 'public', 'ljud', 'rosten.js'), 'utf8')));
ok('kotten.js-händelserna round_start/round_done/level/hint/sound_off', ['round_start', 'round_done', 'level', 'hint', 'sound_off'].every(e => app.includes(e)));
ok('touch-action i stilmallen', /touch-action:\s*manipulation/.test(fs.readFileSync(path.join(__dirname, 'public', 'styles.css'), 'utf8')));
ok('Lgr22-citat MA.1-3.2.1 ordagrant', html.includes('Matematiska likheter och likhetstecknets betydelse.'));
ok('Lgr22-citat MA.1-3.2.2 ordagrant', html.includes('Obekanta tal och hur de kan betecknas med en symbol.'));
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(vaglika|www)\.skolappar\.org\/[^"]*"/g;
ok('inga tredjepartsadresser utom kotten.js', !/https?:\/\/(?!www\.w3\.org)/.test(app) && (html.replace(DELNING, '').match(/https?:\/\/[^"']+/g) || []).every(u => u.includes('skolappar.org/kotten.js')));

console.log(`\n${koll} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);

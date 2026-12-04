/* Balansvågen – Kotten väger lika. Matematik åk 1–3, Lgr22 MA.1-3.2.1 + MA.1-3.2.2.
 * Allt ritas i kod. Röst: färdiga mp3 via ljud/rosten.js – ingen talsyntes.
 */
(function () {
  'use strict';
  var F = window.BAL;
  var P = { kotte: '#A9703F', kotteMörk: '#7E4B27', accent: '#1F5F8B' };

  var S = { niva: 1, idx: 0, stjarnor: [0, 0, 0], ljud: true, last: false, forsok: 0, nivaKlar: false, valt: null, hoppaFraga: false };

  var el = {
    start: document.getElementById('startskarm'),
    spelKnapp: document.getElementById('spela'),
    hud: document.getElementById('hud'),
    spel: document.getElementById('spel'),
    nivaKnapp: document.getElementById('nivaKnapp'),
    stjarnText: document.getElementById('stjarnText'),
    prickar: document.getElementById('prickar'),
    ljud: document.getElementById('ljud'),
    kortRad: document.getElementById('kortRad'),
    svarText: document.getElementById('svarText'),
    ruta: document.getElementById('ruta'),
    rutaText: document.getElementById('rutaText'),
    rutaSiffra: document.getElementById('rutaSiffra'),
    rutaKnapp: document.getElementById('rutaKnapp'),
    balk: document.getElementById('balk'),
    vansterSnore: document.getElementById('vansterSnore'),
    hogerSnore: document.getElementById('hogerSnore'),
    vansterSka: document.getElementById('vansterSka'),
    hogerSka: document.getElementById('hogerSka'),
    vansterText: document.getElementById('vansterText'),
    hogerText: document.getElementById('hogerText')
  };

  /* ---------------- röst ---------------- */
  function tala(text) {
    if (!S.ljud || !text) return false;
    try { if (window.__rost) return window.__rost(text); } catch (e) {}
    return false;
  }
  function skriv(text, klass) {
    el.svarText.textContent = text || '';
    el.svarText.className = klass || '';
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('spelkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  function kotteMood(m) { document.getElementById('spelkotte').innerHTML = kottenSVG(m); }

  /* ---------------- vågen ---------------- */
  var CX = 400, CY = 170, HALV = 252, HANG = 26;
  var vinkelNu = 0, tweenId = 0;

  function ritaVag(a) {
    var c = Math.cos(a), s = Math.sin(a);
    var lx = CX - HALV * c, ly = CY - HALV * s;
    var rx = CX + HALV * c, ry = CY + HALV * s;
    el.balk.setAttribute('x1', lx.toFixed(1));
    el.balk.setAttribute('y1', ly.toFixed(1));
    el.balk.setAttribute('x2', rx.toFixed(1));
    el.balk.setAttribute('y2', ry.toFixed(1));
    [[el.vansterSnore, el.vansterSka, el.vansterText, lx, ly],
     [el.hogerSnore, el.hogerSka, el.hogerText, rx, ry]].forEach(function (p) {
      var x = p[3], y = p[4];
      p[0].setAttribute('x1', x.toFixed(1)); p[0].setAttribute('y1', y.toFixed(1));
      p[0].setAttribute('x2', x.toFixed(1)); p[0].setAttribute('y2', (y + HANG).toFixed(1));
      p[1].setAttribute('d', 'M' + (x - 96) + ' ' + (y + HANG) +
        ' L' + (x + 96) + ' ' + (y + HANG) +
        ' L' + (x + 70) + ' ' + (y + HANG + 58) +
        ' Q' + x + ' ' + (y + HANG + 74) + ' ' + (x - 70) + ' ' + (y + HANG + 58) + ' Z');
      p[2].setAttribute('x', x.toFixed(1));
      p[2].setAttribute('y', (y + HANG + 44).toFixed(1));
    });
  }

  function snedda(mal) {
    cancelAnimationFrame(tweenId);
    var från = vinkelNu, start = null, tid = 460;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) tid = 0;
    if (tid === 0) { vinkelNu = mal; ritaVag(mal); return; }
    function steg(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / tid);
      var mjuk = 1 - Math.pow(1 - k, 3);
      vinkelNu = från + (mal - från) * mjuk;
      ritaVag(vinkelNu);
      if (k < 1) tweenId = requestAnimationFrame(steg);
    }
    tweenId = requestAnimationFrame(steg);
  }

  function visaInnehall(u) {
    function txt(tokens) {
      var val = S.valt;
      return tokens.map(function (t) { return t === '?' ? (val === null ? '?' : String(val)) : t; }).join(' ');
    }
    el.vansterText.textContent = txt(u.vanster);
    el.hogerText.textContent = txt(u.hoger);
    /* markera den skål som väntar på ett tal: streckad kant och pulserande frågetecken */
    var vantar = S.valt === null;
    var tomVanster = vantar && u.vanster.indexOf('?') !== -1;
    var tomHoger = vantar && u.hoger.indexOf('?') !== -1;
    el.vansterSka.classList.toggle('fragor', tomVanster);
    el.hogerSka.classList.toggle('fragor', tomHoger);
    el.vansterText.classList.toggle('fragor', tomVanster);
    el.hogerText.classList.toggle('fragor', tomHoger);
  }

  function visaLutning(u) {
    if (S.valt === null) { snedda(0); return; }
    var lv = F.räkna(u.vanster, S.valt), rv = F.räkna(u.hoger, S.valt);
    var d = rv - lv;
    var grader = d === 0 ? 0 : Math.min(9, 3 + Math.abs(d) * 1.2);
    snedda((d > 0 ? 1 : -1) * grader * Math.PI / 180);
    var rak = d === 0;
    el.vansterSka.setAttribute('fill', rak ? '#E6F2EA' : '#EFE7D6');
    el.hogerSka.setAttribute('fill', rak ? '#E6F2EA' : '#EFE7D6');
    el.vansterSka.setAttribute('stroke', rak ? '#3E8E5A' : '#C3B396');
    el.hogerSka.setAttribute('stroke', rak ? '#3E8E5A' : '#C3B396');
  }

  /* ---------------- HUD ---------------- */
  function ritaHud() {
    el.nivaKnapp.textContent = 'Nivå ' + S.niva;
    el.stjarnText.textContent = S.stjarnor[S.niva - 1];
    var html = '', n = F.NIVA[S.niva].length;
    for (var i = 0; i < n; i++) html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx && !S.nivaKlar ? 'nu' : '')) + '"></i>';
    el.prickar.innerHTML = html;
  }

  /* ---------------- spel ---------------- */
  function uppgift() { return F.NIVA[S.niva][S.idx]; }

  function blanda(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function ritaUppgift() {
    var u = uppgift();
    S.forsok = 0; S.last = false; S.valt = null;
    ritaHud();
    visaInnehall(u);
    visaLutning(u);
    el.kortRad.innerHTML = '';
    blanda(u.alt).forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kort';
      b.setAttribute('data-n', n);
      b.setAttribute('aria-label', 'Talet ' + n);
      b.textContent = n;
      b.addEventListener('click', function () { svara(n, b); });
      el.kortRad.appendChild(b);
    });
    skriv('');
    kotteMood('glad');
    if (S.hoppaFraga) { S.hoppaFraga = false; }
    else setTimeout(function () { if (!S.last) tala(F.FRAGA); }, 500);
  }

  function svara(n, knapp) {
    if (S.last || S.nivaKlar) return;
    var u = uppgift();
    S.valt = n;
    visaInnehall(u);
    visaLutning(u);
    if (n === u.svar) {
      S.last = true;
      knapp.classList.add('ratt');
      if (S.forsok === 0) S.stjarnor[S.niva - 1]++;
      ritaHud();
      kotteMood('firar');
      var rad = F.mening(u);
      skriv(rad, 'ok');
      tala(rad);
      try { window.skolappar && window.skolappar.event('round_done', Math.round(100 * (S.idx + 1) / F.NIVA[S.niva].length)); } catch (e) {}
      vantaOchNasta();
    } else {
      S.forsok++;
      knapp.classList.add('fel');
      var f = F.felMening(u, n);
      skriv(f, 'fel');
      tala(f);
      kotteMood('tanker');
      if (S.forsok >= 2) {
        skriv(F.HINT, 'tips');
        tala(F.HINT);
        var rätt = el.kortRad.querySelector('[data-n="' + u.svar + '"]');
        if (rätt) rätt.classList.add('hint');
        try { window.skolappar && window.skolappar.event('hint'); } catch (e) {}
      }
      setTimeout(function () {
        if (S.last) return;
        S.valt = null;
        knapp.classList.remove('fel');
        visaInnehall(u);
        visaLutning(u);
      }, 1500);
    }
  }

  function vantaOchNasta() {
    var start = Date.now();
    (function kolla() {
      var spelar = false;
      try { spelar = window.__rostSpelar && window.__rostSpelar(); } catch (e) {}
      var tid = Date.now() - start;
      if ((spelar && tid < 6000) || tid < 1600) { setTimeout(kolla, 120); return; }
      nasta();
    })();
  }

  function nasta() {
    if (S.idx + 1 < F.NIVA[S.niva].length) {
      S.idx++;
      ritaUppgift();
    } else {
      nivaKlar();
    }
  }

  function nivaKlar() {
    S.nivaKlar = true;
    ritaHud();
    var st = S.stjarnor[S.niva - 1];
    el.ruta.hidden = false;
    if (S.niva < 3) {
      el.rutaText.textContent = 'Nivå ' + S.niva + ' är klar!';
      el.rutaSiffra.textContent = '★ ' + st + ' av 5';
      el.rutaKnapp.setAttribute('aria-label', 'Spela nästa nivå');
      tala(F.NIVAKLAR[S.niva - 1]);
    } else {
      var tot = S.stjarnor[0] + S.stjarnor[1] + S.stjarnor[2];
      el.rutaText.textContent = 'Alla nivåer är klara!';
      el.rutaSiffra.textContent = '★ ' + tot + ' av 15';
      el.rutaKnapp.setAttribute('aria-label', 'Spela igen från nivå ett');
      tala(F.SLUT);
    }
    try { window.skolappar && window.skolappar.event('level', S.niva); } catch (e) {}
  }

  function startaNiva(n) {
    S.niva = n; S.idx = 0; S.nivaKlar = false; S.valt = null;
    S.stjarnor[n - 1] = 0;
    el.ruta.hidden = true;
    el.start.hidden = true;
    el.hud.hidden = false;
    el.spel.hidden = false;
    S.hoppaFraga = true;   /* nivåintrot säger frågan – låt det tala färdigt */
    ritaUppgift();
    try { window.skolappar && window.skolappar.event('round_start'); } catch (e) {}
    setTimeout(function () { tala(F.INTRO[n - 1]); }, 120);
  }

  /* ---------------- knappar ---------------- */
  el.spelKnapp.addEventListener('click', function () { startaNiva(1); });
  el.nivaKnapp.addEventListener('click', function () { startaNiva(S.niva); });
  el.ljud.addEventListener('click', function () {
    S.ljud = !S.ljud;
    el.ljud.textContent = S.ljud ? '🔊' : '🔇';
    el.ljud.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    el.ljud.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { try { window.__rostStopp && window.__rostStopp(); } catch (e) {} try { window.skolappar && window.skolappar.event('sound_off'); } catch (e) {} }
  });
  el.rutaKnapp.addEventListener('click', function () {
    if (S.niva < 3) startaNiva(S.niva + 1);
    else { S.stjarnor = [0, 0, 0]; startaNiva(1); }
  });

  ritaVag(0);

  /* dev/test-handtag */
  window.__bal = {
    S: S, startaNiva: startaNiva, ritaUppgift: ritaUppgift, svara: svara,
    uppgift: uppgift, nasta: nasta, ritaVag: ritaVag, snedda: snedda,
    vinkel: function () { return vinkelNu; }
  };
})();

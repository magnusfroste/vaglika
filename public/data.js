/* Balansvågen – uppgifterna. Handskrivna, kontrolleras av verify.cjs.
 * Vanster/hoger är tokenlistor: siffror som strängar, "+", "−" och "?" för det obekanta talet.
 * Exakt en av alt[] är svar. Alla uttryck räknas ut av verify.cjs mot en egen räknare.
 */
(function () {
  var ORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio',
    'elva', 'tolv', 'tretton', 'fjorton', 'femton', 'sexton', 'sjutton', 'arton', 'nitton', 'tjugo'];

  function talOrd(n) { return ORD[n] || String(n); }

  function räkna(tokens, svar) {
    // räknar en sida; "?" byts mot svar
    var varde = null, op = '+';
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t === '+' || t === '−') { op = t; continue; }
      var n = t === '?' ? svar : parseInt(t, 10);
      if (varde === null) varde = n;
      else varde = op === '+' ? varde + n : varde - n;
    }
    return varde;
  }

  function säg(tokens, svar) {
    var ut = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t === '+') ut.push('plus');
      else if (t === '−') ut.push('minus');
      else ut.push(talOrd(t === '?' ? svar : parseInt(t, 10)));
    }
    return ut.join(' ');
  }

  function stor(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function mening(u) {
    return stor(säg(u.vanster, u.svar)) + ' är lika med ' + säg(u.hoger, u.svar) + '. Vågen står rakt!';
  }

  function felMening(u, val) {
    var v = val < u.svar ? 'för lite' : 'för mycket';
    return stor(talOrd(val)) + ' är ' + v + '. Vågen tippar. Prova igen.';
  }

  window.BAL = {
    ORD: ORD,
    talOrd: talOrd,
    räkna: räkna,
    mening: mening,
    felMening: felMening,
    FRAGA: 'Vad ska stå i stället för frågetecknet, så att vågen står rakt?',
    INTRO: [
      'Nivå ett. Båda skålarna ska väga lika mycket. Vad ska stå i stället för frågetecknet?',
      'Nivå två. Nu står det räkneord på båda sidor. Gör så att vågen står rakt.',
      'Nivå tre. Frågetecknet kan stå var som helst. Gör så att båda sidor väger lika.'
    ],
    SLUT: 'Alla nivåer är klara! Du kan likhetstecknet.',
    NIVAKLAR: ['Nivå ett är klar!', 'Nivå två är klar!'],
    FEL1: 'Inte riktigt. Titta på vågen och prova igen.',
    HINT: 'Rätt kort pulserar. Prova det.',
    NIVA: {
      1: [
        { vanster: ['3', '+', '4'], hoger: ['?'], svar: 7, alt: [6, 7, 8] },
        { vanster: ['2', '+', '5'], hoger: ['?'], svar: 7, alt: [6, 7, 9] },
        { vanster: ['6', '+', '1'], hoger: ['?'], svar: 7, alt: [5, 7, 8] },
        { vanster: ['4', '+', '4'], hoger: ['?'], svar: 8, alt: [6, 8, 9] },
        { vanster: ['5', '+', '3'], hoger: ['?'], svar: 8, alt: [7, 8, 10] }
      ],
      2: [
        { vanster: ['5', '+', '2'], hoger: ['3', '+', '?'], svar: 4, alt: [3, 4, 5] },
        { vanster: ['4', '+', '4'], hoger: ['2', '+', '?'], svar: 6, alt: [5, 6, 7] },
        { vanster: ['6', '+', '3'], hoger: ['5', '+', '?'], svar: 4, alt: [3, 4, 8] },
        { vanster: ['2', '+', '7'], hoger: ['4', '+', '?'], svar: 5, alt: [4, 5, 6] },
        { vanster: ['8', '+', '1'], hoger: ['6', '+', '?'], svar: 3, alt: [2, 3, 4] }
      ],
      3: [
        { vanster: ['?', '+', '5'], hoger: ['9'], svar: 4, alt: [3, 4, 5] },
        { vanster: ['10', '−', '3'], hoger: ['?'], svar: 7, alt: [6, 7, 8] },
        { vanster: ['?', '+', '6'], hoger: ['8'], svar: 2, alt: [1, 2, 3] },
        { vanster: ['12', '−', '4'], hoger: ['?'], svar: 8, alt: [7, 8, 9] },
        { vanster: ['9'], hoger: ['?', '+', '4'], svar: 5, alt: [4, 5, 6] }
      ]
    }
  };
})();

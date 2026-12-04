# Väg lika (balansvågen) — koncept

**Mål (en sak):** likhetstecknets betydelse — att båda sidor om "=" ska vara lika mycket — och att ett
obekant tal kan stå som en symbol och räknas fram.

**Målgrupp:** matematik åk 1–3 (katalogband FK–2). Pre-readers: allt som behövs syns på vågen.

**Kärnmekanik (touch först):** en balansvåg ritas i SVG. Vänster skål visar ett uttryck i siffror och
tecken (3 + 4), höger skål har ett frågetecken. Under vågen ligger tre stora talkort. Ett tryck lägger
talet på den tomma skålen och vågen tippar direkt — barnet ser att 6 är för lite och 8 för mycket.
Rätt tal gör vågen rak, ger stjärna och en uppläst rad om varför. Fel kostar ingen stjärna.

**Nivåer:** 1) a + b = ? (summa ≤ 10). 2) a + b = c + ? (båda sidor uttryck). 3) frågetecknet kan stå
först, minus och omvänd ordning (9 = ? + 4). 15 uppgifter, 15 stjärnor (stjärna bara om första
trycket är rätt).

**5-minuterssession:** fem uppgifter per nivå, en nivå tar drygt en minut.

**Belöning barnet kan berätta om:** "Vågen står rakt!" — och att det står samma sak på båda sidor.

**Vad barnet lär:** att "=" betyder "är lika mycket som", inte "här kommer svaret"; att hitta ett
obekant tal genom att göra båda sidor lika.

**Lgr22 (ordagrant):**
- MA.1-3.2.1 "Matematiska likheter och likhetstecknets betydelse."
- MA.1-3.2.2 "Obekanta tal och hur de kan betecknas med en symbol."

**Varför det funkar på iPad:** ett tryck är hela svaret, korten är ≥ 96 px höga, vågen svarar direkt
och ritas i kod (inga bildfiler). Frågan läses upp med förinspelad röst och står också skriven, så
appen fungerar med ljudet avstängt. Ingen text i spelrutan som barnet måste läsa.

## Testplan (mätbara krav)

1. Alla 15 uppgifter: exakt ett av tre kort är rätt, aritmetiken stämmer mot handskriven facitlista.
2. Vågens lutning: 0° när sidorna är lika, minst 4° vid skillnad 1, åt rätt håll (tyngre sida ned).
3. Spelbart med bara fingrar: hela rundan med `Input.dispatchTouchEvent`, stjärnsumma 15/15.
4. Felvägen: fel 1 → förklaring utan stjärnförlust, fel 2 → rätt kort pulserar.
5. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768,
   768×1024, 390×844 och 1440×900.
6. Minsta tryckyta ≥ 44 px (korten ≥ 88 px).
7. Kottens hörn (80×80 px uppe till vänster) tomt i start, spel och slutruta.
8. Ingen talsyntes i koden (`grep -c speechSynthesis` = 0), varje replik har en mp3-fil.
9. Kortbild 1200×900 från ett spelmoment, inget pålagt.

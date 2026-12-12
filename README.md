# Väg lika – Kotten och balansvågen

Kotten har en balansvåg. Det står räkneord i den ena skålen och ett frågetecken i den andra. Tryck på det tal som gör att vågen står rakt – då väger båda sidor lika mycket. Uppläst på svenska, 15 uppgifter i tre nivåer, en stjärna när första försöket är rätt.

![Väg lika – Kotten och balansvågen](public/kort.png)

**Spela:** https://vaglika.skolappar.org · **På Skolappar:** [skolappar.org/app/vaglika](https://www.skolappar.org/app/vaglika) · öppen källkod (MIT)

## Om appen

Väg lika tränar likhetstecknets betydelse i matematik för åk 1–3 (MA.1-3.2.1) och att ett obekant tal kan stå som en symbol och räknas fram (MA.1-3.2.2). Barnet ser ett uttryck i den ena skålen och ett frågetecken i den andra, och ska hitta det tal som gör att båda sidor väger lika mycket. Vågen lutar åt den tyngre sidan, så talet prövas med ögat i stället för att gissas.

Nivå 1 är a + b = ? med summa högst tio. Nivå 2 har räkneord på båda sidor (5 + 2 = 3 + ?). Nivå 3 flyttar frågetecknet till första platsen och blandar in minus och omvänd ordning (9 = ? + 4). 15 uppgifter, 15 stjärnor, cirka fem minuter. Ett fel kostar ingen stjärna: första felet förklarar om talet är för litet eller för stort, efter två fel pulserar rätt kort.

Frågan sägs med inläst röst och står också skriven, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Väg lika följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 1–3 – Algebra:** Matematiska likheter och likhetstecknets betydelse. (MA.1-3.2.1)
- **Matematik, åk 1–3 – Algebra:** Obekanta tal och hur de kan betecknas med en symbol. (MA.1-3.2.2)

## Om Skolappar

Väg lika är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Väg lika körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

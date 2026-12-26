# lillakritan.se

Webbplatsen för YouTube-kanalen Lilla Kritan. Statiska sidor som byggs om varje natt från kanalen. Planen finns i [PLAN.md](PLAN.md).

## Så funkar det

- `bygg.mjs` hämtar kanalens videor och spellistor från YouTube och skriver sajten i `docs/`. Inga beroenden, bara Node 22.
- **Teman = spellistorna på YouTube.** Ny spellista → ny temasida. Spellistans beskrivning blir texten på sidan, så skriv den som föräldrar söker.
- GitHub Action (`.github/workflows/bygg.yml`) bygger och publicerar varje natt, vid push och när man trycker **Run workflow** under Actions.

## Sajterna på andra språk

Samma bygge gör en sajt per systerkanal:

| Sajt | Kanal | Konfiguration |
|---|---|---|
| `lillakritan.se/en/` | Tiny Crayon TV, `@TinyCrayonTV` | `sajt.en.json` |
| `lillakritan.se/de/` | Kleine Kreide, `@KleineKreide` | `sajt.de.json` |
| `lillakritan.se/pl/` | Mała Kredka, `@MalaKredkaBajki` | `sajt.pl.json` |

- Konfigurationen är sajtens `sajt.json` (kanal, spellistor på startsidan, titlar och texter).
- `sprak.mjs` har alla texter och sidornas adresser, en tabell per språk. Ny text på sajten skrivs där, på alla fyra språken. Listan `SAJTER` överst ger språklänkarna.
- Samma `YT_API_KEY` läser alla kanalerna. Ingen ny nyckel behövs. Data sparas i `data/youtube.<språk>.json`.
- Korta klipp får sin sida och sina länkar först när kanalen har ett (polska har inga än).
- Fredoka saknar de flesta polska bokstäver. De finns i `typsnitt/fredoka-*-polska.woff2`, hopsatta av Fredokas egna delar.

## sajt.json

| Fält | Vad |
|---|---|
| `url` | Sajtens adress. Byts till `https://lillakritan.se/` när domänen är kopplad (då skrivs `CNAME` av sig själv). |
| `bing` | Koden som visar Bing Webmaster Tools att sajten är din. Ta inte bort den. Googles motsvarighet är `statiskt/google….html`. |
| `startsida` | Spellist-id:n som får stora kort på startsidan och står först i menyn, i den ordningen. |
| `filter` | Spellistor som blir filterknappar på "Alla videor". |
| `dolda` | Spellistor som inte ska bli egna sidor (t.ex. "alla avsnitt"). |

Spellistans id står i adressen på YouTube: `youtube.com/playlist?list=` **`PL…`**.

## YouTube-nyckeln (en gång)

1. Gå till console.cloud.google.com, skapa ett projekt och slå på **YouTube Data API v3**.
2. **Credentials → Create credentials → API key.** Begränsa nyckeln till YouTube Data API v3.
3. På GitHub: repot → **Settings → Secrets and variables → Actions → New repository secret**, namn `YT_API_KEY`.

Utan nyckel byggs sajten från `data/youtube.json` (senast sparade data).

## Bygga lokalt

```bash
for s in sajt.json sajt.en.json sajt.de.json sajt.pl.json; do node bygg.mjs $s; done
```

Med färsk data från YouTube: kör `export YT_API_KEY=din-nyckel` först.

```bash
node bygg.mjs sajt.de.json
```

Den svenska byggs alltid först: den tömmer `docs/`, och de andra lägger sig i `docs/en/`, `docs/de/` och `docs/pl/`. Den andra raden bygger om bara en av dem.

# Synas i AI-svar (GEO)

Läget 2026-12-26 och vad som återstår. Målet: att ChatGPT, Gemini, Perplexity, Claude och Googles AI-svar nämner Lilla Kritan när föräldrar frågar.

## Utgångsläge

- Fem webbsökningar (varumärket på svenska och engelska samt allmänna föräldrafrågor) gav varken lillakritan.se eller YouTube-kanalen. Den enda träffen på namnet var GitHub-repot `Lilla-kritan`. Sökverktyget är inriktat på USA, så kontrollera själv i Google.
- 0 av 395 videobeskrivningar på de fyra kanalerna nämner lillakritan.se (sparad kanaldata 25–26 december).
- Startsidan är indexerad i Google (Search Console, 26 december).

## Vad som spelar roll

- **Sidan måste vara indexerad.** Google kräver ingen särskild märkning för AI-svar och ignorerar `llms.txt`. Därför finns ingen sådan fil här. Källa: developers.google.com/search/docs/appearance/ai-features
- **Namnet i YouTube-titlar, beskrivningar och undertexter** hade starkast samband med att nämnas i AI-svar (0,737), följt av omnämnanden på andra sajter (0,66–0,71). Bakåtlänkar och antal sidor hade svagt samband. 75 000 varumärken, december 2025. Det är samband, inte bevisad orsak. Källa: ahrefs.com/blog/ai-brand-visibility-correlations

## Gjort på sajten

- `/fragor/` och `/en/questions/`: föräldrars frågor med hela svar som går att citera, och videorna under. Texterna ligger i `fragor` i `sprak.mjs`.
- Kanalen har ett eget id i den strukturerade datan, med beskrivning, vem som gör den och YouTube-länk. Varje video pekar på den.

## Kvar, viktigast först

1. **Följ sökdatan.** Google Search Console och Bing Webmaster Tools är klara 2026-12-26 (ta inte bort `statiskt/googlec8a31b5c475e2071.html` eller `bing` i `sajt.json`). Bings rapport AI Performance visar hur ofta Copilot använder sajten: 0 gånger den 26 december. Länkarna finns på fliken Statistik på feedbacksidan.
2. **En rad i varje videobeskrivning**, nya och gamla:
   - `Lilla Kritan är tecknade barnsånger och sagor på svenska för barn 1–4 år. Alla videor: https://lillakritan.se`
   - `Tiny Crayon TV makes slow paced cartoons and songs for toddlers. All videos: https://lillakritan.se/en/`
3. **Omnämnanden på andra sajter.** Börja med barnzonen.se, som har en artikel om YouTube för barn, och fortsätt med föräldrabloggar, förskolor, bibliotek och lokaltidningen. Köp aldrig omnämnanden och skriv inga egna inlägg som låtsas komma från en förälder.
4. **Undertexter** på svenska som är rättade, inte automatiska, på de mest sedda videorna.
5. **Sångtexter och sagotexter** på videosidorna, kontrollerade mot den färdiga filmen.

### Mejl att skicka

> Hej! Jag heter Sanna Granqvist och gör Lilla Kritan, tecknade barnsånger och sagor på svenska för barn 1–4 år. Allt är gratis på YouTube och på lillakritan.se. Sagorna handlar om vardagen: gå på pottan, borsta tänderna, besöka doktorn och somna. Jag såg er artikel om YouTube för barn och undrar om Lilla Kritan kan passa där. Skicka gärna frågor!

## Mät en gång i månaden

Ställ frågorna i en ny chatt med webbsökning på i ChatGPT, Gemini och Perplexity. Skriv upp om Lilla Kritan nämns och vilka källor svaret bygger på.

1. Vad är Lilla Kritan?
2. Vilka bra barnprogram på svenska finns på YouTube för en tvååring?
3. Finns det lugna barnprogram på svenska för små barn?
4. Tips på en video på svenska om att gå på pottan?
5. Vilken sång på svenska kan vi spela när barnet borstar tänderna?
6. Hur kan mitt barn lära sig färgerna på svenska med sånger?
7. What are some low stimulation YouTube channels for toddlers?
8. What is Tiny Crayon TV?

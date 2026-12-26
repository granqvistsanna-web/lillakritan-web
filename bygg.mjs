// Bygger lillakritan.se: hämtar kanalen från YouTube och skriver statiska sidor i docs/.
//   YT_API_KEY=… node bygg.mjs   hämtar färskt och sparar data/youtube.json
//   node bygg.mjs                bygger från data/youtube.json (utan nyckel)
//   node bygg.mjs sajt.en.json   engelska sajten (Tiny Crayon TV) i docs/en/, likadant sajt.de.json (Kleine Kreide) och sajt.pl.json (Mała Kredka);
//                                "sprak" väljer texter i sprak.mjs. Kör den svenska först, den tömmer docs/.
// Inga beroenden. Teman = kanalens spellistor; sajt.json väljer bara vilka som syns var.
import fs from 'node:fs/promises';
import { execFile } from 'node:child_process';
import SPRAK, { SAJTER } from './sprak.mjs';

const S = JSON.parse(await fs.readFile(process.argv[2] || 'sajt.json', 'utf8'));
const sprak = S.sprak || 'sv', L = SPRAK[sprak];
const SYSKON = SAJTER.filter(s => s.sprak !== sprak);
const BAS = new URL(S.url).pathname, UT = 'docs' + BAS.replace(/\/$/, ''), NU = Date.now();
const DATA = sprak === 'sv' ? 'data/youtube.json' : `data/youtube.${sprak}.json`;
const NYCKEL = process.env.YT_API_KEY?.trim();   // klistrade nycklar får ofta med ett radbyte
const data = NYCKEL ? await hamta(NYCKEL) : JSON.parse(await fs.readFile(DATA, 'utf8'));

// ---------- YouTube ----------
async function hamta(key) {
  const api = async (sokvag, q) => {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/${sokvag}?${new URLSearchParams({ ...q, key })}`);
    if (!r.ok) throw new Error(`${sokvag}: ${r.status} ${await r.text()}`);
    return r.json();
  };
  const alla = async (sokvag, q) => {
    const ut = []; let pageToken;
    do { const j = await api(sokvag, { ...q, maxResults: 50, ...(pageToken && { pageToken }) }); ut.push(...j.items); pageToken = j.nextPageToken; } while (pageToken);
    return ut;
  };
  const [kanal] = (await api('channels', { part: 'snippet,contentDetails', forHandle: S.kanal })).items;
  const ids = (await alla('playlistItems', { part: 'contentDetails', playlistId: kanal.contentDetails.relatedPlaylists.uploads })).map(i => i.contentDetails.videoId);
  const rader = [];
  for (let i = 0; i < ids.length; i += 50) rader.push(...(await api('videos', { part: 'snippet,contentDetails,status', id: ids.slice(i, i + 50).join(',') })).items);
  const sek = iso => { const [, h = 0, m = 0, s = 0] = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) || []; return +h * 3600 + +m * 60 + +s; };
  // Shorts syns inte i API:t. /shorts/<id> svarar 200 för en short och skickar vidare (303) för en vanlig video.
  // Annat svar (t.ex. en samtyckessida) → behåll det vi visste förra gången.
  const forra = Object.fromEntries((await fs.readFile(DATA, 'utf8').then(JSON.parse).catch(() => ({ videor: [] }))).videor.map(v => [v.id, v.short]));
  const arShort = async id => {
    const s = (await fetch(`https://www.youtube.com/shorts/${id}`, { method: 'HEAD', redirect: 'manual' }).catch(() => ({}))).status;
    return s === 200 ? true : s === 303 ? false : forra[id] ?? false;
  };
  const videor = await Promise.all(rader.filter(v => v.status.privacyStatus === 'public').map(async v => ({
    id: v.id, titel: v.snippet.title, beskrivning: v.snippet.description, publicerad: v.snippet.publishedAt,
    sekunder: sek(v.contentDetails.duration), short: await arShort(v.id),
  })));
  videor.sort((a, b) => b.publicerad.localeCompare(a.publicerad));
  const finns = new Set(videor.map(v => v.id));
  const spellistor = await Promise.all((await alla('playlists', { part: 'snippet', channelId: kanal.id })).map(async p => ({
    id: p.id, titel: p.snippet.title, beskrivning: p.snippet.description,
    videor: (await alla('playlistItems', { part: 'contentDetails', playlistId: p.id })).map(i => i.contentDetails.videoId).filter(id => finns.has(id)),
  })));
  const d = { hamtad: new Date().toISOString(), kanal: { id: kanal.id, titel: kanal.snippet.title }, videor, spellistor };
  await fs.writeFile(DATA, JSON.stringify(d, null, 1));
  return d;
}

// ---------- text ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rubrik = s => esc(s).replace(/Pop-up-\p{L}+/gu, '<span style="white-space:nowrap">$&</span>');   // bryts inte mitt i ordet
const utanEmoji = s => s.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim();
const MELLANEMOJI = /(?<=\S)\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*(?=\S)/gu;
const TRANS = { ...(sprak === 'de' && { ä: 'ae', ö: 'oe', ü: 'ue' }), ß: 'ss', ł: 'l' };   // det som NFD inte delar upp rätt
const slug = s => s.toLowerCase().replace(/[äöüßł]/g, c => TRANS[c] || c).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const stycken = t => t.split(/\n\s*\n/).map(p => p.split('\n').filter(r => !/https?:\/\/|lillakritan\.se|^\s*#|^\s*\d{1,2}:\d\d/.test(r)).join(' ').replace(/(^|\s)#\S+/g, '').trim()).filter(p => p && !/^(kapitel|chapters)\s*:?$/i.test(p));
const kortare = (t, n = 155) => {
  if (t.length <= n) return t;
  const bit = t.slice(0, n), slut = Math.max(bit.lastIndexOf('. '), bit.lastIndexOf('! '), bit.lastIndexOf('? '), /[.!?]$/.test(bit) ? n - 1 : -1);
  return slut >= 50 ? bit.slice(0, slut + 1) : bit.slice(0, bit.lastIndexOf(' ')) + ' …';   // hela meningar, annars ord
};
const forsta = t => (t.match(/^.*?[.!?](\s|$)/) || [t])[0].trim();
const minuter = s => L.min(Math.max(1, Math.round(s / 60)));
const datum = iso => new Date(iso).toLocaleDateString(L.datumSprak, { day: 'numeric', month: 'long', year: 'numeric' });
const ar = new Date().getFullYear();

// ---------- data till sidor ----------
// Kritfärger som klarar WCAG AA (4.5:1) med sin textfärg: djupare toner med vit text, ljusa med mörk.
const PALETT = ['#c4302b', '#247a6b', '#2468b8', '#f0802a', '#c42a6c', '#5DB85C', '#7448b0', '#f6c53b'];
const MORK_TEXT = new Set(['#f0802a', '#5DB85C', '#f6c53b']);
const farger = t => `--c:${t.farg};--t:${MORK_TEXT.has(t.farg) ? '#2b2723' : '#fff'}`;
const anvanda = new Set();
// sort: videor och teman ligger i var sin mapp, så ett tema får heta som en video ("Color Songs")
const unik = (s, id, sort = '') => { let u = s || id.toLowerCase(); if (anvanda.has(sort + u)) u += '-' + id.slice(-4).toLowerCase(); anvanda.add(sort + u); return u; };

const videor = data.videor.map(v => {
  // En emoji mitt i undertiteln skiljer två led åt på YouTube ("Kaninen har kalas 🐰 Lär dig alfabetet"): här blir den ett tankstreck.
  const delar = L.titeldelar(v.titel).map((p, i) => utanEmoji(i ? p.replace(/(^|\s)#\S+/g, '').trim().replace(MELLANEMOJI, ' – ') : p)).filter(p => p && !/^(lilla kritan|tiny crayon tv|kleine kreide|mała kredka)$/i.test(p));
  const ratt = delar[0] || utanEmoji(v.titel);   // adressen görs av det här namnet, så att gamla länkar håller
  return { ...v, ratt, namn: ratt.replace(/(^|\s)#\S+/g, '').trim() || ratt, under: delar.slice(1).join(' – '), text: stycken(v.beskrivning), teman: [] };
});
// Heter flera videor lika får den första den rena adressen och de andra ett id. Äldst först, så att adresserna inte byter ägare när en ny kommer.
// Svenska och engelska går nyast först som förut: deras adresser ligger redan ute.
(['sv', 'en'].includes(sprak) ? videor : videor.toReversed()).forEach(v => v.sida = `${L.vagar.video}${unik(slug(v.ratt), v.id)}/`);
// Miniatyrer: sparas i .bilder/ (cache) och kopieras in sist, så att sidan inte hämtar något från Google.
// Sidorna visar WebP (en tredjedel så tung som JPEG), delningsbilden (og:image) är JPEG. Finns ingen WebP visas JPEG.
// Stående klipp finns bara i 1080×1920 hos YouTube (upp till 450 kB även som WebP), så cwebp krymper dem till 540 px bredd.
// Saknas cwebp (brew install webp / apt install webp) används YouTubes stora WebP.
await fs.mkdir('.bilder', { recursive: true });
const finns = fil => fs.access(fil).then(() => true, () => false);
const hamtaBild = async (fil, adresser) => {
  if (await finns(fil)) return true;
  for (const a of adresser) { const r = await fetch(`https://i.ytimg.com/${a}`).catch(() => ({})); if (r.ok) { await fs.writeFile(fil, Buffer.from(await r.arrayBuffer())); return true; } }
  return false;
};
const krymp = (fran, till) => new Promise(klar => execFile('cwebp', ['-quiet', '-resize', '540', '0', '-q', '70', fran, '-o', till], fel => klar(!fel)));
await Promise.all(videor.map(async v => {
  const namn = v.short ? ['oardefault', 'hqdefault'] : ['maxresdefault', 'hqdefault'];   // oardefault = stående 1080×1920
  const cache = `.bilder/${v.id}${v.short ? '-staende' : ''}`, liten = cache + '-540.webp';   // eget namn: gamla liggande short-bilder i cachen används inte
  v.jpg = cache + '.jpg';
  const harJpg = await hamtaBild(v.jpg, namn.map(n => `vi/${v.id}/${n}.jpg`));
  v.webp = v.short && harJpg && (await finns(liten) || await krymp(v.jpg, liten)) ? liten
    : await hamtaBild(cache + '.webp', [`vi_webp/${v.id}/${namn[0]}.webp`]) && cache + '.webp';
}));
const V = Object.fromEntries(videor.map(v => [v.id, v]));
const dolda = new Set([...(S.dolda || []), S.mixar]);
const teman = data.spellistor.filter(p => !dolda.has(p.id) && p.videor.length).map(p => ({ ...p, titel: utanEmoji(p.titel).replace(/\s*–\s*lilla kritan$/i, '') })).map(p => ({
  ...p, namn: p.titel.split(' – ')[0].trim(), text: S.texter?.[p.id] ? [S.texter[p.id]] : stycken(p.beskrivning),
  sida: `${L.vagar.tema}${unik(slug(p.titel), p.id, 'tema/')}/`, vids: p.videor.map(id => V[id]).filter(Boolean),
}));
// Mixar: spellistan S.mixar om sajten har en (den visas då inte som egen kategori), annars de långa videorna (12 min och längre).
const mixar = data.spellistor.find(p => p.id === S.mixar)?.videor.map(id => V[id]).filter(Boolean) || videor.filter(v => !v.short && v.sekunder >= 12 * 60);
if (mixar.length) teman.push({ id: 'mixar', titel: L.mixarTitel, namn: L.mixarNamn, text: [S.texter?.mixar || L.mixarText], sida: `${L.vagar.tema}${unik(L.vagar.mixar, 'mixar', 'tema/')}/`, vids: mixar });
const T = Object.fromEntries(teman.map(t => [t.id, t]));
teman.forEach(t => t.vids.forEach(v => v.teman.push(t)));
const langa = videor.filter(v => !v.short), korta = videor.filter(v => v.short);
const valda = lista => (lista?.length ? lista.map(id => T[id]).filter(Boolean) : null);
const startteman = valda(S.startsida) || [...teman].sort((a, b) => b.vids.length - a.vids.length).slice(0, 6);
[...startteman, ...teman.filter(t => !startteman.includes(t))].forEach((t, i) => { t.farg = PALETT[i % PALETT.length]; });   // huvudtemana får olika färger
const omslagen = new Set();   // varje tema får en egen omslagsbild, så två kort inte visar samma video
[...startteman, ...teman.filter(t => !startteman.includes(t))].forEach(t => { t.omslag = t.vids.find(v => !omslagen.has(v.id)) || t.vids[0]; omslagen.add(t.omslag.id); });
const filterteman = (valda(S.filter) || startteman).filter(t => t.vids.some(v => !v.short));   // "Alla videor" visar inte shorts
const namnAntal = videor.reduce((m, v) => (m[v.namn] = (m[v.namn] || 0) + 1, m), {});
// Kanalen som en sak med eget id, så att sökmotorer och AI-tjänster ser att alla sidor hör till samma kanal.
const KANAL_ID = { '@type': 'Organization', '@id': S.url + '#kanal', name: L.namn };
const KANAL = { ...KANAL_ID, url: S.url, description: L.omIngress, logo: S.url + 'apple-touch-icon.png', sameAs: [S.youtube], founder: { '@type': 'Person', name: 'Sanna Granqvist' }, ...(S.kontakt && { email: S.kontakt }) };
const smulor = (...steg) => ({ '@type': 'BreadcrumbList', itemListElement: [[L.namn, ''], ...steg].map(([name, s], i) => ({ '@type': 'ListItem', position: i + 1, name, item: S.url + s })) });
// "Nytt!" på de tre senaste videorna, om de är yngre än två veckor. (Alla under två veckor blev alla, med nya videor varje dag.)
const nya = new Set(langa.slice(0, 3).filter(v => NU - new Date(v.publicerad) < 14 * 864e5));
const nytt = v => nya.has(v);

// ---------- bitar ----------
const bild = v => `${BAS}bilder/${v.id}.${v.webp ? 'webp' : 'jpg'}`;
const lank = s => BAS + s;
const VERS = { L: ['M14 -168 Q10 -80 14 -4 Q48 -9 84 -2', 86], I: ['M18 -170 Q22 -84 18 0', 36], A: ['M2 0 Q26 -88 48 -172 Q72 -86 96 0 M24 -60 Q50 -66 76 -58', 98],
  K: ['M14 -170 Q11 -84 16 0 M88 -168 Q52 -122 20 -82 Q56 -40 92 0', 94], R: ['M14 0 Q12 -86 14 -170 Q90 -178 90 -126 Q88 -86 20 -86 Q58 -44 92 0', 96],
  T: ['M2 -164 Q50 -172 98 -167 M50 -168 Q47 -84 52 0', 100], N: ['M14 0 Q12 -86 14 -170 Q50 -84 86 0 Q83 -86 88 -170', 102],
  Y: ['M4 -170 Q28 -122 50 -86 Q72 -122 96 -170 M50 -86 Q48 -40 51 0', 100], C: ['M90 -150 Q70 -174 46 -170 Q6 -160 6 -86 Q6 -6 50 -2 Q76 0 92 -22', 96],
  O: ['M50 -170 Q4 -168 6 -86 Q8 -2 50 -2 Q94 -2 94 -86 Q94 -170 50 -168', 100],
  Ł: ['M24 -168 Q20 -80 24 -4 Q58 -9 94 -2 M2 -66 Q28 -84 58 -106', 96], E: ['M14 -170 Q10 -84 14 -4 Q48 -9 84 -2 M16 -166 Q50 -172 84 -167 M16 -86 Q44 -92 72 -87', 86],
  D: ['M14 0 Q12 -86 14 -170 Q98 -172 98 -86 Q98 0 14 -2', 102], M: ['M10 0 Q12 -86 20 -170 Q40 -112 64 -58 Q88 -112 108 -170 Q115 -86 118 0', 128] };
// Logotypen som på YouTube-bannern (sångintro v2 i Lilla-kritan: produktion/youtube/sang-intro-v2): gräddvita versaler i krita
// med röd kant, mörkröd kant nedåt och ljus kant uppåt, och den röda kritan efter namnet.
const logo = (() => {
  let x = 0, n = 0; const lager = ['', '', '', '', ''];
  for (const ch of L.logoOrd) {
    if (ch === ' ') { x += 50; continue; }
    const [d, b] = VERS[ch], pos = `translate(${x} ${(n % 2) * -6}) rotate(${(n % 3 - 1) * 2.2} 50 -85)`;
    [['#873333', 54, ' translate(5 13)'], ['#ec8378', 54, ' translate(-2 -3)'], ['#e2402f', 54, ''], ['#fbe6d2', 30, ''], ['#fff7e6', 30, '']]
      .forEach(([c, w, tr], i) => { lager[i] += `<path transform="${pos}${tr}" d="${d}" stroke="${c}" stroke-width="${w}"/>`; });
    x += b + 22; n++;
  }
  const kropp = 'M-330 -80Q-350 -80 -350 -60V60Q-350 80 -330 80H190L360 18Q384 0 360 -18L190 -80Z';
  const krita = `<g class="logo-krita" transform="translate(${x + 52} 32) rotate(118) scale(.36 .5) translate(-372 0)"><path d="${kropp}" fill="#fff" stroke="#fff" stroke-width="44" stroke-linejoin="round"/><path d="${kropp}" fill="#e2402f"/><path d="M-250 -80H130V80H-250Z" fill="#f7e7bd"/><path d="M-205 -80Q-191 0 -205 80M85 -80Q99 0 85 80" fill="none" stroke="#e2402f" stroke-width="18"/></g>`;
  return `<svg class="logo" viewBox="-32 -208 ${x + 170} 250" role="img" aria-label="${L.namn}"><g class="logo-kant"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${lager.slice(0, 4).join('')}<g class="koka" filter="url(#vax)">${lager[4]}</g></g>${krita}</g></svg>`;
})();
const vaxFilter = (id, a, b) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="${a}" result="korn"/><feColorMatrix in="korn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -6 0 0 0 4.2" result="tand"/><feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll"/><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="${b}" result="kant"/><feDisplacementMap in="fyll" in2="kant" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>`;
let streckNr = 0;
const streck = () => { const y = k => (4 + ((streckNr * 7 + k * 3) % 5)).toFixed(0); streckNr++;
  return `<svg class="streck" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 ${y(1)} Q30 ${y(2)} 55 ${y(3)} T98 ${y(4)}" filter="url(#vax)"/></svg>`; };
const navlank = (href, txt, c) => `<a href="${href}" style="--c:${c}">${txt}${streck()}</a>`;

const spelData = v => `data-id="${v.id}" data-namn="${esc(v.namn)}"${v.short ? ' data-short' : ''}`;
const kort = (v, i = 0) => `<a class="vid" href="${lank(v.sida)}" ${spelData(v)} data-teman="${v.teman.map(t => t.id).join(' ')}">
  ${nytt(v) ? `<span class="ny">${L.nytt}</span>` : ''}<span class="thumb"><img src="${bild(v)}" alt="" loading="lazy" width="480" height="270"><span class="spela" aria-hidden="true"></span></span>
  <span class="kort-t">${esc(v.namn)}</span>${v.under ? `<span class="kort-k">${esc(v.under)}</span>` : ''}</a>`;
const kortKort = (v, i = 0) => `<a class="vid kort-short" href="${lank(v.sida)}" ${spelData(v)}><span class="thumb"><img src="${bild(v)}" alt="${esc(v.namn)}" loading="lazy" width="270" height="420"></span></a>`;
const temakort = t => `<a class="tema" href="${lank(t.sida)}" style="${farger(t)}">
  <span class="pic"><img src="${bild(t.omslag)}" alt="" loading="lazy" width="480" height="270"></span>
  <span class="tema-t">${rubrik(t.namn)}</span><span class="tema-k">${esc(kortare(forsta(t.text[0] || ''), 90))}</span><span class="antal">${L.antal(t.vids.length)}</span></a>`;
const rutnat = (vs, klass = 'rutnat') => `<div class="${klass}">${vs.map(klass === 'shorts' ? kortKort : kort).join('')}</div>`;

const PREN = `<a class="knapp pren" href="${S.youtube}?sub_confirmation=1">${L.prenumerera}</a>`;

// TV-läge: alla långa videor i blandad ordning, i helskärm (sajt.js blandar)
const TV = `<button class="knapp ghost tv-knapp" type="button" data-tv="${langa.map(v => v.id).join(',')}">${L.spelaAlla}</button>`;

// Systersajterna i menyn, sidfoten och på Om-sidan, var och en på sitt eget språk
const syskonLank = s => `<a href="${s.url}" hreflang="${s.sprak}" lang="${s.sprak}">${s.ord}: ${s.namn}</a>`;
const syskonLi = SYSKON.map(s => `<li>${syskonLank(s)}</li>`).join('');

function sida({ sokvag, titel, beskrivning, innehall, ogbild, jsonld, andrad }) {
  const url = S.url + sokvag;
  return [sokvag, `<!doctype html>
<html lang="${L.lang}" style="--laddar:${esc(JSON.stringify(L.laddar))}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(kortare(beskrivning))}">
<link rel="canonical" href="${url}">${sokvag === '' && S.bing ? `\n<meta name="msvalidate.01" content="${S.bing}">` : ''}${sokvag === '' ? '\n' + SAJTER.map(s => `<link rel="alternate" hreflang="${s.sprak}" href="${s.url}">`).join('') : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${L.namn}"><meta property="og:locale" content="${L.ogLocale}">
<meta property="og:title" content="${esc(titel)}"><meta property="og:description" content="${esc(kortare(beskrivning))}"><meta property="og:url" content="${url}">
${(ogbild ||= langa[0]?.id) ? `<meta property="og:image" content="${S.url}bilder/${ogbild}.jpg"><meta property="og:image:alt" content="${esc(titel)}"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="preload" href="${BAS}typsnitt/fredoka-600-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${BAS}stil.css">
<link rel="stylesheet" href="${BAS}effekter.css">
<script>document.documentElement.classList.add('js');window.ORD=${JSON.stringify(L.js).replace(/</g, '\\u003c')}</script>
<link rel="icon" href="${BAS}ikon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${BAS}apple-touch-icon.png">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${vaxFilter('vax', 3, 5)}${vaxFilter('vax2', 17, 21)}${vaxFilter('vax3', 29, 33)}</svg>
<a class="hoppa" href="#innehall">${L.hoppa}</a>
<header class="topp wrap">
  <a class="hem" href="${BAS}" aria-label="${L.startsidan}">${logo}</a>
  <nav class="nav" aria-label="${L.huvudmeny}">${navlank(lank(L.vagar.videor), L.allaVideor, '#e23d36')}${korta.length ? navlank(lank(L.vagar.korta), L.kortaKlipp, '#2f7fd6') : ''}${navlank(lank(L.vagar.om), L.foraldrar, '#5DB85C')}</nav>
  ${PREN}
  <button class="menyknapp" aria-expanded="false" aria-controls="meny"><span class="ikon" aria-hidden="true"><i></i><i></i><i></i></span><b>${L.js.meny}</b></button>
</header>
<div class="meny" id="meny" hidden>
  <nav class="wrap meny-ruta" aria-label="${L.teman}">
    <div>
      <p class="meny-rubrik">${L.menyRubrik}</p>
      <ul class="meny-teman">${startteman.map((t, i) => `<li style="--i:${i}"><a href="${lank(t.sida)}" style="${farger(t)}"><span class="pic"><img src="${bild(t.omslag)}" alt="" loading="lazy" width="480" height="270"></span><span class="namn">${rubrik(t.namn)}</span><span class="antal">${L.antal(t.vids.length)}</span></a></li>`).join('')}</ul>
    </div>
    <div>
      ${teman.length > startteman.length ? `<p class="meny-rubrik">${L.flerKategorier}</p><ul class="meny-fler">${teman.filter(t => !startteman.includes(t)).map((t, i) => `<li style="--i:${i + startteman.length}"><a href="${lank(t.sida)}">${esc(t.titel)}</a></li>`).join('')}</ul>` : ''}
      <p class="meny-rubrik">${L.mer}</p>
      <ul class="meny-ovrigt"><li>${TV.replace('knapp ghost tv-knapp', 'tv-knapp')}</li><li><a href="${lank(L.vagar.videor)}">${L.allaVideor}</a></li><li><a href="${lank(L.vagar.om)}">${L.foraldrar}</a></li>${L.fragor ? `<li><a href="${lank(L.vagar.fragor)}">${L.fragor.lank}</a></li>` : ''}${syskonLi}</ul>
    </div>
  </nav>
</div>
<main id="innehall" class="wrap">
${innehall}
</main>
<footer class="fot wrap">
  <div>${logo}<p>${L.sidfot}</p></div>
  <nav class="fot-lankar" aria-label="${L.sidfotMeny}">
    <div><p class="fot-rubrik">${L.kategorier}</p><ul>${startteman.filter(t => t.namn.toLowerCase() !== L.kortaKlipp.toLowerCase()).map(t => `<li><a href="${lank(t.sida)}">${esc(t.namn)}</a></li>`).join('')}</ul></div>
    <div><p class="fot-rubrik">${L.mer}</p><ul><li><a href="${lank(L.vagar.videor)}">${L.allaVideor}</a></li>${korta.length ? `<li><a href="${lank(L.vagar.korta)}">${L.kortaKlipp}</a></li>` : ''}<li><a href="${lank(L.vagar.om)}">${L.om}</a></li>${L.fragor ? `<li><a href="${lank(L.vagar.fragor)}">${L.fragor.lank}</a></li>` : ''}${S.kontakt ? `<li><a href="${lank(L.vagar.om)}#kontakt">${L.kontakt}</a></li>` : ''}${syskonLi}<li><a href="${S.youtube}?sub_confirmation=1">${L.prenumereraYoutube}</a></li></ul></div>
  </nav>
  <p class="liten">© ${ar} ${L.namn}. ${L.ingenReklam}</p>
</footer>
<dialog class="tv" id="tv" aria-label="${L.tvLage}"><div class="ruta"></div><form method="dialog"><button class="stang" aria-label="${L.stangTv}"><span class="ikon" aria-hidden="true"><i></i><i></i><i></i></span></button></form></dialog>
<dialog class="spelruta" id="spelruta" aria-labelledby="spelruta-t">
  <div class="spelruta-topp"><h2 id="spelruta-t"></h2><form method="dialog"><button class="stang" aria-label="${L.stangVideon}"><span class="ikon" aria-hidden="true"><i></i><i></i><i></i></span></button></form></div>
  <div class="ruta"></div>
  <p class="knappar"><button class="knapp nasta" type="button">${L.nastaVideo}</button>${PREN.replace('knapp pren', 'knapp ghost pren')}<a class="knapp ghost om-video" href="">${L.merOmVideon}</a></p>
</dialog>
<script src="${BAS}sajt.js" defer></script>
<script src="${BAS}effekter.js" defer></script>
</body>
</html>
`, andrad];
}

// ---------- sidor ----------
const sidor = [];
const senast = langa[0];
// Kritan ritar en sol vid toppens video (ritas fram en gång, se stil.css)
const KLOTTER = `<svg class="klotter sol" viewBox="0 0 120 120" aria-hidden="true"><path pathLength="1" d="M60 36c13 0 24 11 24 24s-11 24-24 24-24-11-24-24 10-23 23-24"/><path pathLength="1" d="M60 8v14M60 98v14M8 60h14M98 60h14M23 23l10 10M87 87l10 10M97 23 87 33M33 87l-10 10"/></svg>`;
const FORALDRAR = `<section class="foraldrar">
  <h2>${L.foraldrar}</h2>
  <p>${L.foraldrarText}</p>
  <p class="knappar"><a class="knapp ghost" href="${lank(L.vagar.om)}">${L.om}</a>${L.fragor ? `<a class="knapp ghost" href="${lank(L.vagar.fragor)}">${L.fragor.lank}</a>` : ''}<a class="knapp ghost" href="${S.youtube}">${L.youtubeKanalen}</a></p></section>`;

// Julkalendern: nedräkning fram till start, sedan luckorna, borta efter slut. sajt.js byter läge utan ny bygg.
const JUL = S.julkalender, julLage = !JUL || NU >= +new Date(JUL.slut) ? '' : NU >= +new Date(JUL.start) ? 'pagar' : 'snart';
const LUCKA = new RegExp(`${L.lucka} (\\d+)`, 'i');
const luckor = JUL ? videor.filter(v => v.titel.includes(JUL.titel)).sort((a, b) => (+a.titel.match(LUCKA)?.[1] || 0) - (+b.titel.match(LUCKA)?.[1] || 0)) : [];
const JULSEKTION = julLage && `<section class="jul ${julLage}" data-start="${JUL.start}" data-slut="${JUL.slut}">
  <svg class="jul-gran" viewBox="0 0 200 240" aria-hidden="true"><path class="g" pathLength="1" d="M100 40 58 104h22l-36 50h26l-42 56h144l-42-56h26l-36-50h22z"/><path class="s" pathLength="1" d="M90 210v22h20v-22"/><path class="k" pathLength="1" d="M66 128q34 14 70-6M52 178q48 18 98-8"/><path class="t" pathLength="1" d="M100 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z"/></svg>
  <h2>${L.julRubrik}</h2>
  <div class="jul-snart">
    <p class="under">${L.julSnart}</p>
    <p class="nedrakning"><span><b data-d>–</b> <i>${L.js.dagar}</i></span><span><b data-h>–</b> <i>${L.js.timmar}</i></span><span><b data-m>–</b> <i>${L.js.minuter}</i></span></p>
  </div>
  <div class="jul-pagar">
    <p class="under">${L.julPagar}</p>
    ${luckor.length ? rutnat(luckor, luckor.every(v => v.short) ? 'shorts' : 'rutnat') : `<p>${L.julTom}</p>`}
  </div>
</section>`;

sidor.push(sida({
  sokvag: '', titel: L.startTitel, andrad: videor.map(v => v.publicerad).sort().at(-1),
  beskrivning: L.startBesk,
  ogbild: senast.id,
  jsonld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', name: L.namn, url: S.url, inLanguage: L.lang, publisher: KANAL_ID }, KANAL] },
  innehall: `
<section class="hjalte">
  <div>
    <h1>${L.rubrik} <span class="understruken">${L.rubrikUnderstruken}${streck()}</span></h1>
    <p class="ingress">${L.ingress}</p>
    <p class="knappar"><a class="knapp spela-knapp" href="${lank(senast.sida)}" ${spelData(senast)}>${L.spelaSenaste}</a></p>
  </div>
  <div class="hjalte-video">${KLOTTER}${kort(senast, 1).replace('loading="lazy"', 'fetchpriority="high"')}</div>
</section>
${JULSEKTION}
<section>
  <h2>${L.kategorier}</h2>
  <p class="under">${L.kategorierText}</p>
  <div class="teman">${startteman.map(temakort).join('')}</div>
</section>
<section class="med-tv">
  <h2>${L.nyaVideor}</h2>${TV}
  <p class="under">${L.nyastForst} <a href="${lank(L.vagar.videor)}">${L.seAllaVideor}</a></p>
  ${rutnat(langa.slice(0, 6))}
</section>
${korta.length ? `<section class="band">
  <h2>${L.kortaKlipp}</h2>
  <p class="under">${L.kortaText} <a href="${lank(L.vagar.korta)}">${L.seAllaKorta}</a></p>
  ${rutnat(korta.slice(0, 6), 'shorts')}
</section>` : ''}
${FORALDRAR}`,
}));

sidor.push(sida({
  sokvag: L.vagar.videor, andrad: langa[0]?.publicerad, titel: L.videorTitel, beskrivning: L.videorBesk(langa.length),
  innehall: `<section class="med-tv"><h1>${L.allaVideor}</h1>${TV}<p class="under">${L.videorText}</p>
  <div class="chips" role="group" aria-label="${L.visaTema}"><button aria-pressed="true" data-tema="">${L.alla}</button>${filterteman.map(t => `<button aria-pressed="false" data-tema="${t.id}" style="${farger(t)}">${esc(t.namn)}</button>`).join('')}</div>
  ${rutnat(langa)}</section>`,
}));

if (korta.length) sidor.push(sida({   // polska kanalen har inga korta klipp än: sidan och länkarna kommer med det första
  sokvag: L.vagar.korta, andrad: korta[0]?.publicerad, titel: L.kortaTitel, beskrivning: L.kortaBesk,
  innehall: `<section><h1>${L.kortaKlipp}</h1><p class="under">${L.kortaText}</p>${rutnat(korta, 'shorts')}</section>`,
}));

for (const t of teman) {
  const allaKorta = t.vids.every(v => v.short), andra = startteman.filter(x => x !== t).slice(0, 3);
  sidor.push(sida({
    sokvag: t.sida, titel: `${S.titlar?.[t.id] || t.titel} | ${L.namn}`, andrad: t.vids.map(v => v.publicerad).sort().at(-1), beskrivning: t.text.join(' ') || L.temaBesk(t.titel, t.vids.length),
    ogbild: t.vids[0].id,
    jsonld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: t.titel, url: S.url + t.sida,
      mainEntity: { '@type': 'ItemList', itemListElement: t.vids.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: v.namn, url: S.url + v.sida })) } }, smulor([t.titel, t.sida])] },
    innehall: `<section class="temahuvud" style="${farger(t)}"><h1>${rubrik(t.titel)}</h1>${t.text.map(p => `<p class="ingress">${esc(p)}</p>`).join('')}</section>
  <section>${rutnat(t.vids, allaKorta ? 'shorts' : 'rutnat')}</section>
  ${andra.length ? `<section><h2>${L.flerKategorier}</h2><div class="teman">${andra.map(temakort).join('')}</div></section>` : ''}`,
  }));
}

// "Vad ritar kritan?" heter lika på YouTube; emojin är det enda som skiljer dem, så den blir ett ord i titeln.
// Högst 60 tecken: namn (+ svar) (+ undertitel) | kanalens namn. Faller tillbaka på kortare delar.
// Delar flera videor namn ("Borsta tänderna med kaninen", vanlig och jul) går namn + undertitel före kanalens namn, så att sidorna inte får samma titel.
const MARKE = ` | ${L.namn}`;
const titelDel = (v, extra = '') => {
  const svar = v.namn.startsWith(L.ritar) && Object.entries(L.svar).find(([e]) => v.titel.includes(e))?.[1];
  const huvud = v.namn + (svar ? ' ' + svar : '') + extra;
  const delat = !svar && namnAntal[v.namn] > 1 && v.under;
  for (const t of [v.under && `${huvud} – ${v.under}${MARKE}`, delat && `${huvud} – ${v.under}`, delat && v.under + extra + MARKE, huvud + MARKE]) if (t && t.length <= 60) return t;
  return huvud.length <= 60 ? huvud : kortare(huvud, 60);
};
// Fortfarande lika (långt klipp och kort klipp om samma sak)? Då får det korta tillägget L.kort.
const forst = Object.fromEntries(videor.map(v => [v.id, titelDel(v)]));
const antalTitlar = Object.values(forst).reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {});
const videotitel = v => antalTitlar[forst[v.id]] > 1 && v.short ? titelDel(v, L.kort) : forst[v.id];
const sammaTitel = Object.entries(Object.groupBy(videor, videotitel)).filter(([, vs]) => vs.length > 1);
if (sammaTitel.length) console.warn('Samma sidtitel på flera videor (saknas ett svar i sprak.mjs?):\n' + sammaTitel.map(([t, vs]) => `  ${t}: ${vs.map(v => v.titel).join(' / ')}`).join('\n'));
for (const v of videor) {
  const tema = v.teman[0], mer = (tema ? tema.vids : v.short ? korta : langa).filter(x => x !== v && x.short === v.short).slice(0, 3);
  const besk = v.text.join(' ') || L.videoBesk(v.namn, v.under);
  sidor.push(sida({
    sokvag: v.sida, andrad: v.publicerad, titel: videotitel(v), beskrivning: besk, ogbild: v.id,
    jsonld: { '@context': 'https://schema.org', '@graph': [smulor(...(tema ? [[tema.titel, tema.sida]] : []), [v.namn, v.sida]), { '@type': 'VideoObject', name: v.namn, description: kortare(besk, 500),
      thumbnailUrl: [`${S.url}bilder/${v.id}.jpg`], uploadDate: v.publicerad, duration: `PT${Math.floor(v.sekunder / 60)}M${v.sekunder % 60}S`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}`, inLanguage: L.lang, isFamilyFriendly: true, publisher: KANAL_ID }] },
    innehall: `<article class="videosida${v.short ? ' ar-short' : ''}">
  <div class="spelare-ruta"><button class="spelare" data-id="${v.id}" aria-label="${L.js.spela}${esc(v.namn)}"><img src="${bild(v)}" alt="" width="1280" height="720" fetchpriority="high"><span class="spela stor" aria-hidden="true"></span></button>
  <p class="liten">${L.spelasFran}</p></div>
  <div class="videotext">
    <h1>${esc(v.namn)}</h1>${v.under ? `<p class="ingress">${esc(v.under)}</p>` : ''}
    <ul class="fakta"><li>${minuter(v.sekunder)}</li><li>${L.forBarn}</li><li>${datum(v.publicerad)}</li></ul>
    ${v.text.map(p => `<p>${esc(p)}</p>`).join('')}
    ${v.teman.length ? `<p class="temalankar">${v.teman.map(t => `<a href="${lank(t.sida)}" style="${farger(t)}">${esc(t.namn)}</a>`).join('')}</p>` : ''}
    <p class="knappar">${PREN}<a class="knapp ghost" href="https://www.youtube.com/watch?v=${v.id}">${L.sePaYoutube}</a></p>
  </div>
</article>
${mer.length ? `<section><h2>${tema ? L.merFran(esc(tema.namn)) : L.flerVideor}</h2>${rutnat(mer, v.short ? 'shorts' : 'rutnat')}</section>` : ''}`,
  }));
}

sidor.push(sida({
  sokvag: L.vagar.om, titel: L.omTitel, beskrivning: L.omBesk,
  jsonld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', url: S.url + L.vagar.om, inLanguage: L.lang, mainEntity: KANAL_ID }, KANAL, smulor([L.om, L.vagar.om])] },
  innehall: `<section class="om"><h1>${L.om}</h1>
  <p class="ingress">${L.omIngress}</p>
  <p>${L.omText}</p>
  <h2>${L.omAlder}</h2>
  <ul>${L.omAlderPunkter.map(p => `<li>${p}</li>`).join('')}</ul>
  <p>${L.omAlderTips}</p>
  <h2>${L.omVem}</h2>
  <p>${L.omVemText}</p>
  <p>${L.omSyskon}</p>
  <ul>${syskonLi}</ul>${S.kontakt ? `
  <h2 id="kontakt">${L.kontakt}</h2>
  <p>${L.kontaktText} <a href="mailto:${S.kontakt}">${S.kontakt}</a>.</p>` : ''}
  <h2>${L.omSidan}</h2>
  <p>${L.omSidanText}</p>
  <p><a class="knapp" href="${S.youtube}">${L.paYoutube}</a></p></section>`,
}));

// Frågor och svar finns på de språk som har L.fragor i sprak.mjs. En video som tagits bort från kanalen försvinner bara ur svaret.
if (L.fragor) sidor.push(sida({
  sokvag: L.vagar.fragor, titel: L.fragor.titel, beskrivning: L.fragor.besk,
  jsonld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', name: L.fragor.lank, url: S.url + L.vagar.fragor, inLanguage: L.lang, about: KANAL_ID }, KANAL, smulor([L.fragor.lank, L.vagar.fragor])] },
  innehall: `<section class="om"><h1>${L.fragor.lank}</h1><p class="ingress">${L.fragor.ingress}</p>
  ${L.fragor.lista.map(({ f, s, v = [] }) => { const vs = v.map(id => V[id]).filter(Boolean); if (vs.length < v.length) console.warn('Video saknas i frågan:', f);
    return `<h2>${f}</h2><p>${typeof s === 'function' ? s(langa.length) : s}</p>${vs.length ? rutnat(vs) : ''}`; }).join('\n  ')}</section>`,
}));

const sid404 = sida({ sokvag: '404.html', titel: L.finnsInteTitel, beskrivning: L.finnsInteBesk,
  innehall: `<section class="om"><h1>${L.finnsInteRubrik}</h1><p class="ingress">${L.finnsInteText}</p><div class="teman">${startteman.map(temakort).join('')}</div></section>` });

// ---------- skriv ----------
await fs.rm(UT, { recursive: true, force: true });
await fs.cp('statiskt', UT, { recursive: true });
for (const [sokvag, html] of sidor) {
  await fs.mkdir(`${UT}/${sokvag}`, { recursive: true });
  await fs.writeFile(`${UT}/${sokvag}index.html`, html);
}
// Flyttade sidor (sajt.json "flyttade"): den gamla adressen skickar vidare till den nya.
for (const [fran, till] of Object.entries(S.flyttade || {})) {
  await fs.mkdir(`${UT}/${fran}`, { recursive: true });
  await fs.writeFile(`${UT}/${fran}index.html`, `<!doctype html><html lang="${L.lang}"><meta charset="utf-8"><title>${L.namn}</title><link rel="canonical" href="${S.url}${till}"><meta http-equiv="refresh" content="0;url=${lank(till)}"><a href="${lank(till)}">${S.url}${till}</a></html>\n`);
}
await fs.writeFile(`${UT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sidor.map(([s, , d]) => `<url><loc>${S.url}${s}</loc>${d ? `<lastmod>${d.slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
// 404.html, robots.txt och CNAME hör till domänens rot (GitHub Pages visar bara rotens 404). En sajt i en undermapp lägger bara till sin sitemap i rotens robots.txt.
if (BAS === '/') {
  await fs.writeFile(`${UT}/404.html`, sid404[1].replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"'));
  await fs.writeFile(`${UT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
  const host = new URL(S.url).host;
  if (!host.endsWith('github.io')) await fs.writeFile(`${UT}/CNAME`, host + '\n');
} else {
  const rot = await fs.readFile('docs/robots.txt', 'utf8').catch(() => null), rad = `Sitemap: ${S.url}sitemap.xml`;
  if (rot !== null && !rot.includes(rad)) await fs.appendFile('docs/robots.txt', rad + '\n');
}

await fs.mkdir(`${UT}/bilder`, { recursive: true });
await Promise.all(videor.flatMap(v => [[v.jpg, 'jpg'], ...(v.webp ? [[v.webp, 'webp']] : [])].map(([fil, typ]) =>
  fs.copyFile(fil, `${UT}/bilder/${v.id}.${typ}`).catch(() => console.warn('ingen bild:', v.id)))));

console.log(`${sidor.length} sidor, ${langa.length} videor, ${korta.length} korta klipp, ${teman.length} teman (data: ${data.hamtad})`);

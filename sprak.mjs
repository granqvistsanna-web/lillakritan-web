// Alla texter och språkberoende värden per språk. Välj med "sprak" i konfigurationen (standard "sv").
// YouTube-titel i delar: hashtaggar bort, och en emoji mitt i en del delar som "|" ("Color Songs! 🌈 Learn Colors …")
const delaVidEmoji = t => t.replace(/(^|\s)#\S+/g, '').split(/\||(?<=\S)\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*(?=\S)/u);
// polskan har tre former: 1 film, 2–4 filmy (inte 12–14), 5 filmów
const filmow = n => `${n} ${n === 1 ? 'film' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'filmy' : 'filmów'}`;

// Alla sajter: hreflang och språklänkarna i menyn, sidfoten och på Om-sidan
export const SAJTER = [
  { sprak: 'sv', ord: 'Svenska', namn: 'Lilla Kritan', url: 'https://lillakritan.se/' },
  { sprak: 'en', ord: 'English', namn: 'Tiny Crayon TV', url: 'https://lillakritan.se/en/' },
  { sprak: 'de', ord: 'Deutsch', namn: 'Kleine Kreide', url: 'https://lillakritan.se/de/' },
  { sprak: 'pl', ord: 'Polski', namn: 'Mała Kredka', url: 'https://lillakritan.se/pl/' },
];

export default {
  sv: {
    // språk och namn
    lang: 'sv', ogLocale: 'sv_SE', datumSprak: 'sv-SE',
    namn: 'Lilla Kritan', logoOrd: 'LILLA KRITAN',
    vagar: { videor: 'videor/', korta: 'korta-klipp/', om: 'om/', fragor: 'fragor/', tema: 'tema/', video: 'video/', mixar: 'mixar' },   // adresserna på sajten

    // text och data till sidor
    titeldelar: t => t.split('|'),   // YouTube-titeln: namn | undertitel | kanal
    min: n => `${n} min`,
    mixarTitel: 'Mixar – långa stunder', mixarNamn: 'Mixar',
    mixarText: 'Långa videor med många sånger och sagor i följd.',

    // bitar: kort, sidhuvud, meny, sidfot och spelare
    nytt: 'Nytt!',
    antal: n => `${n} ${n === 1 ? 'video' : 'videor'}`,
    prenumerera: 'Prenumerera',
    spelaAlla: 'Spela alla videor',
    hoppa: 'Hoppa till innehållet',
    startsidan: 'Lilla Kritan, startsidan',
    huvudmeny: 'Huvudmeny',
    allaVideor: 'Alla videor', kortaKlipp: 'Korta klipp', foraldrar: 'För föräldrar',
    teman: 'Teman',
    menyRubrik: 'Vad vill ni titta på?',
    flerKategorier: 'Fler kategorier',
    mer: 'Mer',
    sidfot: 'Barnsånger och sagor för barn 1–4 år.',
    prenumereraYoutube: 'Prenumerera på YouTube',
    sidfotMeny: 'Sidfot',
    om: 'Om Lilla Kritan',
    ingenReklam: 'Sidan har ingen reklam och inga spårningscookies.',
    tvLage: 'TV-läge', stangTv: 'Stäng TV-läget', stangVideon: 'Stäng videon',
    nastaVideo: 'Nästa video', merOmVideon: 'Mer om videon',
    laddar: 'Videon laddas',

    // föräldrarutan
    foraldrarText: 'Här finns ingen reklam och inga spårningscookies. Videorna ligger på YouTube och laddas först när ni trycker på en video.',
    youtubeKanalen: 'YouTube-kanalen',

    // julkalendern
    lucka: 'Lucka',
    julRubrik: 'Lilla Kritans julkalender',
    julSnart: 'En ny lucka varje morgon från 1 december till julafton. Första luckan öppnas om',
    julPagar: 'En ny lucka varje morgon fram till julafton.',
    julTom: 'Första luckan öppnas snart.',

    // startsidan
    startTitel: 'Barnsånger, sagor och lekar för barn 1–4 år | Lilla Kritan',
    startBesk: 'Tecknade barnsånger och sagor på svenska för barn 1–4 år. Sjung med, lek tittut och gissa vad kritan ritar. Egna sånger, ingen reklam på sidan.',
    rubrik: 'Barnsånger och sagor för', rubrikUnderstruken: 'de minsta',
    ingress: 'Tecknade sånger och sagor på svenska för barn 1–4 år. Sjung med, lek tittut och gissa vad kritan ritar.',
    spelaSenaste: 'Spela senaste videon',
    kategorier: 'Kategorier',
    kategorierText: 'Välj en kategori för att se alla videor i den.',
    nyaVideor: 'Nya videor',
    nyastForst: 'Nyast först.',
    seAllaVideor: 'Se alla videor',
    kortaText: 'Klipp på någon minut: gissa vad kritan ritar, lek tittut och dansa.',
    seAllaKorta: 'Se alla korta klipp',

    // alla videor
    videorTitel: 'Alla videor – Lilla Kritan',
    videorBesk: n => `Alla ${n} videor från Lilla Kritan: barnsånger, sagor och berättelser för barn 1–4 år, nyast först.`,
    videorText: 'Nyast först. Tryck på en kategori för att bara visa de videorna.',
    visaTema: 'Visa tema', alla: 'Alla',

    // korta klipp
    kortaTitel: 'Korta klipp – Lilla Kritan',
    kortaBesk: 'Korta klipp för barn 1–4 år: gissa vad kritan ritar, lek tittut och dansa.',

    // tema
    temaBesk: (titel, n) => `${titel}: ${n} videor från Lilla Kritan för barn 1–4 år.`,

    // video: emojin i titeln blir ett ord efter frågan i "ritar"
    ritar: 'Vad ritar kritan',
    svar: { '🐿': 'ekorren', '🦔': 'igelkotten', '🐝': 'biet', '🦉': 'ugglan', '🐭': 'musen', '🐸': 'grodan', '🐖': 'grisen', '⚽': 'bollen', '☀': 'solen', '🚗': 'bilen', '🐄': 'kon', '⛵': 'båten',
      '🍦': 'glassen', '⛄': 'snögubben', '🚜': 'traktorn', '🐶': 'hunden', '⚖': 'gungbrädan', '🚲': 'cykeln', '🐱': 'katten', '🪏': 'spaden', '✈': 'flygplanet', '🦆': 'ankan',
      '🏖': 'sandlådan', '🐔': 'hönan', '🪣': 'hinken', '🚂': 'tåget', '🐴': 'hästen', '🛝': 'rutschkanan', '🚒': 'brandbilen', '🐑': 'fåret', '🌳': 'gungan', '🚌': 'bussen' },
    kort: ' (kort)',
    videoBesk: (namn, under) => `${namn} – ${under || 'en video från Lilla Kritan'} för barn 1–4 år.`,
    spelasFran: 'Videon spelas från YouTube när du trycker på den.',
    forBarn: 'För barn 1–4 år',
    sePaYoutube: 'Se på YouTube',
    merFran: namn => `Mer från ${namn}`,
    flerVideor: 'Fler videor',

    // om
    omTitel: 'Om Lilla Kritan – för föräldrar',
    omBesk: 'Lilla Kritan gör tecknade barnsånger och sagor på svenska för barn 1–4 år. Om hur videorna är gjorda för små barn, vem som gör dem och kontakt.',
    omIngress: 'Lilla Kritan gör tecknade barnsånger och sagor på svenska för barn ungefär 1–4 år.',
    omText: 'En krita ritar, och teckningen vaknar till liv. Här finns sånger att sjunga med i, vardagsberättelser om att bada, äta och sova, tittut, Kritans ABC och korta klipp där kritan ritar och barnet gissar vad det blir.',
    omAlder: 'Gjort för barn 1–4 år',
    omAlderPunkter: [
      'En sak händer i taget. Meningarna är korta och orden kommer tillbaka många gånger.',
      'Det finns pauser där barnet hinner svara, sjunga med, räkna och vinka.',
      'Inget är läskigt. När något blir svårt hjälper kompisarna till.',
      'De flesta videor är 2–5 minuter. Mixarna är längre, från en kvart och uppåt.',
      'Alla sånger är egna och på svenska, med enkla ord som är lätta att lära sig.',
    ],
    omAlderTips: 'Titta gärna tillsammans. Fråga vad kritan ritar, sjung med och peka på det ni ser.',
    omVem: 'Vem gör Lilla Kritan?',
    omVemText: 'Lilla Kritan görs av Sanna Granqvist. Sångerna och berättelserna är egna och skrivna för kanalen.',
    omSyskon: 'Lilla Kritan finns också på andra språk:',
    kontakt: 'Kontakt',
    kontaktText: 'Har du en fråga, en idé eller har du hittat något som är fel? Skriv till',
    omSidan: 'Om sidan',
    omSidanText: 'Här finns ingen reklam och inga spårningscookies. Videorna ligger på YouTube och laddas först när du trycker på en video.',
    paYoutube: 'Lilla Kritan på YouTube',

    // frågor och svar: hela svar som går att citera för sig (Google, ChatGPT m.fl.). v = videor som visas under svaret
    fragor: {
      lank: 'Frågor och svar',
      titel: 'Frågor och svar för föräldrar | Lilla Kritan',
      besk: 'Vad är Lilla Kritan, vilken ålder passar det för och vilka videor handlar om pottan, tandborstning, läkarbesök, läggning, färger och bokstäver?',
      ingress: 'Korta svar om Lilla Kritan, och vilka videor som passar när ni övar på något hemma.',
      lista: [
        { f: 'Vad är Lilla Kritan?', s: n => `Lilla Kritan är en svensk YouTube-kanal med tecknade barnsånger och sagor för barn 1–4 år. En krita ritar, och teckningen vaknar till liv. Kanalen görs av Sanna Granqvist och har ${n} videor utöver de korta klippen. Allt går att se gratis på YouTube och på lillakritan.se.` },
        { f: 'Finns det lugna barnprogram på svenska för små barn?', s: 'Ja. Lilla Kritans vardagssagor är berättelser på svenska i lugnt tempo, 3–5 minuter långa. En berättare pratar med ett djur i taget, meningarna är korta och det finns pauser där barnet hinner svara. Inget är läskigt.', v: ['3x3jkDgNNTs', 'jqqfrSXKnsA', 'm8vnWgYNNVU'] },
        { f: 'Finns det en barnvideo på svenska om att gå på pottan?', s: 'Ja. I Kaninen går på pottan från Lilla Kritan kissar kaninen i pottan, och barnet hjälper till att hitta toarullen. Sedan spolar kaninen och tvättar tassarna. Videon är 4 minuter och går bra att se tillsammans när ni pottränar.', v: ['1lJI3nMl3jk'] },
        { f: 'Vilken sång kan vi spela när barnet ska borsta tänderna?', s: 'Lilla Kritan har flera tandborstsånger på svenska, 2–3 minuter långa, som barnet kan borsta till. Det finns en med katten, kaninen och pandan, en med dinosaurier och en från bondgården.', v: ['TV9IVLGtR6w', 'IwpsFBglFiU', 'CQJ6o1uZojE'] },
        { f: 'Hur förbereder man ett litet barn för läkaren eller tandläkaren?', s: 'Ett sätt är att titta på en saga om besöket i förväg och prata om vad som händer. Lilla Kritan har en saga där kaninen går till doktorn och en där kaninen går till tandläkaren. Båda är på svenska och knappt 5 minuter långa.', v: ['kihH0sYVS30', '5tLmreNCAJQ'] },
        { f: 'Finns det korta godnattsagor på svenska att titta på?', s: 'Ja. Lilla Kritan har korta godnattsagor där ett djur gör sig redo för natten och barnet hjälper till att hitta nallen. De är ungefär 4 minuter långa.', v: ['PLi6DDMyiGw', 'L_FBP0kAXxw'] },
        { f: 'Hur kan barn lära sig färgerna på svenska?', s: 'Öva på en färg i taget och leta efter den hemma. Lilla Kritan har en egen sång för varje färg, till exempel röda, blå och gula sången. Alla färgsångerna finns också samlade i en video på 36 minuter.', v: ['EFhrcqzz7-Q', 'jjcVXJgd1Hk', 'u9iVuheMvVs'] },
        { f: 'Finns det videor på svenska om alfabetet för små barn?', s: 'Ja. Kritans ABC är Lilla Kritans serie om alfabetet, med en kort berättelse för varje bokstav. Avsnitten är 4–5 minuter, och det finns samlingar på 23 minuter med bokstäverna A till D och E till H.', v: ['VrvVvaZdgXY', '8cbpPkPwwLY', 'UTlRpKsys6c'] },
        { f: 'Finns Lilla Kritan på andra språk?', s: 'Ja. Lilla Kritan heter Tiny Crayon TV på engelska, Kleine Kreide på tyska och Mała Kredka på polska. Varje språk har en egen YouTube-kanal.' },
      ],
    },

    // 404
    finnsInteTitel: 'Sidan finns inte – Lilla Kritan',
    finnsInteBesk: 'Sidan finns inte.',
    finnsInteRubrik: 'Oj, den sidan finns inte',
    finnsInteText: 'Kanske har kritan suddat ut den. Välj en kategori här nedanför i stället.',

    // sajt.js (window.ORD); spela är prefixet i spelarknappens aria-label
    js: { stang: 'Stäng', meny: 'Meny', tvTitel: 'Lilla Kritan i TV-läge', spela: 'Spela ', dag: 'dag', dagar: 'dagar', timme: 'timme', timmar: 'timmar', minut: 'minut', minuter: 'minuter' },
  },

  // Tiny Crayon TV. Ingen julkalender på engelska, så jul-texterna saknas.
  en: {
    // språk och namn
    lang: 'en', ogLocale: 'en_US', datumSprak: 'en-US',
    namn: 'Tiny Crayon TV', logoOrd: 'TINY CRAYON',
    vagar: { videor: 'videos/', korta: 'short-clips/', om: 'about/', fragor: 'questions/', tema: 'category/', video: 'video/', mixar: 'mixes' },

    // text och data till sidor
    titeldelar: delaVidEmoji,
    min: n => `${n} min`,
    mixarTitel: 'Mixes – long videos', mixarNamn: 'Mixes',
    mixarText: 'Long videos with many songs and stories in a row.',

    // bitar: kort, sidhuvud, meny, sidfot och spelare
    nytt: 'New!',
    antal: n => `${n} ${n === 1 ? 'video' : 'videos'}`,
    prenumerera: 'Subscribe',
    spelaAlla: 'Play all videos',
    hoppa: 'Skip to content',
    startsidan: 'Tiny Crayon TV, home',
    huvudmeny: 'Main menu',
    allaVideor: 'All videos', kortaKlipp: 'Short clips', foraldrar: 'For parents',
    teman: 'Categories',
    menyRubrik: 'What would you like to watch?',
    flerKategorier: 'More categories',
    mer: 'More',
    sidfot: 'Songs and stories for toddlers.',
    prenumereraYoutube: 'Subscribe on YouTube',
    sidfotMeny: 'Footer',
    om: 'About Tiny Crayon TV',
    ingenReklam: 'This site has no ads and no tracking cookies.',
    tvLage: 'TV mode', stangTv: 'Close TV mode', stangVideon: 'Close the video',
    nastaVideo: 'Next video', merOmVideon: 'About this video',
    laddar: 'Loading the video',

    // föräldrarutan
    foraldrarText: 'There are no ads and no tracking cookies here. The videos are on YouTube and only load when you tap one.',
    youtubeKanalen: 'The YouTube channel',

    // startsidan
    startTitel: 'Songs and Slow Paced Stories for Toddlers | Tiny Crayon TV',
    startBesk: 'Slow paced crayon cartoons for toddlers. Sing along, learn colors and animal sounds, and guess what the crayon draws. Our own songs, no ads on the site.',
    rubrik: 'Songs and stories for', rubrikUnderstruken: 'toddlers',
    ingress: 'Slow paced crayon cartoons for toddlers. Sing along, learn colors and animal sounds, and guess what the crayon draws.',
    spelaSenaste: 'Play the latest video',
    kategorier: 'Categories',
    kategorierText: 'Pick a category to see all its videos.',
    nyaVideor: 'New videos',
    nyastForst: 'Newest first.',
    seAllaVideor: 'See all videos',
    kortaText: 'Clips of under a minute: guess what the crayon draws, help the animals look and say the words.',
    seAllaKorta: 'See all short clips',

    // alla videor
    videorTitel: 'All Videos – Tiny Crayon TV',
    videorBesk: n => `All ${n} videos from Tiny Crayon TV: songs, stories and learning videos for toddlers, newest first.`,
    videorText: 'Newest first. Tap a category to show only those videos.',
    visaTema: 'Show category', alla: 'All',

    // korta klipp
    kortaTitel: 'Short Clips – Tiny Crayon TV',
    kortaBesk: 'Short clips for toddlers: guess what the crayon draws, help the animals look and say the words.',

    // tema
    temaBesk: (titel, n) => `${titel}: ${n} videos from Tiny Crayon TV for toddlers.`,

    // video: emojin i titeln blir ett ord efter frågan i "ritar"
    ritar: 'What can it be',
    svar: { '🚜': 'A tractor', '🐶': 'A dog', '🪏': 'A shovel', '🚲': 'A bike', '🐱': 'A cat', '🏖': 'A sandbox', '✈': 'An airplane', '🦆': 'A duck', '🛝': 'A slide', '⛵': 'A boat', '🐔': 'A hen', '🪣': 'A bucket',
      '🚂': 'A train', '🐴': 'A horse', '⚖': 'A seesaw', '🚒': 'A fire truck', '🐑': 'A sheep', '🌳': 'A swing', '🚌': 'A bus', '🐖': 'A pig', '⚽': 'A ball', '🚗': 'A car', '🐄': 'A cow' },
    kort: ' (short)',
    videoBesk: (namn, under) => `${namn}${under ? ' – ' + under : ''}. A video for toddlers from Tiny Crayon TV.`,
    spelasFran: 'The video plays from YouTube when you tap it.',
    forBarn: 'For toddlers',
    sePaYoutube: 'Watch on YouTube',
    merFran: namn => `More from ${namn}`,
    flerVideor: 'More videos',

    // om
    omTitel: 'About Tiny Crayon TV – for parents',
    omBesk: 'Tiny Crayon TV makes slow paced crayon cartoons with songs and stories for toddlers. How the videos are made for toddlers, who makes them and contact.',
    omIngress: 'Tiny Crayon TV makes slow paced crayon cartoons for toddlers and preschoolers.',
    omText: 'A crayon draws, and the picture comes to life. Toddlers learn colors, animal sounds and first words with songs about colors and vehicles, and Little Animal Stories about everyday things like breakfast, bath time and bedtime.',
    omAlder: 'Made for toddlers',
    omAlderPunkter: [
      'One thing happens at a time. Sentences are short and the words come back again and again.',
      'There are pauses where your child can answer, sing along, count and wave.',
      'Nothing is scary. When something is hard, friends help.',
      'Most videos are 4 to 6 minutes. The mixes are longer, from 20 minutes up.',
      'All songs and stories are our own.',
    ],
    omAlderTips: 'Watch together when you can. Ask what the crayon is drawing, sing along and point at what you see.',
    omVem: 'Who makes Tiny Crayon TV?',
    omVemText: 'Tiny Crayon TV is made by Sanna Granqvist. The songs and stories are our own, written for the channel.',
    omSyskon: 'It is the English version of the Swedish channel Lilla Kritan. The crayon speaks other languages too:',
    kontakt: 'Contact',
    kontaktText: 'Questions, ideas, or something that looks wrong? Write to',
    omSidan: 'About this site',
    omSidanText: 'There are no ads and no tracking cookies here. The videos are on YouTube and only load when you tap one.',
    paYoutube: 'Tiny Crayon TV on YouTube',

    // questions and answers: complete answers that can be quoted on their own. v = videos shown under the answer
    fragor: {
      lank: 'Questions and answers',
      titel: 'Questions and Answers for Parents | Tiny Crayon TV',
      besk: 'What is Tiny Crayon TV, who is it for, and which videos help with potty time, brushing teeth, doctor visits, bedtime and colors?',
      ingress: 'Short answers about Tiny Crayon TV, and which videos to pick when you are practicing something at home.',
      lista: [
        { f: 'What is Tiny Crayon TV?', s: n => `Tiny Crayon TV is a YouTube channel with slow paced crayon cartoons, songs and stories for toddlers. A crayon draws, and the picture comes to life. It is made by Sanna Granqvist, has ${n} videos besides the short clips, and is the English version of the Swedish channel Lilla Kritan. Everything is free to watch on YouTube.` },
        { f: 'What are some low stimulation videos for toddlers?', s: 'Little Animal Stories from Tiny Crayon TV are slow paced, low stimulation stories for toddlers, about 5 minutes each. One narrator talks to one animal at a time, the sentences are short, and there are pauses for your child to answer. Nothing is scary.', v: ['T1L-EES9ZzI', 'oXKGuNs_C7o', '-XspU0_5JYg'] },
        { f: 'Is there a potty training video for toddlers?', s: 'Yes. In Potty Time with the Bunny from Tiny Crayon TV, the bunny uses the potty and your child helps find the toilet paper. It is a 5 minute story you can watch together while you are potty training.', v: ['5ktW2zuB7Ls', 'XiKEpjekE1I'] },
        { f: 'What can we watch while brushing teeth?', s: 'Tiny Crayon TV has a toothbrushing song with dinosaurs that lasts two and a half minutes, so your toddler can brush along. There is also a story where the fox brushes its teeth.', v: ['a72-ZAC9Fpg', '0UNggw9j9vM'] },
        { f: 'How do I prepare my toddler for a doctor visit?', s: 'One way is to watch a story about the visit beforehand and talk about what happens. In Doctor Visit with the Bunny from Tiny Crayon TV, the bunny goes to the doctor. The story is 6 minutes long.', v: ['2t_pGhvv33g'] },
        { f: 'Is there a short bedtime story video for toddlers?', s: 'Yes. In Bedtime with the Zebra from Tiny Crayon TV, the zebra gets ready for bed and your child helps find the teddy. It is a slow paced story, about 5 minutes long.', v: ['ipRRDBWUlA8'] },
        { f: 'How can toddlers learn colors?', s: 'Practice one color at a time and look for it around the house. Tiny Crayon TV has a separate song for each color, such as pink, green and brown, and a 24 minute video with several color songs in a row.', v: ['WMbwcv4m798', 'WUNGVpNaPK8', 'Q-CUuaC9X6s'] },
      ],
    },

    // 404 (används bara om sajten ligger i domänens rot)
    finnsInteTitel: 'Page not found – Tiny Crayon TV',
    finnsInteBesk: 'Page not found.',
    finnsInteRubrik: 'Oops, that page is not here',
    finnsInteText: 'Maybe the crayon erased it. Pick a category below instead.',

    // sajt.js (window.ORD); spela är prefixet i spelarknappens aria-label
    js: { stang: 'Close', meny: 'Menu', tvTitel: 'Tiny Crayon TV in TV mode', spela: 'Play ', dag: 'day', dagar: 'days', timme: 'hour', timmar: 'hours', minut: 'minute', minuter: 'minutes' },
  },

  // Kleine Kreide. Inga sånger på kanalen än, så texterna säger berättelser och gissningslekar. Tilltal "ihr", aldrig "Sie".
  de: {
    // språk och namn
    lang: 'de', ogLocale: 'de_DE', datumSprak: 'de-DE',
    namn: 'Kleine Kreide', logoOrd: 'KLEINE KREIDE',
    vagar: { videor: 'videos/', korta: 'kurze-clips/', om: 'ueber-uns/', tema: 'kategorie/', video: 'video/', mixar: 'mixe' },

    // text och data till sidor
    titeldelar: delaVidEmoji,
    min: n => `${n} Min.`,
    mixarTitel: 'Mixe – lange Videos', mixarNamn: 'Mixe',
    mixarText: 'Lange Videos mit mehreren Geschichten hintereinander.',

    // bitar: kort, sidhuvud, meny, sidfot och spelare
    nytt: 'Neu!',
    antal: n => `${n} ${n === 1 ? 'Video' : 'Videos'}`,
    prenumerera: 'Abonnieren',
    spelaAlla: 'Alle Videos abspielen',
    hoppa: 'Zum Inhalt springen',
    startsidan: 'Kleine Kreide, Startseite',
    huvudmeny: 'Hauptmenü',
    allaVideor: 'Alle Videos', kortaKlipp: 'Kurze Clips', foraldrar: 'Für Eltern',
    teman: 'Kategorien',
    menyRubrik: 'Was möchtet ihr anschauen?',
    flerKategorier: 'Weitere Kategorien',
    mer: 'Mehr',
    sidfot: 'Gezeichnete Geschichten für kleine Kinder.',
    prenumereraYoutube: 'Auf YouTube abonnieren',
    sidfotMeny: 'Fußzeile',
    om: 'Über Kleine Kreide',
    ingenReklam: 'Auf dieser Seite gibt es keine Werbung und keine Tracking-Cookies.',
    tvLage: 'TV-Modus', stangTv: 'TV-Modus schließen', stangVideon: 'Video schließen',
    nastaVideo: 'Nächstes Video', merOmVideon: 'Mehr zum Video',
    laddar: 'Das Video wird geladen',

    // föräldrarutan
    foraldrarText: 'Hier gibt es keine Werbung und keine Tracking-Cookies. Die Videos liegen auf YouTube und werden erst geladen, wenn ihr eines antippt.',
    youtubeKanalen: 'Der YouTube-Kanal',

    // startsidan
    startTitel: 'Geschichten und Zeichentrick für Kleinkinder | Kleine Kreide',
    startBesk: 'Gezeichnete Geschichten für kleine Kinder von etwa 1 bis 4 Jahren: baden, Zähne putzen, Tiere auf dem Bauernhof und Ratespiele. Keine Werbung auf der Seite.',
    rubrik: 'Gezeichnete Geschichten für', rubrikUnderstruken: 'die Kleinsten',
    ingress: 'Ein Malstift malt, und das Bild wird lebendig. Besucht die Tiere, blättert im Pop-up-Buch und ratet, was der Malstift malt.',
    spelaSenaste: 'Neuestes Video abspielen',
    kategorier: 'Kategorien',
    kategorierText: 'Wählt eine Kategorie und seht alle Videos dazu.',
    nyaVideor: 'Neue Videos',
    nyastForst: 'Die neuesten zuerst.',
    seAllaVideor: 'Alle Videos ansehen',
    kortaText: 'Clips unter einer Minute: Ratet mit, was der Malstift malt.',
    seAllaKorta: 'Alle kurzen Clips ansehen',

    // alla videor
    videorTitel: 'Alle Videos – Kleine Kreide',
    videorBesk: n => `Alle ${n} Videos von Kleine Kreide: gezeichnete Geschichten für kleine Kinder, die neuesten zuerst.`,
    videorText: 'Die neuesten zuerst. Tippt auf eine Kategorie, um nur diese Videos zu sehen.',
    visaTema: 'Kategorie anzeigen', alla: 'Alle',

    // korta klipp
    kortaTitel: 'Kurze Clips – Kleine Kreide',
    kortaBesk: 'Kurze Ratespiele für Kleinkinder: Der Malstift malt, Strich für Strich, und ihr ratet mit.',

    // tema
    temaBesk: (titel, n) => `${titel}: ${n} ${n === 1 ? 'Video' : 'Videos'} von Kleine Kreide für kleine Kinder.`,

    // video: emojin i titeln blir ett ord efter frågan i "ritar"
    ritar: 'Was malt der Malstift',
    svar: { '🐿': 'Das Eichhörnchen', '🦔': 'Den Igel', '🐝': 'Die Biene', '🦉': 'Die Eule', '🐭': 'Die Maus', '🐸': 'Den Frosch', '🐖': 'Das Schwein', '⚽': 'Den Ball', '☀': 'Die Sonne', '🚗': 'Das Auto', '🐄': 'Die Kuh', '⛵': 'Das Boot',
      '🍦': 'Das Eis', '⛄': 'Den Schneemann', '🚜': 'Den Traktor', '🐶': 'Den Hund', '⚖': 'Die Wippe', '🚲': 'Das Fahrrad', '🐱': 'Die Katze', '🪏': 'Die Schaufel', '✈': 'Das Flugzeug', '🦆': 'Die Ente',
      '🏖': 'Den Sandkasten', '🐔': 'Das Huhn', '🪣': 'Den Eimer', '🚂': 'Den Zug', '🐴': 'Das Pferd', '🛝': 'Die Rutsche', '🚒': 'Das Feuerwehrauto', '🐑': 'Das Schaf', '🌳': 'Die Schaukel', '🚌': 'Den Bus',
      '🍁': 'Das Blatt', '🍂': 'Das Blatt', '🌷': 'Die Blume', '🌸': 'Die Blume', '🌼': 'Die Blume' },
    kort: ' (kurz)',
    videoBesk: (namn, under) => `${namn}${under ? ' – ' + under : ''}. Ein Video von Kleine Kreide für kleine Kinder.`,
    spelasFran: 'Das Video wird über YouTube abgespielt, wenn ihr es antippt.',
    forBarn: 'Für kleine Kinder',
    sePaYoutube: 'Auf YouTube ansehen',
    merFran: namn => `Mehr aus „${namn}“`,
    flerVideor: 'Weitere Videos',

    // om
    omTitel: 'Über Kleine Kreide – für Eltern',
    omBesk: 'Kleine Kreide macht gezeichnete Geschichten für kleine Kinder von etwa 1 bis 4 Jahren. Wie die Videos entstehen, wer sie macht und wie ihr uns erreicht.',
    omIngress: 'Kleine Kreide macht gezeichnete Geschichten für kleine Kinder von etwa 1 bis 4 Jahren.',
    omText: 'Ein Malstift malt, und das Bild wird lebendig. Die kleinen Tiere baden, putzen sich die Zähne und spielen, im Pop-up-Buch gibt es Jahreszeiten und einen Bauernhof zu entdecken, und in den kurzen Clips raten die Kinder, was der Malstift malt.',
    omAlder: 'Für kleine Kinder gemacht',
    omAlderPunkter: [
      'Es passiert immer nur eine Sache auf einmal. Die Sätze sind kurz, und die Wörter kommen immer wieder.',
      'Es gibt Pausen, in denen euer Kind antworten, mitzählen und winken kann.',
      'Nichts ist gruselig. Wenn etwas schwierig wird, hilft der Malstift oder ein Freund.',
      'Die meisten Geschichten dauern 4 bis 7 Minuten. Die Mixe sind länger, etwa 25 Minuten.',
      'Alle Geschichten sind selbst ausgedacht.',
    ],
    omAlderTips: 'Schaut am besten zusammen. Fragt, was der Malstift malt, zählt mit und zeigt auf das, was ihr seht.',
    omVem: 'Wer macht Kleine Kreide?',
    omVemText: 'Kleine Kreide wird von Sanna Granqvist gemacht. Die Geschichten sind selbst ausgedacht und für den Kanal geschrieben.',
    omSyskon: 'Kleine Kreide ist die deutsche Version des schwedischen Kanals Lilla Kritan. Den Kanal gibt es auch in anderen Sprachen:',
    kontakt: 'Kontakt',
    kontaktText: 'Habt ihr eine Frage oder eine Idee, oder ist euch ein Fehler aufgefallen? Schreibt an',
    omSidan: 'Über diese Seite',
    omSidanText: 'Hier gibt es keine Werbung und keine Tracking-Cookies. Die Videos liegen auf YouTube und werden erst geladen, wenn ihr eines antippt.',
    paYoutube: 'Kleine Kreide auf YouTube',

    // 404 (används bara om sajten ligger i domänens rot)
    finnsInteTitel: 'Seite nicht gefunden – Kleine Kreide',
    finnsInteBesk: 'Seite nicht gefunden.',
    finnsInteRubrik: 'Huch, diese Seite gibt es nicht',
    finnsInteText: 'Vielleicht wurde sie wegradiert. Wählt hier unten eine Kategorie.',

    // sajt.js (window.ORD); spela är prefixet i spelarknappens aria-label
    js: { stang: 'Schließen', meny: 'Menü', tvTitel: 'Kleine Kreide im TV-Modus', spela: 'Abspielen: ' },
  },

  // Mała Kredka. Inga sånger, mixar eller korta klipp på kanalen än (korta klipp får sin sida när det första kommer).
  pl: {
    // språk och namn
    lang: 'pl', ogLocale: 'pl_PL', datumSprak: 'pl-PL',
    namn: 'Mała Kredka', logoOrd: 'MAŁA KREDKA',
    vagar: { videor: 'filmy/', korta: 'krotkie-filmy/', om: 'o-nas/', tema: 'kategoria/', video: 'film/', mixar: 'skladanki' },

    // text och data till sidor
    // alla sagor slutar på samma sökfras och alla pussel börjar med samma fråga: bort på korten, så att det som skiljer dem syns
    titeldelar: t => delaVidEmoji(t).filter(p => p.trim() !== 'Spokojne bajki dla maluchów').map(p => p.replace(/^\s*Zgadnij, co to będzie\?\s*(?=\S)/, '')),
    min: n => `${n} min`,
    mixarTitel: 'Składanki – długie filmy', mixarNamn: 'Składanki',
    mixarText: 'Długie filmy: kilka bajek, jedna po drugiej.',

    // bitar: kort, sidhuvud, meny, sidfot och spelare
    nytt: 'Nowość!',
    antal: filmow,
    prenumerera: 'Subskrybuj',
    spelaAlla: 'Odtwórz wszystkie filmy',
    hoppa: 'Przejdź do treści',
    startsidan: 'Mała Kredka, strona główna',
    huvudmeny: 'Menu główne',
    allaVideor: 'Wszystkie filmy', kortaKlipp: 'Krótkie filmy', foraldrar: 'Dla rodziców',
    teman: 'Kategorie',
    menyRubrik: 'Co chcecie obejrzeć?',
    flerKategorier: 'Więcej kategorii',
    mer: 'Więcej',
    sidfot: 'Rysowane bajki dla małych dzieci.',
    prenumereraYoutube: 'Subskrybuj na YouTubie',
    sidfotMeny: 'Stopka',
    om: 'O Małej Kredce',
    ingenReklam: 'Na tej stronie nie ma reklam ani śledzących plików cookie.',
    tvLage: 'Tryb TV', stangTv: 'Wyjdź z trybu TV', stangVideon: 'Zamknij film',
    nastaVideo: 'Następny film', merOmVideon: 'Więcej o filmie',
    laddar: 'Film się wczytuje',

    // föräldrarutan
    foraldrarText: 'Nie ma tu reklam ani śledzących plików cookie. Filmy są na YouTubie i wczytują się dopiero wtedy, gdy któryś wybierzecie.',
    youtubeKanalen: 'Kanał na YouTubie',

    // startsidan
    startTitel: 'Spokojne bajki dla maluchów po polsku | Mała Kredka',
    startBesk: 'Rysowane bajki dla małych dzieci, mniej więcej od 1 do 4 lat: zwierzątka, pory roku, wieś i układanki. Krótkie zdania i dużo powtórzeń. Strona bez reklam.',
    rubrik: 'Spokojne bajki dla', rubrikUnderstruken: 'maluchów',
    ingress: 'Kredka rysuje, a obrazek ożywa. Odwiedźcie zwierzątka, zajrzyjcie do książeczki i zgadnijcie, co powstanie z kawałków układanki.',
    spelaSenaste: 'Odtwórz najnowszy film',
    kategorier: 'Kategorie',
    kategorierText: 'Wybierzcie kategorię, żeby zobaczyć wszystkie filmy, które do niej należą.',
    nyaVideor: 'Nowe filmy',
    nyastForst: 'Od najnowszych.',
    seAllaVideor: 'Zobacz wszystkie filmy',
    kortaText: 'Filmy krótsze niż minuta: zgadnijcie, co rysuje kredka.',
    seAllaKorta: 'Zobacz wszystkie krótkie filmy',

    // alla videor
    videorTitel: 'Wszystkie filmy – Mała Kredka',
    videorBesk: n => `Wszystkie filmy Małej Kredki (${n}): rysowane bajki i układanki dla małych dzieci, od najnowszych.`,
    videorText: 'Od najnowszych. Wybierzcie kategorię, żeby zobaczyć tylko filmy z tej kategorii.',
    visaTema: 'Pokaż kategorię', alla: 'Wszystkie',

    // korta klipp
    kortaTitel: 'Krótkie filmy – Mała Kredka',
    kortaBesk: 'Krótkie zgadywanki dla maluchów: kredka rysuje kreska po kresce, a dzieci zgadują, co to będzie.',

    // tema
    temaBesk: (titel, n) => `${titel}: ${filmow(n)} Małej Kredki dla małych dzieci.`,

    // video: svaren till "Vad ritar kritan?" skrivs när de första polska klippen är ute (bygget varnar för lika titlar)
    ritar: 'Co rysuje kredka', svar: {},
    kort: ' (krótki film)',
    videoBesk: (namn, under) => `${namn}${under ? ' – ' + under : ''}. Film Małej Kredki dla małych dzieci.`,
    spelasFran: 'Film odtwarza się z YouTube’a, gdy go wybierzecie.',
    forBarn: 'Dla małych dzieci',
    sePaYoutube: 'Obejrzyj na YouTubie',
    merFran: namn => `Więcej z kategorii „${namn}”`,
    flerVideor: 'Więcej filmów',

    // om
    omTitel: 'O Małej Kredce – dla rodziców',
    omBesk: 'Mała Kredka to rysowane bajki dla dzieci mniej więcej od 1 do 4 lat. Jak powstają filmy dla najmłodszych, kto je tworzy i jak się z nami skontaktować.',
    omIngress: 'Mała Kredka to rysowane bajki dla małych dzieci, mniej więcej od 1 do 4 lat.',
    omText: 'Kredka rysuje, a obrazek ożywa. Zwierzątka jedzą, kąpią się i bawią, w książeczce czekają pory roku i wiejska zagroda, a w układankach dzieci zgadują, co powstanie z kawałków.',
    omAlder: 'Dla małych dzieci',
    omAlderPunkter: [
      'Zawsze dzieje się tylko jedna rzecz naraz. Zdania są krótkie, a słowa często się powtarzają.',
      'Są przerwy, w których dziecko może odpowiedzieć, policzyć i pomachać.',
      'Nic tu nie jest straszne. Gdy coś jest trudne, pomaga kredka albo przyjaciele.',
      'Większość bajek trwa od 4 do 7 minut.',
      'Wszystkie historie są autorskie.',
    ],
    omAlderTips: 'Najlepiej oglądać razem. Zapytajcie, co rysuje kredka, liczcie na głos i pokazujcie palcem to, co widzicie.',
    omVem: 'Kto tworzy Małą Kredkę?',
    omVemText: 'Małą Kredkę tworzy Sanna Granqvist. Historie są autorskie i napisane specjalnie dla tego kanału.',
    omSyskon: 'Mała Kredka to polska wersja szwedzkiego kanału Lilla Kritan. Są też inne wersje językowe:',
    kontakt: 'Kontakt',
    kontaktText: 'Macie pytanie, pomysł albo widzicie jakiś błąd? Napiszcie na adres',
    omSidan: 'O tej stronie',
    omSidanText: 'Nie ma tu reklam ani śledzących plików cookie. Filmy są na YouTubie i wczytują się dopiero wtedy, gdy któryś wybierzecie.',
    paYoutube: 'Mała Kredka na YouTubie',

    // 404 (används bara om sajten ligger i domänens rot)
    finnsInteTitel: 'Nie ma takiej strony – Mała Kredka',
    finnsInteBesk: 'Nie ma takiej strony.',
    finnsInteRubrik: 'Ojej, nie ma takiej strony',
    finnsInteText: 'Może ktoś ją wymazał gumką. Wybierzcie kategorię poniżej.',

    // sajt.js (window.ORD); spela är prefixet i spelarknappens aria-label
    js: { stang: 'Zamknij', meny: 'Menu', tvTitel: 'Mała Kredka w trybie TV', spela: 'Odtwórz: ' },
  },
};

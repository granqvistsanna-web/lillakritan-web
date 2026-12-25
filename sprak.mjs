// Alla texter och språkberoende värden per språk. Välj med "sprak" i konfigurationen (standard "sv").
export default {
  sv: {
    // språk och namn
    lang: 'sv', ogLocale: 'sv_SE', datumSprak: 'sv-SE',
    namn: 'Lilla Kritan', logoOrd: 'LILLA KRITAN',
    vagar: { videor: 'videor/', korta: 'korta-klipp/', om: 'om/', tema: 'tema/', video: 'video/', mixar: 'mixar' },   // adresserna på sajten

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
    syskon: 'På engelska (Tiny Crayon TV)',
    sidfot: 'Barnsånger och sagor för barn 1–4 år.',
    prenumereraYoutube: 'Prenumerera på YouTube',
    syskonSidfot: 'På engelska: Tiny Crayon TV', sidfotMeny: 'Sidfot',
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
    omSyskon: 'Lilla Kritan finns också på engelska: Tiny Crayon TV.',
    kontakt: 'Kontakt',
    kontaktText: 'Har du en fråga, en idé eller har du hittat något som är fel? Skriv till',
    omSidan: 'Om sidan',
    omSidanText: 'Här finns ingen reklam och inga spårningscookies. Videorna ligger på YouTube och laddas först när du trycker på en video.',
    paYoutube: 'Lilla Kritan på YouTube',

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
    vagar: { videor: 'videos/', korta: 'short-clips/', om: 'about/', tema: 'category/', video: 'video/', mixar: 'mixes' },

    // text och data till sidor
    // hashtaggar bort, och en emoji mitt i en del delar som "|" ("Color Songs! 🌈 Learn Colors …")
    titeldelar: t => t.replace(/(^|\s)#\S+/g, '').split(/\||(?<=\S)\s*[\p{Extended_Pictographic}\uFE0F\u200D]+\s*(?=\S)/u),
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
    syskon: 'In Swedish (Lilla Kritan)',
    sidfot: 'Songs and stories for toddlers.',
    prenumereraYoutube: 'Subscribe on YouTube',
    syskonSidfot: 'In Swedish: Lilla Kritan', sidfotMeny: 'Footer',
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
    omSyskon: 'It is the English version of the Swedish channel Lilla Kritan.',
    kontakt: 'Contact',
    kontaktText: 'Questions, ideas, or something that looks wrong? Write to',
    omSidan: 'About this site',
    omSidanText: 'There are no ads and no tracking cookies here. The videos are on YouTube and only load when you tap one.',
    paYoutube: 'Tiny Crayon TV on YouTube',

    // 404 (används bara om sajten ligger i domänens rot)
    finnsInteTitel: 'Page not found – Tiny Crayon TV',
    finnsInteBesk: 'Page not found.',
    finnsInteRubrik: 'Oops, that page is not here',
    finnsInteText: 'Maybe the crayon erased it. Pick a category below instead.',

    // sajt.js (window.ORD); spela är prefixet i spelarknappens aria-label
    js: { stang: 'Close', meny: 'Menu', tvTitel: 'Tiny Crayon TV in TV mode', spela: 'Play ', dag: 'day', dagar: 'days', timme: 'hour', timmar: 'hours', minut: 'minute', minuter: 'minutes' },
  },
};

// Original, generic artwork: power icons for characters and abstract scene "posters" for titles.
// No character likenesses, logos or emblems; only everyday symbols and shapes.
(() => {
  "use strict";

  // ── Seeded random so every title gets the same art each visit ──
  function rng(seed) {
    let h = 2166136261;
    for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const f = n => Math.round(n * 10) / 10;

  // ── Power icons (24×24, stroke-based) ──
  const I = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/><path d="M12 22c-2 0-3-1.5-3-3.5S11 15 12 13c1 2 3 3.5 3 5.5S14 22 12 22z"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>',
    bow: '<path d="M6 3c6 3 6 15 0 18"/><path d="M6 3v18"/><path d="M3 12h17M17 9l3 3-3 3"/>',
    mask: '<path d="M2 9c3-2 7-2 10 0 3-2 7-2 10 0v2c0 3-2 5-5 5-2 0-3-1-5-3-2 2-3 3-5 3-3 0-5-2-5-5z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="16.5" cy="11" r="1.3"/>',
    sparkle: '<path d="M12 2c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z"/><path d="M19 16c.4 2 1 2.6 3 3-2 .4-2.6 1-3 3-.4-2-1-2.6-3-3 2-.4 2.6-1 3-3z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    crown: '<path d="M3 18h18l-1.5-10-4.5 4-3-7-3 7-4.5-4z"/><path d="M3 21h18"/>',
    fist: '<path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V10M10 10V6.5a1.5 1.5 0 0 1 3 0V10M13 10V7a1.5 1.5 0 0 1 3 0v3.5M16 10.5V9a1.5 1.5 0 0 1 3 0v4c0 4-3 8-7 8s-6-2-7-5l-1-3a1.5 1.5 0 0 1 2.5-1.5L7 13"/>',
    chevrons: '<path d="M5 6l7 5 7-5M5 11l7 5 7-5M5 16l7 5 7-5"/>',
    spiral: '<path d="M12 12c0-1 1-1.5 1.8-1 1.3.8 1 3-.5 3.6-2 .8-4-1-4-3 0-3 3-5 5.7-4.3 3.6 1 5 5 3.6 8.3-1.8 4-7 5.4-10.4 3C5 16.300 4 11 6.700 7.700 9.700 4 15.500 3.300 19 6.300"/>',
    leaf: '<path d="M5 19c0-9 6-15 15-15 0 9-6 15-15 15z"/><path d="M5 19 14 10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
    wing: '<path d="M2 14c5-1 9-4 12-9 1 3 0 6-2 8 3 0 6-1 8-3 0 4-3 7-7 8 2 1 4 1 6 0-2 3-6 4-9 3-3 0-6-3-8-7z"/>',
    hourglass: '<path d="M6 2h12M6 22h12M7 2c0 5 10 6 10 10S7 17 7 22M17 2c0 5-10 6-10 10s10 5 10 10"/>',
    infinity: '<path d="M7 8c-3 0-5 2-5 4s2 4 5 4c4 0 6-8 10-8 3 0 5 2 5 4s-2 4-5 4c-4 0-6-8-10-8z"/>',
    magnet: '<path d="M5 3v9a7 7 0 0 0 14 0V3h-4v9a3 3 0 0 1-6 0V3z"/><path d="M5 7h4M15 7h4"/>',
    cloud: '<path d="M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11 2 3 3 0 0 0 1 6z"/><path d="M10 18l-1 3M14 18l-1 3"/>',
    rock: '<path d="M3 18 6 9l5-4 6 2 4 6-2 5z"/><path d="M6 9l5 3 6-5M11 12v6M11 12l10 1"/>',
    stretch: '<path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/><circle cx="3" cy="12" r="1.3"/><circle cx="21" cy="12" r="1.3"/>',
    ghost: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="4" stroke-dasharray="2 2"/>',
    blade: '<path d="M20 3 9 14l1 2 2 1L23 6z" transform="translate(-2 0)"/><path d="M7 15l-3 3 2 2 3-3M4 18l-2 2"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    scales: '<path d="M12 3v18M7 21h10M4 7h16M7 7l-3 7h6zM17 7l-3 7h6z"/>',
    planet: '<circle cx="12" cy="12" r="5.5"/><path d="M3.5 15.500C1 18 2 19.500 6 18.500s10-5 13-8 3-6-.5-5.500"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z"/>',
    phase: '<path d="M12 3a9 9 0 1 0 0 18" /><path d="M12 3a9 9 0 0 1 0 18" stroke-dasharray="2.500 2.500"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M7 5v4M12 5v4M17 5v4M7 15v4M12 15v4M17 15v4"/>',
    lens: '<circle cx="10" cy="10" r="6"/><path d="M14.500 14.500 21 21"/>'
  };
  // Which symbol each character gets: a hint at their role or power, not their costume or emblem.
  const CHAR_ICON = {
    tony: "gear", steve: "chevrons", natasha: "target", thor: "bolt", bruce: "fist", clint: "bow", loki: "spiral",
    fury: "eye", peter: "atom", wanda: "spiral", vision: "chip", sam: "wing", bucky: "chevrons", tchalla: "crown",
    shuri: "atom", strange: "eye", wong: "sparkle", carol: "sparkle", scott: "lens", hope: "lens", quill: "planet",
    gamora: "blade", rocket: "gear", groot: "leaf", drax: "fist", nebula: "chip", mantis: "heart", pepper: "gear",
    rhodey: "chevrons", valkyrie: "wing", sylvie: "hourglass", mobius: "hourglass", kamala: "sparkle", monica: "phase",
    yelena: "target", kate: "bow", shangchi: "fist", jane: "bolt", mj: "heart", ned: "chip", jen: "scales",
    matt: "scales", frank: "target", kingpin: "crown", echo: "fist", wade: "blade", logan: "blade", laura: "blade",
    gambit: "sparkle", ross: "fist", walker: "chevrons", ava: "ghost", alexei: "fist", bob: "sparkle", val: "eye",
    riri: "gear", america: "infinity", agatha: "spiral", billy: "spiral", marc: "eye", sersi: "sparkle",
    talos: "mask", trevor: "film", simon: "phase", jean: "eye", reed: "stretch", sue: "ghost", johnny: "flame",
    ben: "rock", doom: "crown", thanos: "planet", ultron: "chip", kang: "hourglass", hela: "blade", killmonger: "blade",
    zemo: "mask", redskull: "mask", galactus: "planet", xavier: "eye", magneto: "magnet", cyclops: "target",
    jeanfox: "flame", storm: "cloud", rogue: "heart", mystique: "mask", beast: "atom", nightcrawler: "ghost",
    peggy: "chevrons", coulson: "eye", hill: "chevrons", happy: "heart", may: "heart", hank: "lens", janet: "lens", okoye: "blade", mbaku: "crown",
    namor: "crown", heimdall: "eye", odin: "crown", frigga: "sparkle", yondu: "target", korg: "rock", mysterio: "eye", goblin: "flame", docock: "gear",
    electro: "bolt", venom: "mask", tobey: "atom", andrew: "atom", mordo: "spiral", clea: "spiral", karen: "scales", foggy: "scales", bullseye: "target",
    jessica: "fist", luke: "fist", danny: "fist", elektra: "blade", blade: "blade", wenwu: "crown", gorr: "blade", adam: "sparkle", silversurfer: "planet",
    franklin: "sparkle", cassandra: "eye", watcher: "eye", leader: "atom", tommy: "bolt", ego: "planet", highevo: "atom"
  };
  const icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || I.sparkle}</svg>`;

  // ── Scene posters (viewBox 200×300) ──
  // Each title gets a setting; shapes are built from seeded random numbers.
  const SCENE = {
    "captain-america-first-avenger": "war", "iron-man": "desert", "incredible-hulk": "city", "iron-man-2": "tech",
    "thor": "realm", "avengers": "portal", "iron-man-3": "tech", "thor-dark-world": "realm",
    "captain-america-winter-soldier": "city", "guardians-of-the-galaxy": "space", "avengers-age-of-ultron": "tech",
    "ant-man": "quantum", "captain-america-civil-war": "split", "black-widow": "war", "black-panther": "jungle",
    "spider-man-homecoming": "city", "doctor-strange": "mystic", "guardians-of-the-galaxy-vol-2": "space",
    "thor-ragnarok": "realm", "ant-man-and-the-wasp": "quantum", "captain-marvel": "space",
    "avengers-infinity-war": "cosmic", "avengers-endgame": "cosmic", "spider-man-far-from-home": "city",
    "wandavision": "tv", "falcon-winter-soldier": "city", "loki-s1": "branches", "shang-chi": "mystic",
    "eternals": "cosmic", "hawkeye": "city", "spider-man-no-way-home": "portal", "moon-knight": "desert",
    "doctor-strange-multiverse-of-madness": "portal", "ms-marvel": "mystic", "thor-love-and-thunder": "realm",
    "she-hulk": "city", "werewolf-by-night": "mystic", "black-panther-wakanda-forever": "ocean",
    "guardians-holiday-special": "space", "ant-man-quantumania": "quantum", "guardians-of-the-galaxy-vol-3": "space",
    "secret-invasion": "split", "loki-s2": "branches", "the-marvels": "cosmic", "echo": "desert",
    "deadpool-and-wolverine": "void", "agatha-all-along": "mystic", "daredevil-born-again-s1": "city",
    "captain-america-brave-new-world": "ocean", "thunderbolts": "void", "ironheart": "tech",
    "fantastic-four-first-steps": "retro", "wonder-man": "tv", "daredevil-born-again-s2": "city",
    "punisher-one-last-kill": "city", "spider-man-brand-new-day": "city", "visionquest": "tech",
    "avengers-doomsday": "doom",
    "x-men": "school", "x2": "school", "x-men-last-stand": "phoenix", "x-men-origins-wolverine": "war",
    "x-men-first-class": "ocean", "the-wolverine": "realm", "x-men-days-of-future-past": "split",
    "deadpool": "city", "x-men-apocalypse": "desert", "logan": "desert", "deadpool-2": "city",
    "dark-phoenix": "phoenix", "the-new-mutants": "school",
    "what-if-s1": "branches", "what-if-s2": "branches", "what-if-s3": "branches", "i-am-groot": "jungle", "x-men-97": "school", "x-men-97-s2": "phoenix",
    "your-friendly-neighborhood-spider-man": "city", "eyes-of-wakanda": "jungle", "marvel-zombies": "void",
    "agents-of-shield": "tech", "agent-carter": "war", "daredevil-netflix": "city", "jessica-jones": "city", "luke-cage": "city", "iron-fist": "mystic",
    "the-defenders": "city", "inhumans": "space", "the-punisher-netflix": "city", "runaways": "city", "cloak-and-dagger": "mystic", "helstrom": "mystic",
    "legion": "mystic", "the-gifted": "school", "blade-1998": "city", "blade-2": "city", "blade-trinity": "city", "spider-man-2002": "city", "spider-man-2": "city",
    "spider-man-3": "city", "daredevil-2003": "city", "elektra-2005": "mystic", "hulk-2003": "desert", "punisher-2004": "city", "punisher-war-zone": "city",
    "fantastic-four-2005": "space", "fantastic-four-silver-surfer": "space", "fantastic-four-2015": "portal", "ghost-rider": "desert", "ghost-rider-2": "desert",
    "amazing-spider-man": "city", "amazing-spider-man-2": "city", "venom": "city", "venom-2": "city", "venom-3": "desert", "morbius": "city", "madame-web": "city",
    "kraven": "jungle", "spider-verse": "portal", "spider-verse-2": "portal", "spider-noir": "war"
  };


  // ── Per-title motifs: one simple, generic object tied to each story (drawn at the poster's center) ──
  const M = {
    cave: c => `<path d="M40 230 Q100 120 160 230 Z" fill="#000" opacity=".55"/><g fill="${c}">${[0,1,2,3,4,5].map(i => `<circle cx="${80 + i * 8}" cy="${200 - (i % 3) * 14}" r="2.2"/>`).join("")}</g>`,
    checker: c => `<g transform="translate(55 110) rotate(-12)">${[0,1,2,3,4].map(r => [0,1,2,3,4,5,6].map(k => (r + k) % 2 ? `<rect x="${k * 13}" y="${r * 13}" width="13" height="13" fill="${c}"/>` : "").join("")).join("")}<rect x="-4" y="0" width="4" height="120" fill="${c}"/></g>`,
    xmastree: c => `<path d="M100 85 L140 165 H118 L150 215 H50 L82 165 H60 Z" fill="${c}" opacity=".9"/><rect x="92" y="215" width="16" height="18" fill="${c}"/><path d="M100 70 l4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#ffe08a"/>`,
    rainbow: c => [0,1,2,3,4].map(i => `<path d="M${30 + i * 8} 230 A${70 - i * 8} ${70 - i * 8} 0 0 1 ${170 - i * 8} 230" fill="none" stroke="hsl(${i * 60} 90% 65%)" stroke-width="7" opacity=".85"/>`).join(""),
    eclipse: c => [0,1,2,3,4].map(i => `<circle cx="${40 + i * 30}" cy="150" r="${10 + (i === 2 ? 12 : 4)}" fill="${i === 2 ? "#000" : c}" stroke="${c}" stroke-width="2"/>`).join(""),
    volcano: c => `<path d="M30 240 L85 140 H115 L170 240 Z" fill="#000" opacity=".6"/><path d="M85 140 Q100 90 115 140" fill="${c}"/><g fill="${c}">${[0,1,2,3].map(i => `<circle cx="${90 + i * 7}" cy="${110 - i * 9}" r="${4 - i * .6}"/>`).join("")}</g>`,
    temple: c => `<path d="M45 125 L100 90 L155 125 Z" fill="${c}"/>${[0,1,2,3,4].map(i => `<rect x="${52 + i * 21}" y="130" width="9" height="75" fill="${c}"/>`).join("")}<rect x="42" y="205" width="116" height="10" fill="${c}"/>`,
    cassette: c => `<rect x="45" y="120" width="110" height="70" rx="8" fill="none" stroke="${c}" stroke-width="4"/><circle cx="78" cy="152" r="12" fill="none" stroke="${c}" stroke-width="4"/><circle cx="122" cy="152" r="12" fill="none" stroke="${c}" stroke-width="4"/><rect x="70" y="174" width="60" height="10" fill="${c}"/>`,
    ant: c => `<g fill="${c}"><ellipse cx="75" cy="150" rx="13" ry="10"/><ellipse cx="100" cy="150" rx="9" ry="8"/><ellipse cx="130" cy="150" rx="20" ry="13"/></g><g stroke="${c}" stroke-width="2.5" fill="none">${[-1,0,1].map(k => `<path d="M${100 + k * 8} 152 l${k * 6 - 6} 26 M${100 + k * 8} 148 l${k * 6 - 6} -24"/>`).join("")}<path d="M66 144 l-12 -16 M70 142 l-4 -20"/></g>`,
    wasp: c => `<g fill="${c}"><ellipse cx="80" cy="150" rx="11" ry="9"/><ellipse cx="112" cy="152" rx="24" ry="11"/></g><g fill="#000" opacity=".5">${[0,1,2].map(i => `<rect x="${102 + i * 9}" y="141" width="4" height="22"/>`).join("")}</g><g fill="${c}" opacity=".45"><ellipse cx="98" cy="128" rx="22" ry="9" transform="rotate(-25 98 128)"/><ellipse cx="104" cy="126" rx="20" ry="8" transform="rotate(15 104 126)"/></g>`,
    gems: c => ["#3d8bff", "#f5c542", "#e5343a", "#a46bff", "#3ecf8e", "#ff8a3d"].map((g, i) => `<rect x="${40 + i * 22}" y="${144 + (i % 2) * 6}" width="13" height="13" fill="${g}" transform="rotate(45 ${46 + i * 22} ${150 + (i % 2) * 6})"/>`).join(""),
    rings: c => [0,1,2,3,4,5,6,7,8,9].map(i => `<circle cx="100" cy="${110 + i * 9}" r="${26 + (i % 2) * 2}" fill="none" stroke="${c}" stroke-width="2.4" opacity="${.5 + i * .05}" transform="rotate(${-20 + i * 4} 100 ${110 + i * 9}) scale(1 .35) translate(0 ${(110 + i * 9) * 1.857})"/>`).join(""),
    hand: c => `<path d="M60 240 V170 q0-8 8-8 t8 8 V130 q0-8 8-8 t8 8 V120 q0-8 8-8 t8 8 V130 q0-8 8-8 t8 8 V175 l10-14 q6-6 12 0 L130 240 Z" fill="${c}" opacity=".85"/><rect x="0" y="225" width="200" height="75" fill="#0a3550" opacity=".7"/>`,
    starportal: c => `<path d="M100 85 L115 130 L162 130 L124 158 L138 204 L100 176 L62 204 L76 158 L38 130 L85 130 Z" fill="none" stroke="${c}" stroke-width="5"/><path d="M100 110 L108 135 L134 135 L113 150 L121 175 L100 160 L79 175 L87 150 L66 135 L92 135 Z" fill="${c}" opacity=".5"/>`,
    lockers: c => [0,1,2,3].map(i => `<rect x="${44 + i * 29}" y="105" width="24" height="110" rx="2" fill="none" stroke="${c}" stroke-width="3"/><g fill="${c}">${[0,1,2].map(k => `<rect x="${50 + i * 29}" y="${113 + k * 6}" width="12" height="2"/>`).join("")}<rect x="${61 + i * 29}" y="160" width="3" height="10"/></g>`).join(""),
    torch: c => `<path d="M88 150 H112 L106 230 H94 Z" fill="${c}"/><rect x="84" y="140" width="32" height="10" fill="${c}"/><path d="M100 80 Q120 110 108 138 H92 Q80 110 100 80 Z" fill="#ffb347"/><path d="M100 98 Q110 115 104 136 H96 Q90 115 100 98 Z" fill="#ffe08a"/>`,
    jet: c => `<path d="M100 85 L108 130 L160 160 L160 170 L108 158 L106 200 L122 212 L122 218 L100 212 L78 218 L78 212 L94 200 L92 158 L40 170 L40 160 L92 130 Z" fill="${c}"/>`,
    dolls: c => [0,1,2].map(i => { const s = 1 - i * .25, x = 70 + i * 34; return `<g transform="translate(${x} ${215 - i * 6}) scale(${s})"><ellipse cx="0" cy="-30" rx="26" ry="34" fill="${c}"/><circle cx="0" cy="-74" r="18" fill="${c}"/><circle cx="0" cy="-74" r="11" fill="#ffe3d1"/></g>`; }).join(""),
    wings: c => `<path d="M100 160 C70 120 40 110 20 120 C45 128 55 140 60 150 C45 148 35 152 28 160 C55 160 75 168 100 175 Z" fill="${c}"/><path d="M100 160 C130 120 160 110 180 120 C155 128 145 140 140 150 C155 148 165 152 172 160 C145 160 125 168 100 175 Z" fill="${c}"/>`,
    blossom: c => [[70,120],[120,105],[140,160],[80,180],[105,145]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 20})">${[0,1,2,3,4].map(k => `<ellipse cx="0" cy="-9" rx="6" ry="10" fill="#ffc4d6" transform="rotate(${k * 72})"/>`).join("")}<circle r="4" fill="#ff7aa2"/></g>`).join(""),
    asterisk: c => [0,1,2,3,4,5].map(i => `<rect x="94" y="95" width="12" height="110" rx="6" fill="${c}" transform="rotate(${i * 30} 100 150)"/>`).join(""),
    loom: c => [0,1,2,3,4,5,6,7].map(i => `<path d="M${50 + i * 14} 90 V210" stroke="hsl(${40 + i * 25} 90% 65%)" stroke-width="3"/>`).join("") + `<rect x="40" y="82" width="120" height="10" fill="${c}"/><rect x="40" y="208" width="120" height="10" fill="${c}"/>`,
    eye: c => `<path d="M30 150 Q100 80 170 150 Q100 220 30 150 Z" fill="none" stroke="${c}" stroke-width="4"/><circle cx="100" cy="150" r="24" fill="${c}"/><circle cx="100" cy="150" r="10" fill="#000"/>`,
    pyramid: c => `<path d="M30 230 L100 110 L170 230 Z" fill="${c}" opacity=".85"/><path d="M100 110 L170 230 H120 Z" fill="#000" opacity=".25"/><path d="M150 80 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#fff" opacity=".9"/>`,
    fullmoon: c => `<circle cx="100" cy="140" r="50" fill="#f3f3f3"/><g fill="#cfcfcf"><circle cx="85" cy="125" r="9"/><circle cx="115" cy="150" r="6"/><circle cx="95" cy="162" r="5"/></g><path d="M20 240 L60 200 L80 215 L110 185 L150 225 L180 205 L200 240 Z" fill="#000"/>`,
    masks: c => [[-28, -10], [28, 10]].map(([dx, r]) => `<g transform="translate(${100 + dx} 150) rotate(${r})"><path d="M-24 -30 Q0 -40 24 -30 V5 Q24 40 0 44 Q-24 40 -24 5 Z" fill="${c}" opacity=".9"/><ellipse cx="-10" cy="-8" rx="6" ry="4" fill="#000"/><ellipse cx="10" cy="-8" rx="6" ry="4" fill="#000"/></g>`).join(""),
    feather: c => `<path d="M100 80 Q140 140 104 220 Q70 140 100 80 Z" fill="${c}"/><path d="M100 90 V225" stroke="#000" stroke-width="2" opacity=".5"/>${[0,1,2,3,4].map(i => `<path d="M100 ${110 + i * 20} l${i % 2 ? 14 : -14} -8" stroke="#000" stroke-width="1.5" opacity=".4"/>`).join("")}`,
    swords: c => [-1, 1].map(s => `<g transform="rotate(${s * 35} 100 150)"><rect x="97" y="70" width="6" height="130" fill="${c}"/><rect x="86" y="190" width="28" height="5" fill="${c}"/><rect x="96" y="195" width="8" height="26" fill="${c}" opacity=".7"/></g>`).join(""),
    flower: c => `<path d="M100 235 Q96 190 100 160" stroke="#3a7a3a" stroke-width="4" fill="none"/>${[0,1,2,3,4,5].map(k => `<ellipse cx="100" cy="132" rx="9" ry="18" fill="${c}" transform="rotate(${k * 60} 100 150)"/>`).join("")}<circle cx="100" cy="150" r="9" fill="#ffd45e"/>`,
    clapper: c => `<rect x="45" y="135" width="110" height="80" rx="4" fill="${c}"/><g transform="rotate(-14 45 130)"><rect x="45" y="112" width="110" height="20" fill="${c}"/>${[0,1,2,3].map(i => `<path d="M${55 + i * 26} 112 l14 20 h10 l-14 -20z" fill="#000"/>`).join("")}</g>${[0,1,2].map(i => `<rect x="55" y="${150 + i * 18}" width="90" height="4" fill="#000" opacity=".35"/>`).join("")}`,
    rocketship: c => `<path d="M100 80 Q125 110 120 180 H80 Q75 110 100 80 Z" fill="${c}"/><circle cx="100" cy="125" r="9" fill="#9ad7ff"/><path d="M80 160 L62 195 L80 185 Z M120 160 L138 195 L120 185 Z" fill="${c}"/><path d="M88 182 Q100 225 112 182 Z" fill="#ffb347"/>`,
    cracked: c => `<circle cx="100" cy="150" r="58" fill="${c}" opacity=".85"/><path d="M60 110 L90 140 L80 165 L110 180 L105 205 M90 140 L125 125 L140 150" stroke="#000" stroke-width="5" fill="none"/>`,
    dam: c => `<path d="M30 130 H170 L160 220 H40 Z" fill="${c}" opacity=".85"/>${[0,1,2,3].map(i => `<path d="M${55 + i * 30} 140 V215" stroke="#000" stroke-width="3" opacity=".3"/>`).join("")}<path d="M30 230 Q65 220 100 230 T170 230 V260 H30 Z" fill="#3a7bd5"/>`,
    dogtags: c => `<path d="M70 80 Q100 120 130 80" stroke="${c}" stroke-width="2" fill="none" stroke-dasharray="3 3"/><rect x="72" y="110" width="40" height="64" rx="14" fill="${c}" transform="rotate(-8 92 142)"/><rect x="96" y="118" width="40" height="64" rx="14" fill="${c}" opacity=".75" transform="rotate(10 116 150)"/>`,
    missile: c => [0,1].map(i => `<g transform="translate(${70 + i * 55} ${i * 20}) rotate(${i ? 18 : -14} 0 150)"><path d="M0 90 Q10 105 10 120 V200 H-10 V120 Q-10 105 0 90 Z" fill="${c}"/><path d="M-10 185 L-20 210 H-10 Z M10 185 L20 210 H10 Z" fill="${c}"/></g>`).join(""),
    torii: c => `<path d="M35 115 Q100 100 165 115 L162 127 Q100 114 38 127 Z" fill="#e0412b"/><rect x="50" y="138" width="100" height="9" fill="#e0412b"/><rect x="60" y="120" width="11" height="110" fill="#e0412b"/><rect x="129" y="120" width="11" height="110" fill="#e0412b"/>`,
    taxi: c => `<path d="M40 190 L55 160 Q60 150 75 150 H125 Q140 150 145 160 L160 190 V210 H40 Z" fill="#ffcc33"/><rect x="85" y="138" width="30" height="12" fill="#ffcc33"/><circle cx="70" cy="212" r="12" fill="#111"/><circle cx="130" cy="212" r="12" fill="#111"/><rect x="62" y="160" width="76" height="18" fill="#000" opacity=".35"/>`,
    hospital: c => `<rect x="85" y="100" width="30" height="100" fill="${c}"/><rect x="50" y="135" width="100" height="30" fill="${c}"/>`,
    hat: c => `<ellipse cx="100" cy="185" rx="70" ry="14" fill="${c}"/><path d="M60 185 Q58 130 100 125 Q142 130 140 185 Z" fill="${c}"/><path d="M62 165 H138" stroke="#000" stroke-width="6" opacity=".4"/>${[0,1,2,3,4,5,6,7].map(i => `<path d="M${30 + i * 20} 60 l-8 30" stroke="#9fb4d0" stroke-width="1.5" opacity=".6"/>`).join("")}`,
    brick: c => [0,1,2,3,4,5].map(r => [0,1,2,3].map(k => `<rect x="${30 + k * 36 + (r % 2) * 18}" y="${110 + r * 18}" width="32" height="14" fill="${c}" opacity="${.55 + ((r + k) % 3) * .15}"/>`).join("")).join(""),
    fist: c => `<g transform="translate(40 85) scale(5)" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I.fist}</g><circle cx="100" cy="150" r="62" fill="${c}" opacity=".15"/>`,
    house: c => `<path d="M50 150 L100 105 L150 150 V215 H50 Z" fill="${c}"/><rect x="88" y="175" width="24" height="40" fill="#000" opacity=".45"/><rect x="62" y="160" width="18" height="16" fill="#ffe08a"/><rect x="120" y="160" width="18" height="16" fill="#ffe08a"/>`,
    yinyang: c => `<circle cx="100" cy="150" r="55" fill="#111"/><path d="M100 95 A55 55 0 0 1 100 205 A27.5 27.5 0 0 1 100 150 A27.5 27.5 0 0 0 100 95 Z" fill="#f4f4f4"/><circle cx="100" cy="122" r="8" fill="#111"/><circle cx="100" cy="178" r="8" fill="#f4f4f4"/>`,
    candles: c => [0,1,2].map(i => `<rect x="${62 + i * 30}" y="${150 - i % 2 * 20}" width="16" height="${80 + i % 2 * 20}" fill="#efe6cf"/><path d="M${70 + i * 30} ${128 - i % 2 * 20} q8 12 0 20 q-8 -8 0 -20z" fill="#ffb347"/>`).join(""),
    maze: c => [0,1,2,3,4].map(i => `<rect x="${40 + i * 12}" y="${90 + i * 12}" width="${120 - i * 24}" height="${120 - i * 24}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="${60 + i * 10} 14"/>`).join(""),
    bat: c => `<path d="M100 140 q-6 -14 -12 -2 q-20 -18 -58 -8 q18 8 22 22 q10 -8 20 4 q8 -10 16 6 q4 -6 12 -6 q8 0 12 6 q8 -16 16 -6 q10 -12 20 -4 q4 -14 22 -22 q-38 -10 -58 8 q-6 -12 -12 2 z" fill="${c}"/>`,
    paw: c => `<ellipse cx="100" cy="170" rx="30" ry="24" fill="${c}"/>${[[66, 130], [88, 112], [112, 112], [134, 130]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="14" fill="${c}"/>`).join("")}`,
    halftone: c => { let s = ""; for (let y = 0; y < 12; y++) for (let x = 0; x < 9; x++) s += `<circle cx="${20 + x * 20}" cy="${40 + y * 20}" r="${(x + y) / 4}" fill="${c}" opacity=".7"/>`; return s; },
    shards: c => [0,1,2,3,4,5].map(i => `<path d="M${30 + i * 25} ${90 + (i % 3) * 30} l30 ${20 + i * 4} l-22 ${30 - i * 2} z" fill="hsl(${200 + i * 30} 90% 60%)" opacity=".75"/>`).join(""),
    goo: (c, red) => `<path d="M40 90 H160 V120 Q150 150 140 125 Q132 190 120 128 Q110 220 100 130 Q90 170 82 126 Q70 200 62 124 Q52 150 40 120 Z" fill="${red ? "#c4161c" : "#0b0b0b"}" stroke="${c}" stroke-width="2"/>`,
    surfboard: c => `<ellipse cx="100" cy="160" rx="20" ry="80" fill="#e6eef7" transform="rotate(-30 100 160)"/><path d="M100 82 V238" stroke="#9fb4d0" stroke-width="2" transform="rotate(-30 100 160)"/>`,
    wheel: c => `<circle cx="100" cy="155" r="55" fill="none" stroke="#222" stroke-width="12"/><circle cx="100" cy="155" r="55" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-dasharray="8 6"/>${[0,1,2,3,4,5].map(i => `<path d="M100 155 l${(Math.cos(i) * 48).toFixed(1)} ${(Math.sin(i) * 48).toFixed(1)}" stroke="#888" stroke-width="2"/>`).join("")}<path d="M60 100 q10 -40 40 -50 q-6 20 10 30 q10 -24 30 -26 q-10 30 4 46" fill="#ff7a1a" opacity=".8"/>`,
    chains: c => [0,1,2,3,4,5].map(i => `<ellipse cx="${55 + i * 18}" cy="${100 + i * 20}" rx="14" ry="8" fill="none" stroke="${c}" stroke-width="4" transform="rotate(${i % 2 ? 50 : -40} ${55 + i * 18} ${100 + i * 20})"/>`).join(""),
    snowflake: c => [0,1,2,3,4,5].map(i => `<g transform="rotate(${i * 60} 100 150)"><path d="M100 150 V90 M100 108 l-12 -10 M100 108 l12 -10 M100 125 l-10 -8 M100 125 l10 -8" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g>`).join(""),
    cage: c => `<path d="M55 110 Q100 70 145 110 V215 H55 Z" fill="none" stroke="${c}" stroke-width="4"/>${[0,1,2,3,4].map(i => `<path d="M${70 + i * 15} ${i === 2 ? 92 : 100} V215" stroke="${c}" stroke-width="3"/>`).join("")}<circle cx="100" cy="190" r="12" fill="#ffd45e" opacity=".7"/>`,
    circuit: c => `<path d="M100 95 L140 150 L100 205 L60 150 Z" fill="#ffd45e" opacity=".9"/>${[[60,150,25,150],[140,150,175,150],[100,95,100,60],[100,205,100,240]].map(([a, b, x, y]) => `<path d="M${a} ${b} L${x} ${y}" stroke="${c}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join("")}`,
    bangle: c => `<ellipse cx="100" cy="155" rx="45" ry="20" fill="none" stroke="#ffd45e" stroke-width="10"/><ellipse cx="100" cy="155" rx="45" ry="20" fill="none" stroke="#fff3b0" stroke-width="2" stroke-dasharray="4 8"/>${[0,1,2,3,4].map(i => `<path d="M${70 + i * 15} 120 l3 -14 l3 14 l14 3 l-14 3 l-3 14 l-3 -14 l-14 -3z" fill="#fff3b0" opacity=".8"/>`).join("")}`,
    scales: c => `<g transform="translate(40 90) scale(5)" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${I.scales}</g>`,
    tvset: c => `<rect x="45" y="115" width="110" height="85" rx="14" fill="${c}"/><rect x="57" y="126" width="86" height="62" rx="8" fill="#1a1a1a"/><path d="M80 115 L62 88 M120 115 L138 88" stroke="${c}" stroke-width="4"/>`,
    sun: c => `<circle cx="100" cy="150" r="34" fill="${c}"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i => `<rect x="97" y="88" width="6" height="18" fill="${c}" transform="rotate(${i * 30} 100 150)"/>`).join("")}`,
    island: c => `<path d="M20 220 Q100 180 180 220 V260 H20 Z" fill="#355b2a"/><path d="M60 215 Q70 150 100 130 Q125 150 140 215 Z" fill="${c}" opacity=".85"/><path d="M0 225 Q50 215 100 225 T200 225 V300 H0 Z" fill="#1d4f7a" opacity=".9"/>`,
    pin: c => `<circle cx="100" cy="190" r="40" fill="#1c3e72"/><path d="M75 185 q10 -12 25 -6 q12 8 25 2" stroke="#3ecf8e" stroke-width="5" fill="none"/><path d="M130 70 a20 20 0 0 1 20 20 c0 16 -20 34 -20 34 s-20 -18 -20 -34 a20 20 0 0 1 20 -20z" fill="#e5343a"/><circle cx="130" cy="90" r="7" fill="#fff"/><path d="M130 124 L110 158" stroke="#fff" stroke-width="2" stroke-dasharray="3 4"/>`,
    orbs: c => ["#ffd45e", "#e5343a", "#7aa8ff"].map((g, i) => `<circle cx="${70 + i * 30}" cy="${150 + (i === 1 ? -22 : 10)}" r="18" fill="${g}" opacity=".9"/>`).join("") + `<path d="M58 180 Q100 90 142 180" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 5"/>`,
    floatcity: c => `<path d="M40 175 L160 175 L130 230 Q100 250 70 230 Z" fill="#5a4636"/><g fill="${c}">${[0,1,2,3,4,5].map(i => `<rect x="${48 + i * 18}" y="${175 - 20 - (i * 13) % 40}" width="14" height="${20 + (i * 13) % 40}"/>`).join("")}</g>`,
    quantumring: c => `<circle cx="100" cy="150" r="58" fill="none" stroke="${c}" stroke-width="6"/><circle cx="100" cy="150" r="40" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 6"/><path d="M100 92 V208 M42 150 H158" stroke="${c}" stroke-width="2" opacity=".6"/>`,
    van: c => `<path d="M30 185 V140 Q30 125 45 125 H130 L165 160 V185 Z" fill="${c}"/><rect x="40" y="135" width="40" height="22" fill="#000" opacity=".35"/><circle cx="60" cy="190" r="13" fill="#111"/><circle cx="140" cy="190" r="13" fill="#111"/>`,
    train: c => `<rect x="30" y="140" width="140" height="50" rx="10" fill="${c}"/>${[0,1,2,3].map(i => `<rect x="${42 + i * 32}" y="150" width="22" height="16" fill="#ffe08a"/>`).join("")}<path d="M20 205 H180" stroke="#888" stroke-width="4"/><circle cx="55" cy="195" r="8" fill="#111"/><circle cx="145" cy="195" r="8" fill="#111"/>`,
    bridge: c => `<path d="M20 200 H180" stroke="${c}" stroke-width="6"/><path d="M50 200 V110 M150 200 V110" stroke="${c}" stroke-width="10"/><path d="M50 115 Q100 185 150 115 M20 150 Q35 170 50 115 M150 115 Q165 170 180 150" stroke="${c}" stroke-width="3" fill="none"/>${[0,1,2,3,4,5,6].map(i => `<path d="M${62 + i * 13} ${130 + Math.abs(3 - i) * -8 + 40} V200" stroke="${c}" stroke-width="1.5"/>`).join("")}`,
    clocktower: c => `<rect x="75" y="110" width="50" height="120" fill="${c}"/><path d="M70 110 L100 70 L130 110 Z" fill="${c}"/><circle cx="100" cy="140" r="16" fill="#fff6d6"/><path d="M100 140 V130 M100 140 L108 144" stroke="#000" stroke-width="2"/><path d="M140 60 l-14 36 h12 l-10 30" stroke="#9ad7ff" stroke-width="3" fill="none"/>`,
    lizard: c => `<path d="M40 175 Q70 140 100 160 Q130 180 150 150 Q165 128 170 140 Q160 170 130 190 Q100 205 70 190 Q55 185 40 175 Z" fill="${c}"/><circle cx="160" cy="141" r="3" fill="#000"/>`,
    church: c => `<path d="M60 230 V140 L100 100 L140 140 V230 Z" fill="${c}"/><rect x="95" y="60" width="10" height="40" fill="${c}"/><rect x="85" y="72" width="30" height="8" fill="${c}"/><path d="M90 230 V190 Q100 175 110 190 V230" fill="#ffe08a"/>`,
    dagger: c => `<path d="M100 75 L110 175 H90 Z" fill="${c}"/><rect x="75" y="175" width="50" height="7" fill="${c}"/><rect x="95" y="182" width="10" height="35" fill="${c}" opacity=".75"/><circle cx="100" cy="222" r="7" fill="${c}"/>`,
    storm: c => `<path d="M45 140 a30 30 0 0 1 40 -30 a35 35 0 0 1 65 15 a25 25 0 0 1 -5 50 H55 a25 25 0 0 1 -10 -35z" fill="${c}"/><path d="M95 175 l-14 30 h14 l-8 26" stroke="#ffe08a" stroke-width="4" fill="none"/>`,
    teleporter: c => `<ellipse cx="100" cy="215" rx="55" ry="12" fill="${c}"/><path d="M50 215 V115 M150 215 V115" stroke="${c}" stroke-width="5"/><ellipse cx="100" cy="115" rx="55" ry="12" fill="none" stroke="${c}" stroke-width="5"/><path d="M60 125 V205 M140 125 V205 M80 125 V205 M120 125 V205" stroke="#9ad7ff" stroke-width="2" opacity=".6"/>`,
    neon: c => `<rect x="40" y="110" width="120" height="70" rx="10" fill="none" stroke="#ff4fa3" stroke-width="5"/><path d="M60 165 V125 L80 165 V125 M100 125 V165 M115 125 H140 M127 125 V165" stroke="#4ff3ff" stroke-width="5" fill="none"/>`,
    gauge: c => `<path d="M40 190 A60 60 0 0 1 160 190" fill="none" stroke="${c}" stroke-width="10"/><path d="M100 190 L135 140" stroke="#e5343a" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="190" r="8" fill="${c}"/>`,
    ufo: c => `<ellipse cx="100" cy="150" rx="60" ry="16" fill="${c}"/><path d="M70 146 Q100 100 130 146 Z" fill="#9ad7ff" opacity=".8"/><path d="M75 165 L55 230 H145 L125 165 Z" fill="#fff" opacity=".18"/>`,
    lab: c => `<path d="M85 90 V140 L55 210 Q52 222 66 222 H134 Q148 222 145 210 L115 140 V90 Z" fill="none" stroke="${c}" stroke-width="4"/><path d="M62 195 H138 L145 210 Q148 222 134 222 H66 Q52 222 55 210 Z" fill="#3ecf8e" opacity=".8"/><rect x="80" y="84" width="40" height="8" fill="${c}"/>`
  };
  // Which motif each title gets
  const MOTIF = {
    "iron-man": "cave", "incredible-hulk": "lab", "iron-man-2": "checker", "thor": "rainbow", "captain-america-first-avenger": "jet", "avengers": "quantumring",
    "iron-man-3": "xmastree", "thor-dark-world": "eclipse", "captain-america-winter-soldier": "ufo", "guardians-of-the-galaxy": "cassette", "avengers-age-of-ultron": "floatcity",
    "ant-man": "ant", "captain-america-civil-war": "masks", "black-widow": "dolls", "black-panther": "feather", "spider-man-homecoming": "lockers", "doctor-strange": "eye",
    "guardians-of-the-galaxy-vol-2": "sun", "thor-ragnarok": "volcano", "ant-man-and-the-wasp": "wasp", "captain-marvel": "jet", "avengers-infinity-war": "gems",
    "avengers-endgame": "quantumring", "spider-man-far-from-home": "bridge", "wandavision": "tvset", "falcon-winter-soldier": "wings", "loki-s1": "eye",
    "shang-chi": "rings", "eternals": "hand", "hawkeye": "snowflake", "spider-man-no-way-home": "torch", "moon-knight": "pyramid",
    "doctor-strange-multiverse-of-madness": "starportal", "ms-marvel": "bangle", "thor-love-and-thunder": "temple", "she-hulk": "scales", "werewolf-by-night": "fullmoon",
    "black-panther-wakanda-forever": "feather", "guardians-holiday-special": "xmastree", "ant-man-quantumania": "quantumring", "guardians-of-the-galaxy-vol-3": "cage",
    "secret-invasion": "masks", "loki-s2": "loom", "the-marvels": "orbs", "echo": "feather", "deadpool-and-wolverine": "swords", "agatha-all-along": "candles",
    "daredevil-born-again-s1": "scales", "captain-america-brave-new-world": "blossom", "thunderbolts": "asterisk", "ironheart": "gauge", "fantastic-four-first-steps": "rocketship",
    "wonder-man": "clapper", "daredevil-born-again-s2": "church", "punisher-one-last-kill": "flower", "spider-man-brand-new-day": "pin", "visionquest": "circuit",
    "avengers-doomsday": "cracked",
    "what-if-s1": "eye", "i-am-groot": "flower", "what-if-s2": "shards", "x-men-97": "halftone", "what-if-s3": "maze", "your-friendly-neighborhood-spider-man": "halftone",
    "eyes-of-wakanda": "dagger", "marvel-zombies": "hand", "x-men-97-s2": "shards",
    "agents-of-shield": "ufo", "agent-carter": "hat", "daredevil-netflix": "church", "jessica-jones": "neon", "luke-cage": "brick", "iron-fist": "fist", "the-defenders": "brick",
    "inhumans": "fullmoon", "the-punisher-netflix": "dogtags", "runaways": "van", "cloak-and-dagger": "yinyang", "helstrom": "candles", "legion": "maze", "the-gifted": "house",
    "x-men": "torch", "x2": "dam", "x-men-last-stand": "bridge", "x-men-origins-wolverine": "dogtags", "x-men-first-class": "missile", "the-wolverine": "torii",
    "x-men-days-of-future-past": "loom", "deadpool": "taxi", "x-men-apocalypse": "pyramid", "logan": "van", "deadpool-2": "chains", "dark-phoenix": "storm", "the-new-mutants": "hospital",
    "blade-1998": "sun", "blade-2": "bat", "blade-trinity": "dagger", "spider-man-2002": "bridge", "daredevil-2003": "church", "hulk-2003": "lab", "spider-man-2": "train",
    "punisher-2004": "dogtags", "elektra-2005": "dagger", "fantastic-four-2005": "storm", "ghost-rider": "wheel", "spider-man-3": "goo", "fantastic-four-silver-surfer": "surfboard",
    "punisher-war-zone": "neon", "ghost-rider-2": "chains", "amazing-spider-man": "lizard", "amazing-spider-man-2": "clocktower", "fantastic-four-2015": "teleporter",
    "venom": "goo", "spider-verse": "halftone", "venom-2": "gooRed", "morbius": "bat", "spider-verse-2": "shards", "madame-web": "eye", "venom-3": "ufo", "kraven": "paw",
    "spider-noir": "hat"
  };
  M.gooRed = c => M.goo(c, true);

  function stars(r, n, h, maxY = 300) {
    let s = ""; for (let i = 0; i < n; i++) s += `<circle cx="${f(r() * 200)}" cy="${f(r() * maxY)}" r="${f(r() * 1.3 + .3)}" fill="hsl(${h} 80% 92%)" opacity="${f(r() * .7 + .3)}"/>`;
    return s;
  }
  function skyline(r, base, color, layers = 2) {
    let s = "";
    for (let L = 0; L < layers; L++) {
      let x = -5; const op = L ? 1 : .55; const top = base - (L ? 40 : 75);
      while (x < 205) {
        const w = 12 + r() * 22, h = 30 + r() * (base - top);
        s += `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h + 60)}" fill="${color}" opacity="${op}"/>`;
        if (L) for (let wy = base - h + 6; wy < base - 4; wy += 8) for (let wx = x + 3; wx < x + w - 4; wx += 6) if (r() < .35) s += `<rect x="${f(wx)}" y="${f(wy)}" width="2.5" height="3.5" fill="#ffd98a" opacity=".7"/>`;
        x += w + r() * 4;
      }
    }
    return s;
  }
  function hills(r, base, color, amp = 30) {
    let d = `M0 300 L0 ${base}`;
    for (let x = 0; x <= 200; x += 25) d += ` Q${x + 12} ${f(base - r() * amp)} ${x + 25} ${f(base - r() * amp * .5)}`;
    return `<path d="${d} L200 300 Z" fill="${color}"/>`;
  }

  function scene(kind, r, h) {
    const H = (dh, s, l, a = 1) => `hsla(${(h + dh + 360) % 360} ${s}% ${l}% / ${a})`;
    switch (kind) {
      case "city": return `<circle cx="${f(40 + r() * 120)}" cy="${f(60 + r() * 40)}" r="${f(18 + r() * 14)}" fill="${H(30, 90, 80, .85)}"/>` + stars(r, 25, h, 120) + skyline(r, 235, H(0, 40, 8));
      case "space": return stars(r, 90, h) + `<circle cx="${f(130 + r() * 40)}" cy="${f(80 + r() * 50)}" r="${f(30 + r() * 25)}" fill="${H(40, 70, 45)}"/><ellipse cx="150" cy="110" rx="80" ry="10" fill="none" stroke="${H(60, 80, 75, .6)}" stroke-width="2" transform="rotate(-18 150 110)"/><circle cx="${f(30 + r() * 40)}" cy="${f(200 + r() * 40)}" r="${f(8 + r() * 10)}" fill="${H(-60, 60, 60)}"/>`;
      case "cosmic": { let s = stars(r, 60, h); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + r() * .1; s += `<line x1="100" y1="130" x2="${f(100 + Math.cos(a) * 260)}" y2="${f(130 + Math.sin(a) * 260)}" stroke="${H(i % 2 ? 40 : -20, 90, 70, .18)}" stroke-width="${f(2 + r() * 6)}"/>`; } return s + `<circle cx="100" cy="130" r="26" fill="${H(40, 100, 85)}"/><circle cx="100" cy="130" r="44" fill="none" stroke="${H(40, 100, 85, .4)}" stroke-width="2"/>`; }
      case "portal": { let s = skyline(r, 270, H(0, 30, 6), 1); for (let i = 7; i > 0; i--) s += `<ellipse cx="100" cy="110" rx="${i * 13}" ry="${i * 11}" fill="none" stroke="${H(i * 12, 90, 65, .5)}" stroke-width="${f(1 + r() * 3)}" stroke-dasharray="${f(4 + r() * 10)} ${f(2 + r() * 6)}"/>`; return s + `<circle cx="100" cy="110" r="12" fill="${H(30, 100, 85)}"/>`; }
      case "realm": return `<circle cx="100" cy="90" r="50" fill="${H(40, 90, 70, .5)}"/>` + stars(r, 30, h, 160) + hills(r, 200, H(10, 40, 20), 60) + `<path d="M100 40 L108 200 L92 200 Z" fill="${H(40, 90, 80, .35)}"/>` + hills(r, 240, H(0, 40, 10), 30);
      case "tech": { let s = ""; for (let i = 0; i < 18; i++) { const y = f(r() * 300), x = f(r() * 200); s += `<path d="M${x} ${y} h${f(20 + r() * 40)} v${f(-20 + r() * 40)} h${f(20 + r() * 30)}" fill="none" stroke="${H(10, 90, 65, .45)}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="2.5" fill="${H(10, 90, 75)}"/>`; } return s + `<circle cx="100" cy="140" r="38" fill="none" stroke="${H(0, 90, 75, .6)}" stroke-width="3"/><circle cx="100" cy="140" r="22" fill="${H(0, 90, 70, .25)}"/>`; }
      case "quantum": { let s = ""; for (let i = 1; i < 9; i++) { const R = i * 16, pts = [...Array(6)].map((_, k) => `${f(100 + R * Math.cos(k * Math.PI / 3 + i * .2))},${f(140 + R * Math.sin(k * Math.PI / 3 + i * .2))}`).join(" "); s += `<polygon points="${pts}" fill="none" stroke="${H(i * 20, 90, 65, .45)}" stroke-width="1.5"/>`; } return s + stars(r, 50, h + 120); }
      case "mystic": { let s = stars(r, 25, h); for (let i = 1; i < 5; i++) s += `<circle cx="100" cy="130" r="${i * 18}" fill="none" stroke="${H(30, 95, 65, .55)}" stroke-width="${i === 4 ? 3 : 1.3}" stroke-dasharray="${i % 2 ? "2 5" : "none"}"/>`; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += `<rect x="${f(100 + Math.cos(a) * 80 - 3)}" y="${f(130 + Math.sin(a) * 80 - 3)}" width="6" height="6" fill="${H(30, 95, 70, .7)}" transform="rotate(45 ${f(100 + Math.cos(a) * 80)} ${f(130 + Math.sin(a) * 80)})"/>`; } return s; }
      case "jungle": return `<circle cx="100" cy="100" r="40" fill="${H(40, 80, 70, .4)}"/>` + hills(r, 190, H(-20, 45, 20), 50) + hills(r, 230, H(-20, 50, 13), 40) + hills(r, 265, H(-20, 50, 7), 25);
      case "ocean": { let s = `<circle cx="${f(60 + r() * 80)}" cy="90" r="34" fill="${H(30, 80, 80, .7)}"/>`; for (let i = 0; i < 9; i++) { const y = 170 + i * 15; s += `<path d="M-10 ${y} Q25 ${y - 8} 50 ${y} T100 ${y} T150 ${y} T210 ${y} V300 H-10Z" fill="${H(0, 60, 40 - i * 3.5, .55)}"/>`; } return s; }
      case "desert": return `<circle cx="${f(60 + r() * 80)}" cy="100" r="36" fill="${H(30, 100, 75, .9)}"/>` + hills(r, 215, H(10, 50, 30), 30) + hills(r, 250, H(10, 50, 18), 25);
      case "war": { let s = ""; for (let i = 0; i < 3; i++) s += `<path d="M${f(30 + i * 70)} 300 L${f(r() * 200)} 0 L${f(r() * 200 + 30)} 0 Z" fill="${H(30, 60, 80, .12)}"/>`; return s + hills(r, 240, H(20, 25, 12), 20) + `<rect x="0" y="0" width="200" height="300" fill="${H(30, 50, 50, .08)}"/>`; }
      case "split": return `<path d="M0 0 H120 L80 300 H0 Z" fill="${H(0, 70, 35, .55)}"/><path d="M120 0 H200 V300 H80 Z" fill="${H(180, 70, 35, .55)}"/><path d="M120 0 L80 300" stroke="#fff" stroke-width="2" opacity=".5"/>` + stars(r, 20, h);
      case "branches": { let s = ""; const branch = (x, y, a, len, d) => { if (d > 6) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${H(d * 15, 90, 65, .75 - d * .08)}" stroke-width="${f(5 - d * .65)}" stroke-linecap="round"/>`; branch(x2, y2, a - .35 - r() * .3, len * .78, d + 1); branch(x2, y2, a + .35 + r() * .3, len * .78, d + 1); }; branch(100, 300, -Math.PI / 2, 70, 0); return stars(r, 30, h) + s; }
      case "tv": { let s = ""; for (let i = 0; i < 7; i++) s += `<rect x="${i * 29}" y="0" width="29" height="300" fill="hsl(${i * 51} 60% 45% / .35)"/>`; return s + `<rect x="35" y="80" width="130" height="100" rx="18" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M80 80 L60 55 M120 80 L140 55" stroke="#fff" stroke-width="3" opacity=".6"/>`; }
      case "void": { let s = ""; for (let i = 0; i < 40; i++) s += `<circle cx="${f(r() * 200)}" cy="${f(150 + r() * 150)}" r="${f(4 + r() * 16)}" fill="${H(0, 20, 8 + r() * 12)}"/>`; return `<circle cx="100" cy="110" r="60" fill="${H(0, 0, 2)}"/><circle cx="100" cy="110" r="66" fill="none" stroke="${H(30, 90, 70, .5)}" stroke-width="2"/>` + s; }
      case "retro": { let s = ""; for (let i = 0; i < 6; i++) s += `<circle cx="100" cy="300" r="${60 + i * 34}" fill="none" stroke="hsl(${200 + i * 4} 70% ${60 - i * 4}% / .6)" stroke-width="10"/>`; return s + `<circle cx="100" cy="300" r="50" fill="hsl(35 90% 60%)"/>` + stars(r, 30, 200, 140); }
      case "school": return stars(r, 25, h, 140) + `<path d="M40 230 V150 L100 110 L160 150 V230 Z" fill="${H(0, 30, 12)}"/><path d="M90 230 V185 a10 10 0 0 1 20 0 V230" fill="${H(40, 90, 70, .7)}"/>` + [55, 130].map(x => `<rect x="${x}" y="160" width="14" height="18" fill="${H(40, 90, 70, .6)}"/>`).join("") + hills(r, 235, H(0, 30, 8), 10);
      case "phoenix": { let s = stars(r, 30, h); for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * .18; s += `<path d="M100 170 Q${f(100 + Math.cos(a) * 60)} ${f(170 + Math.sin(a) * 140)} ${f(100 + Math.cos(a) * 110)} ${f(170 + Math.sin(a) * 90)}" fill="none" stroke="hsl(${15 + i * 3} 100% 60% / .6)" stroke-width="${f(3 + r() * 4)}"/>`; } return s + `<circle cx="100" cy="170" r="14" fill="hsl(40 100% 80%)"/>`; }
      case "doom": { let s = ""; for (let i = 0; i < 12; i++) s += `<path d="M${f(r() * 200)} 0 L${f(r() * 200)} 300" stroke="hsl(120 90% 55% / ${f(.05 + r() * .15)})" stroke-width="${f(1 + r() * 8)}"/>`; return s + `<circle cx="100" cy="130" r="54" fill="none" stroke="hsl(120 90% 60% / .6)" stroke-width="2"/><circle cx="100" cy="130" r="38" fill="none" stroke="hsl(120 90% 60% / .3)" stroke-width="8"/>` + stars(r, 30, 120); }
      default: return stars(r, 50, h);
    }
  }

  function posterSvg(t, hue) {
    const r = rng(t.id);
    hue = (hue + Math.floor(rng(t.id + "h")() * 70) - 35 + 360) % 360; // each title gets its own shade
    const kind = SCENE[t.id] || "space";
    const bg = kind === "doom" ? "hsl(130 60% 6%)" : `hsl(${hue} 55% 12%)`;
    const glow = kind === "doom" ? "hsl(130 70% 25%)" : `hsl(${hue} 75% 38%)`;
    return `<svg class="art" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><radialGradient id="g-${t.id}" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="${glow}"/><stop offset="1" stop-color="${bg}"/></radialGradient>
      <linearGradient id="s-${t.id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient></defs>
      <rect width="200" height="300" fill="url(#g-${t.id})"/>${scene(kind, r, hue)}<rect width="200" height="300" fill="#000" opacity=".28"/>
      ${M[MOTIF[t.id]] ? `<g opacity=".95">${M[MOTIF[t.id]](`hsl(${(hue + 25) % 360} 85% 78%)`)}</g>` : ""}<rect width="200" height="300" fill="url(#s-${t.id})"/></svg>`;
  }

  window.Art = { icon, charIcon: id => CHAR_ICON[id] || "sparkle", posterSvg };
})();

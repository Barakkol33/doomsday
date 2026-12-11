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
    const kind = SCENE[t.id] || "space";
    const bg = kind === "doom" ? "hsl(130 60% 6%)" : `hsl(${hue} 55% 12%)`;
    const glow = kind === "doom" ? "hsl(130 70% 25%)" : `hsl(${hue} 75% 38%)`;
    return `<svg class="art" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><radialGradient id="g-${t.id}" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="${glow}"/><stop offset="1" stop-color="${bg}"/></radialGradient>
      <linearGradient id="s-${t.id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient></defs>
      <rect width="200" height="300" fill="url(#g-${t.id})"/>${scene(kind, r, hue)}<rect width="200" height="300" fill="url(#s-${t.id})"/></svg>`;
  }

  window.Art = { icon, charIcon: id => CHAR_ICON[id] || "sparkle", posterSvg };
})();

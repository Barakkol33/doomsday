// Extra data for the Doomsday Prep features.
window.MCU = window.MCU || {};

// Runtime in minutes. Series are approximate season totals.
window.MCU.runtime = {
  "iron-man": 126, "incredible-hulk": 112, "iron-man-2": 124, "thor": 115, "captain-america-first-avenger": 124, "avengers": 143,
  "iron-man-3": 130, "thor-dark-world": 112, "captain-america-winter-soldier": 136, "guardians-of-the-galaxy": 121,
  "avengers-age-of-ultron": 141, "ant-man": 117, "captain-america-civil-war": 147, "black-widow": 134, "black-panther": 134,
  "spider-man-homecoming": 133, "doctor-strange": 115, "guardians-of-the-galaxy-vol-2": 136, "thor-ragnarok": 130,
  "ant-man-and-the-wasp": 118, "captain-marvel": 123, "avengers-infinity-war": 149, "avengers-endgame": 181,
  "spider-man-far-from-home": 129, "wandavision": 350, "falcon-winter-soldier": 300, "loki-s1": 300, "shang-chi": 132,
  "eternals": 156, "hawkeye": 300, "spider-man-no-way-home": 148, "moon-knight": 300,
  "doctor-strange-multiverse-of-madness": 126, "ms-marvel": 270, "thor-love-and-thunder": 119, "she-hulk": 270,
  "werewolf-by-night": 53, "black-panther-wakanda-forever": 161, "guardians-holiday-special": 44,
  "ant-man-quantumania": 125, "guardians-of-the-galaxy-vol-3": 150, "secret-invasion": 270, "loki-s2": 300,
  "the-marvels": 105, "echo": 200, "deadpool-and-wolverine": 128, "agatha-all-along": 340,
  "daredevil-born-again-s1": 450, "captain-america-brave-new-world": 118, "thunderbolts": 127, "ironheart": 270,
  "fantastic-four-first-steps": 115, "wonder-man": 240, "daredevil-born-again-s2": 400, "punisher-one-last-kill": 48,
  "spider-man-brand-new-day": 135, "visionquest": 400,
  "x-men": 104, "x2": 133, "x-men-last-stand": 104, "x-men-origins-wolverine": 107, "x-men-first-class": 132,
  "the-wolverine": 126, "x-men-days-of-future-past": 132, "deadpool": 108, "x-men-apocalypse": 144, "logan": 137,
  "deadpool-2": 119, "dark-phoenix": 113, "the-new-mutants": 94
};

// How much each title matters for Avengers: Doomsday (this guide's own judgment).
window.MCU.priority = {
  essential: ["avengers-infinity-war", "avengers-endgame", "loki-s1", "loki-s2", "doctor-strange-multiverse-of-madness",
    "spider-man-no-way-home", "deadpool-and-wolverine", "captain-america-brave-new-world", "thunderbolts", "fantastic-four-first-steps"],
  helpful: ["avengers", "captain-america-civil-war", "falcon-winter-soldier", "wandavision", "black-panther-wakanda-forever",
    "the-marvels", "ant-man-quantumania", "spider-man-brand-new-day", "black-widow", "shang-chi", "visionquest",
    "x-men", "x-men-days-of-future-past", "logan"]
};

// Which universe each character comes from (default: Earth-616, the main MCU).
window.MCU.universes = [
  { id: "616", name: "Earth-616", sub: "The main MCU: every film from Iron Man onward", hue: 355 },
  { id: "828", name: "Earth-828", sub: "The Fantastic Four's retro-futurist world", hue: 200, chars: ["reed", "sue", "johnny", "ben", "galactus"] },
  { id: "fox", name: "Earth-10005", sub: "Deadpool's world, home of the Fox X-Men films", hue: 48,
    chars: ["wade", "logan", "laura", "gambit", "xavier", "magneto", "cyclops", "jeanfox", "storm", "rogue", "mystique", "nightcrawler", "beast"] },
  { id: "tva", name: "Outside time", sub: "The TVA, the End of Time and the Void", hue: 45, chars: ["loki", "sylvie", "mobius", "kang"] },
  { id: "doom", name: "Unknown", sub: "First seen on Earth-828. His origin is the big question.", hue: 130, chars: ["doom"] }
];
window.MCU.universeNotes = {
  beast: "Kelsey Grammer's Beast appears in The Marvels' mid-credits scene, in a universe like the Fox films'.",
  loki: "Originally from Earth-616; now holds every timeline together.",
  wade: "Fox's Deadpool, brought into the MCU by the TVA.",
  logan: "A variant from a different Fox-like world, now living in Wade's universe."
};

// Trivia: q = question, a = correct answer, o = wrong options.
window.MCU.trivia = {
  "iron-man": [{ q: "Where is Tony Stark held captive at the start?", a: "Afghanistan", o: ["Sokovia", "Siberia", "Latveria"] },
    { q: "What keeps the shrapnel away from Tony's heart?", a: "An arc reactor-powered electromagnet", o: ["A vibranium plate", "Extremis", "Nanotech"] }],
  "incredible-hulk": [{ q: "Which monster does Emil Blonsky become?", a: "Abomination", o: ["The Leader", "Red Hulk", "Absorbing Man"] }],
  "iron-man-2": [{ q: "What does Tony create to replace palladium?", a: "A new element", o: ["Vibranium", "Adamantium", "A Tesseract shard"] },
    { q: "Who becomes War Machine?", a: "James Rhodes", o: ["Happy Hogan", "Justin Hammer", "Ivan Vanko"] }],
  "thor": [{ q: "Who are Loki's birth people?", a: "The Frost Giants", o: ["The Dark Elves", "The Kree", "The Eternals"] },
    { q: "What does Thor destroy to stop Loki?", a: "The Bifrost bridge", o: ["Mjolnir", "The Destroyer", "Odin's throne"] }],
  "captain-america-first-avenger": [{ q: "Who created the super-soldier serum?", a: "Dr. Abraham Erskine", o: ["Howard Stark", "Arnim Zola", "Bruce Banner"] },
    { q: "In what year does Steve wake up?", a: "2011", o: ["1995", "2008", "2014"] }],
  "avengers": [{ q: "Whose death unites the team?", a: "Agent Coulson", o: ["Maria Hill", "Erik Selvig", "Nick Fury"] },
    { q: "Where does Tony send the nuclear missile?", a: "Through the portal into space", o: ["Into the Hudson", "At Stark Tower", "Into Asgard"] }],
  "iron-man-3": [{ q: "Who is “the Mandarin” really?", a: "An actor named Trevor Slattery", o: ["Aldrich Killian", "Justin Hammer", "Wenwu"] }],
  "thor-dark-world": [{ q: "Which Infinity Stone is the Aether?", a: "Reality", o: ["Space", "Power", "Soul"] }],
  "captain-america-winter-soldier": [{ q: "Which organization was hiding inside S.H.I.E.L.D.?", a: "HYDRA", o: ["A.I.M.", "The Hand", "The Ten Rings"] },
    { q: "Who is the Winter Soldier?", a: "Bucky Barnes", o: ["Brock Rumlow", "Alexei Shostakov", "John Walker"] }],
  "guardians-of-the-galaxy": [{ q: "Which Stone is inside the Orb?", a: "Power", o: ["Time", "Mind", "Reality"] },
    { q: "Who sacrifices himself to save the team?", a: "Groot", o: ["Yondu", "Drax", "Rocket"] }],
  "avengers-age-of-ultron": [{ q: "Which Maximoff twin dies in Sokovia?", a: "Pietro", o: ["Wanda", "Neither", "Both"] },
    { q: "Which Stone is in Vision's forehead?", a: "Mind", o: ["Soul", "Space", "Time"] }],
  "ant-man": [{ q: "Where does Scott go to stop Yellowjacket?", a: "The Quantum Realm", o: ["The Dark Dimension", "The Void", "The Soul World"] }],
  "captain-america-civil-war": [{ q: "What document splits the Avengers?", a: "The Sokovia Accords", o: ["The Insight Protocol", "The Superhuman Act", "The Hydra Charter"] },
    { q: "Who frames Bucky for the UN bombing?", a: "Helmut Zemo", o: ["Thaddeus Ross", "Crossbones", "Alexander Pierce"] }],
  "black-panther": [{ q: "What grants the Black Panther's powers?", a: "The heart-shaped herb", o: ["Vibranium serum", "The Panther god's blade", "A cosmic stone"] },
    { q: "Who takes the throne from T'Challa?", a: "Erik Killmonger", o: ["M'Baku", "Ulysses Klaue", "W'Kabi"] }],
  "spider-man-homecoming": [{ q: "The Vulture is the father of…", a: "Liz, Peter's homecoming date", o: ["MJ", "Betty Brant", "Ned"] }],
  "doctor-strange": [{ q: "How does Strange defeat Dormammu?", a: "He traps them both in a time loop", o: ["He seals the Dark Dimension", "He uses the Mind Stone", "Mordo banishes him"] }],
  "guardians-of-the-galaxy-vol-2": [{ q: "What is Ego?", a: "A living planet (a Celestial)", o: ["A Kree admiral", "A Skrull", "An Eternal"] },
    { q: "Who dies saving Quill?", a: "Yondu", o: ["Kraglin", "Drax", "Groot"] }],
  "thor-ragnarok": [{ q: "Who is Hela?", a: "Odin's firstborn", o: ["Loki's daughter", "Frigga's sister", "A Valkyrie"] },
    { q: "Where does Thor find the Hulk?", a: "Sakaar", o: ["Vormir", "Knowhere", "Titan"] }],
  "captain-marvel": [{ q: "How does Nick Fury lose his eye?", a: "Goose the Flerken scratches it", o: ["A Skrull attack", "A Kree blast", "An explosion in Budapest"] },
    { q: "When is the film set?", a: "1995", o: ["1989", "2003", "1968"] }],
  "avengers-infinity-war": [{ q: "Where does Thanos get the Soul Stone?", a: "Vormir", o: ["Xandar", "Nidavellir", "Knowhere"] },
    { q: "How many futures does Strange view?", a: "14,000,605", o: ["1,000,000", "14,000", "Infinity"] }],
  "avengers-endgame": [{ q: "How many years pass after the Snap?", a: "Five", o: ["Two", "Ten", "One"] },
    { q: "Who gets Steve's shield?", a: "Sam Wilson", o: ["Bucky Barnes", "John Walker", "Peter Parker"] }],
  "spider-man-far-from-home": [{ q: "What are the Elementals really?", a: "Drone-powered illusions", o: ["Multiverse monsters", "Skrulls", "Sorcery"] }],
  "wandavision": [{ q: "Who is “Agnes” really?", a: "Agatha Harkness", o: ["Monica Rambeau", "Darcy Lewis", "Wanda's mother"] },
    { q: "What are the twins' names?", a: "Billy and Tommy", o: ["Pietro and Billy", "Tommy and Teddy", "Vis and Wan"] }],
  "loki-s1": [{ q: "What does TVA stand for?", a: "Time Variance Authority", o: ["Temporal Vector Agency", "Timeline Vigilance Agency", "Time Vault Archive"] },
    { q: "Who lives at the End of Time?", a: "He Who Remains", o: ["The Time-Keepers", "Odin", "Doctor Doom"] }],
  "spider-man-no-way-home": [{ q: "Who kills Aunt May?", a: "Green Goblin", o: ["Doc Ock", "Electro", "Mysterio"] },
    { q: "What does Strange's final spell do?", a: "Makes everyone forget Peter Parker", o: ["Sends Peter to another universe", "Closes the Sanctum", "Erases Spider-Man's powers"] }],
  "doctor-strange-multiverse-of-madness": [{ q: "What is an incursion?", a: "Two universes colliding and destroying each other", o: ["A Skrull invasion", "A spell that opens portals", "A Kang attack"] },
    { q: "Who can travel between universes?", a: "America Chavez", o: ["Kamala Khan", "Wong", "Clea"] }],
  "ant-man-quantumania": [{ q: "Who was trapped in the Quantum Realm?", a: "Kang the Conqueror", o: ["Darren Cross", "Ghost", "Doctor Doom"] }],
  "black-panther-wakanda-forever": [{ q: "Who rules Talokan?", a: "Namor", o: ["Attuma", "M'Baku", "Killmonger"] }],
  "loki-s2": [{ q: "What does Loki ultimately become?", a: "The God of Stories, holding the timelines together", o: ["King of Asgard", "Director of the TVA", "The new He Who Remains, ruling"] }],
  "the-marvels": [{ q: "Which X-Men character appears in the mid-credits scene?", a: "Beast", o: ["Cyclops", "Wolverine", "Professor X"] }],
  "deadpool-and-wolverine": [{ q: "Why is Wade's universe dying?", a: "Its “anchor being,” Logan, has died", o: ["An incursion", "Kang attacked it", "Thanos snapped it"] },
    { q: "Who rules the Void?", a: "Cassandra Nova", o: ["Alioth", "Paradox", "Mephisto"] }],
  "captain-america-brave-new-world": [{ q: "What metal is in Celestial Island?", a: "Adamantium", o: ["Vibranium", "Uru", "Carbonadium"] },
    { q: "What does President Ross become?", a: "The Red Hulk", o: ["The Leader", "Abomination", "Red Skull"] }],
  "thunderbolts": [{ q: "What does Val call the team?", a: "The New Avengers", o: ["The Secret Avengers", "The Dark Avengers", "The Young Avengers"] },
    { q: "What is Bob's dark side called?", a: "The Void", o: ["The Sentry", "The Blight", "The Shadow"] }],
  "fantastic-four-first-steps": [{ q: "Who heralds Galactus's arrival?", a: "The Silver Surfer", o: ["Doctor Doom", "Mole Man", "The Watcher"] },
    { q: "What is the Fantastic Four's universe?", a: "Earth-828", o: ["Earth-616", "Earth-10005", "Earth-838"] }],
  "x-men": [{ q: "Where is the final battle?", a: "The Statue of Liberty", o: ["Alcatraz", "Alkali Lake", "The White House"] }],
  "x2": [{ q: "Who sacrifices herself at Alkali Lake?", a: "Jean Grey", o: ["Storm", "Rogue", "Mystique"] }],
  "x-men-first-class": [{ q: "Which crisis is the backdrop?", a: "The Cuban Missile Crisis", o: ["The Moon landing", "The Vietnam War", "The Berlin Airlift"] }],
  "x-men-days-of-future-past": [{ q: "What year does Logan's mind go back to?", a: "1973", o: ["1962", "1983", "1945"] }],
  "logan": [{ q: "Who is Laura?", a: "A young mutant made from Logan's DNA", o: ["Xavier's granddaughter", "Jean's daughter", "A Reaver"] }]
};

// Where every Infinity Stone was, in order. `t` = title id.
window.MCU.stones = [
  { name: "Space", color: "#3d8bff", steps: [
    { t: "captain-america-first-avenger", text: "HYDRA's power source (the Tesseract)" }, { t: "captain-marvel", text: "Hidden in Mar-Vell's lab; swallowed by Goose" },
    { t: "avengers", text: "Stolen by Loki, then taken to Asgard" }, { t: "thor-ragnarok", text: "Loki takes it as Asgard falls" },
    { t: "avengers-infinity-war", text: "Thanos crushes the Tesseract" }] },
  { name: "Mind", color: "#f5c542", steps: [
    { t: "avengers", text: "Inside Loki's scepter" }, { t: "captain-america-winter-soldier", text: "Used by HYDRA on the Maximoff twins" },
    { t: "avengers-age-of-ultron", text: "Gives life to Vision" }, { t: "avengers-infinity-war", text: "Ripped from Vision by Thanos" }] },
  { name: "Reality", color: "#e5343a", steps: [
    { t: "thor-dark-world", text: "The Aether, inside Jane Foster" }, { t: "thor-dark-world", text: "Given to the Collector" },
    { t: "avengers-infinity-war", text: "Taken by Thanos on Knowhere" }] },
  { name: "Power", color: "#a46bff", steps: [
    { t: "guardians-of-the-galaxy", text: "Inside the Orb" }, { t: "guardians-of-the-galaxy", text: "Guarded by the Nova Corps" },
    { t: "avengers-infinity-war", text: "Thanos devastates Xandar to take it" }] },
  { name: "Time", color: "#3ecf8e", steps: [
    { t: "doctor-strange", text: "The Eye of Agamotto" }, { t: "avengers-infinity-war", text: "Strange gives it up to save Tony" }] },
  { name: "Soul", color: "#ff8a3d", steps: [
    { t: "avengers-infinity-war", text: "On Vormir, guarded by Red Skull; Gamora is sacrificed" },
    { t: "avengers-endgame", text: "Natasha's sacrifice wins it back" }] }
];
window.MCU.stonesEnd = { t: "avengers-endgame", text: "Thanos destroys the originals. The Time Heist borrows them from the past; Hulk snaps everyone back, Tony snaps Thanos away, and Steve returns each Stone to its time." };

// "Previously on…" swipeable recap. Each card: title, text, refs (title ids it spoils).
window.MCU.recap = [
  { h: "Six Stones", p: "The universe began with six Infinity Stones: Space, Mind, Reality, Power, Time and Soul. Most of the first 22 films are about who holds them.", refs: ["avengers-infinity-war"] },
  { h: "The Avengers assemble", p: "When Loki brings an alien army to New York in 2012, Nick Fury's team of heroes forms. Thanos was the one behind Loki.", refs: ["avengers"] },
  { h: "The team breaks", p: "Tony's AI Ultron nearly ends the world, leading to the Sokovia Accords. Steve and Tony fight over oversight, and the Avengers split.", refs: ["avengers-age-of-ultron", "captain-america-civil-war"] },
  { h: "The Snap", p: "Thanos collects all six Stones and wipes out half of all life. For five years the world mourns.", refs: ["avengers-infinity-war"] },
  { h: "Whatever it takes", p: "A Time Heist brings everyone back. Natasha and Tony die winning. Steve lives out his life in the past and gives the shield to Sam Wilson.", refs: ["avengers-endgame"] },
  { h: "The multiverse breaks open", p: "Loki and Sylvie reach the End of Time. Sylvie kills He Who Remains, and timelines start to branch without limit. Loki becomes the god holding them all together.", refs: ["loki-s1", "loki-s2"] },
  { h: "Universes can collide", p: "When two universes collide (an incursion), both can be destroyed. Wanda's hunt across the multiverse shows how dangerous it has become.", refs: ["doctor-strange-multiverse-of-madness", "wandavision"] },
  { h: "Spider-Man, forgotten", p: "To fix a broken spell, Strange makes the whole world forget Peter Parker. Four years later, he's still alone, until a clue points to space.", refs: ["spider-man-no-way-home", "spider-man-brand-new-day"] },
  { h: "A new Captain America", p: "Sam Wilson takes up the shield, stops the Red Hulk and hears a warning: other Earths are coming.", refs: ["falcon-winter-soldier", "captain-america-brave-new-world"] },
  { h: "The New Avengers", p: "With no official Avengers, a team of antiheroes led by Yelena gets branded as the New Avengers. Then a ship arrives from another dimension.", refs: ["thunderbolts"] },
  { h: "The First Family", p: "On Earth-828, the Fantastic Four stop Galactus and welcome their son Franklin. Four years later, Doctor Doom is seen with the child.", refs: ["fantastic-four-first-steps"] },
  { h: "Mutants, everywhere", p: "Deadpool brought Fox's mutants into the MCU's orbit, Beast appeared in The Marvels, Kamala Khan is a mutant, and Jean Grey was found in New York.", refs: ["deadpool-and-wolverine", "the-marvels", "ms-marvel", "spider-man-brand-new-day"] },
  { h: "Doomsday", p: "Heroes from several universes are on a collision course with Victor von Doom. In theaters December 18, 2026. After that: Secret Wars.", refs: [] }
];

// Language support (English / Hebrew). Hebrew switches the page to right-to-left.
// UI strings are keyed by their English text; data translations live in data/he/*.js.
(() => {
  "use strict";
  const KEY = "doomsday:lang";
  let lang = "en";
  try {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "he" || fromUrl === "en") localStorage.setItem(KEY, fromUrl);
    lang = localStorage.getItem(KEY) || "en";
  } catch (e) { /* storage unavailable */ }

  const HE = {
    // Tabs, toolbar, settings
    "Quick reminder": "תזכורת מהירה", "Movies & Shows": "סרטים וסדרות", "Characters": "דמויות", "Events": "אירועים", "More": "עוד",
    "All": "הכול", "Before Endgame": "לפני סוף המשחק", "After Endgame": "אחרי סוף המשחק", "Netflix & TV": "נטפליקס וטלוויזיה", "X-Men": "אקס-מן", "Other": "אחר",
    "Release order": "סדר יציאה", "Timeline": "ציר זמן", "All titles": "כל הכותרים", "Essential": "חובה", "Essential + helpful": "חובה + מומלץ",
    "List": "רשימה", "Grid": "רשת", "Search…": "חיפוש…", "Settings": "הגדרות",
    "Hide spoilers for everything I haven't seen": "הסתרת ספוילרים לכל מה שעוד לא ראיתי",
    "Plots of unseen titles, plus characters and events that involve them, start blurred. Tap any blur to reveal it.": "עלילות של כותרים שלא ראיתם, ודמויות ואירועים שקשורים אליהם, יוצגו מטושטשים. לחצו על טשטוש כדי לחשוף.",
    "Tip: on any title, choose 🙈 No spoilers to protect just that one, plus later titles that share its characters.": "טיפ: בכל כותר אפשר לבחור 🙈 בלי ספוילרים כדי להגן רק עליו, ועל כותרים מאוחרים יותר עם אותן דמויות.",
    "Your data": "הנתונים שלכם", "Your choices are saved in this browser's local storage. Nothing leaves your device.": "הבחירות שלכם נשמרות בדפדפן הזה. שום דבר לא יוצא מהמכשיר.",
    "Export backup": "ייצוא גיבוי", "Import file": "ייבוא קובץ", "Paste backup": "הדבקת גיבוי", "Reset all": "איפוס הכול", "Done": "סיום",
    "Paste your backup text here": "הדביקו כאן את טקסט הגיבוי", "Language": "שפה",
    "Fan-made guide. Not affiliated with Marvel, Disney or 20th Century Studios.": "מדריך של מעריצים. לא קשור למארוול, דיסני או 20th Century Studios.",
    "Tap again to clear everything": "לחצו שוב כדי למחוק הכול", "All marks cleared.": "כל הסימונים נמחקו.",
    "Backup copied to clipboard (and downloaded if your browser allows).": "הגיבוי הועתק ללוח (והורד, אם הדפדפן מאפשר).", "Backup downloaded.": "הגיבוי הורד.",
    "Backup restored ✓": "הגיבוי שוחזר ✓", "That isn't a valid backup.": "זה לא גיבוי תקין.",
    // Sections
    "Before & including Endgame": "לפני סוף המשחק (כולל)", "After Endgame": "אחרי סוף המשחק", "Coming next": "בקרוב",
    "X-Men (Fox films & shows)": "אקס-מן (סרטים וסדרות של פוקס)", "Marvel TV: Netflix, ABC & more": "הטלוויזיה של מארוול: נטפליקס, ABC ועוד", "Other Marvel movies": "סרטי מארוול אחרים",
    "The Infinity Saga · 2008–2019": "סאגת האינסוף · 2008–2019", "The Multiverse Saga · 2019–2026": "סאגת המולטיוורס · 2019–2026", "December 18, 2026": "17 בדצמבר 2026 (בישראל)",
    "20th Century Fox · 2000–2020, plus the X-Men '97 cartoon · its heroes return in Doomsday": "20th Century Fox · 2000–2020, ועוד הסדרה המצוירת אקס-מן 97 · הגיבורים שלה חוזרים בעלייתו של ד״ר דום",
    "2013–2020 · Daredevil, Jessica Jones, the Punisher and friends · now part of the MCU's story": "2013–2020 · דרדוויל, ג'סיקה ג'ונס, המעניש וחברים · עכשיו חלק מהסיפור של ה-MCU",
    "Sony & Fox · earlier Spider-Men, Venom, Blade, Elektra and more · some crossed into the MCU": "סוני ופוקס · ספיידרמנים קודמים, ונום, בלייד, אלקטרה ועוד · חלקם עברו ל-MCU",
    "Avengers": "הנוקמים", "Guardians": "השומרים", "Street level": "גיבורי רחוב", "Cosmic": "קוסמי", "Mystic": "מיסטי", "Multiverse": "מולטיוורס", "X-Men & Fox": "אקס-מן ופוקס", "Villains": "נבלים",
    // Cards & lists
    "Movie": "סרט", "Series": "סדרה", "Special": "ספיישל", "TV": "טלוויזיה", "OTHER": "אחר", "X-MEN": "אקס-מן", "SOON": "בקרוב", "PHASE": "שלב",
    "I've seen it": "ראיתי", "Mark seen": "סמנו כנצפה", "Not seen: hide spoilers": "לא ראיתי: הסתירו ספוילרים", "Hide spoilers": "הסתרת ספוילרים",
    "Not seen": "לא ראיתי", "✓ Seen": "✓ ראיתי", "🙈 No spoilers": "🙈 בלי ספוילרים", "WATCHED": "נצפה", "CAUGHT UP": "מעודכן", "set": "מתרחש",
    "Search on Google ↗": "חיפוש בגוגל ↗", "Google Images ↗": "תמונות בגוגל ↗", "Helpful": "מומלץ",
    "watched": "נצפו", "in this section": "בחלק הזה", "seen": "נצפו",
    "Showing the 10 titles that matter most for Doomsday.": "מוצגים 10 הכותרים החשובים ביותר לעלייתו של ד״ר דום.",
    "Showing the essential titles plus helpful background.": "מוצגים כותרי החובה ועוד רקע מומלץ.",
    "These picks are this guide's own judgment.": "הבחירות האלה הן שיקול הדעת של המדריך.",
    "Timeline order is in-universe and approximate. Each section still keeps its own titles.": "סדר ציר הזמן הוא בתוך העולם הבדיוני ומשוער. כל חלק עדיין שומר על הכותרים שלו.",
    "Ordered by first appearance": "לפי הופעה ראשונה", "timeline order": "סדר ציר הזמן", "release order": "סדר יציאה",
    // Detail pages
    "← All titles": "→ כל הסרטים והסדרות", "← All characters": "→ כל הדמויות", "← All events": "→ כל האירועים",
    "Phase": "שלב", "Released": "יצא", "Set": "מתרחש",
    "✓ Mark everything before this as seen": "✓ סמנו את כל מה שלפני זה כנצפה",
    "What we know": "מה ידוע", "Key plot points": "נקודות עלילה עיקריות", "What's next": "מה הלאה", "Credits scenes": "סצנות קרדיטים",
    "Recap videos": "סרטוני סיכום", "Played by": "בגילום", "Story so far": "הסיפור עד עכשיו", "Status:": "מצב:", "Appearances": "הופעות",
    "None listed.": "לא רשום.", "Key events": "אירועים מרכזיים", "What happened": "מה קרה", "Why it matters": "למה זה חשוב",
    "Where it happens": "איפה זה קורה", "Who's involved": "מי מעורב", "Nothing matches.": "אין תוצאות.", "Not found.": "לא נמצא.", "Back to the list": "חזרה לרשימה",
    "Hidden: spoilers for": "מוסתר: ספוילרים ל", "Tap to reveal": "לחצו כדי לחשוף",
    "DOOMSDAY": "ד״ר דום", "Road to": "הדרך ל", "NOW": "עכשיו", "d": "י׳",
    // Features
    "Trivia": "טריוויה", "Correct!": "נכון!", "Not quite. It's": "לא בדיוק. התשובה היא", "Try again": "נסו שוב",
    "Mark this as seen to unlock {n} question(s).": "סמנו שראיתם כדי לפתוח {n} שאלות.",
    "Jump to": "קפיצה ל", "in": "בסרטון", "starts at": "מתחיל ב", "by": "מאת", "Recap at": "סיכום ב", "Recap video": "סרטון סיכום",
    "Open “{v}” at {t}": "פתיחת “{v}” ב-{t}",
    "Extras for fans who want to go deeper.": "תוספות למעריצים שרוצים להעמיק.", "Infinity Stones trail": "המסלול של אבני האינסוף",
    "Background from the first saga: where each Stone was, movie by movie. The Stones were destroyed or returned in Endgame, so they matter less for Doomsday. Tap a step to open that title.":
      "רקע מהסאגה הראשונה: איפה הייתה כל אבן, סרט אחרי סרט. האבנים הושמדו או הוחזרו בסוף המשחק, אז הן פחות חשובות לעלייתו של ד״ר דום. לחצו על שלב כדי לפתוח את הכותר.",
    "Endgame:": "סוף המשחק:", "Doomsday": "עלייתו של ד״ר דום",
    // Connections
    "Connections": "קשרים", "Connected movies & shows": "סרטים וסדרות מחוברים", "shared": "משותפים", "Together in:": "יחד ב:", "Shared characters:": "דמויות משותפות:",
    "Show {n} more": "הצגת עוד {n}",
    "Who {name} shares the most screen time with. Number = titles together. Tap anyone to jump to them.": "עם מי {name} חולק/ת הכי הרבה זמן מסך. המספר = כותרים משותפים. לחצו על מישהו כדי לעבור אליו.",
    "Titles that share the most characters with this one. Number = characters in common.": "כותרים שחולקים הכי הרבה דמויות עם הכותר הזה. המספר = דמויות משותפות.",
    "Connections map": "מפת קשרים"
  };

  const t = s => (lang === "he" && HE[s] != null) ? HE[s] : s;
  const tf = (s, vars) => t(s).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const hm = m => { const h = Math.floor(m / 60), r = Math.round(m % 60);
    return lang === "he" ? (h ? `${h} ש׳${r ? " " + r + " ד׳" : ""}` : `${r} ד׳`) : (h ? `${h}h${r ? " " + r + "m" : ""}` : `${r}m`); };

  // Swap data text between English and Hebrew in place (English copies kept in obj._en)
  const FIELDS = { title: ["title", "tagline", "plot", "post", "setIn", "releaseLabel"], char: ["name", "alias", "actor", "status", "bio"], event: ["name", "when", "summary", "impact"] };
  function swap(obj, kind, he) {
    if (!obj) return;
    if (!obj._en) { obj._en = {}; FIELDS[kind].forEach(f => { obj._en[f] = obj[f]; }); }
    FIELDS[kind].forEach(f => { obj[f] = lang === "he" && he && he[f] != null ? he[f] : obj._en[f]; });
  }
  function localize(D, titles) {
    const H = window.MCU_HE || {};
    titles.forEach(x => swap(x, "title", (H.titles || {})[x.id]));
    D.characters.forEach(x => swap(x, "char", (H.chars || {})[x.id]));
    D.events.forEach(x => swap(x, "event", (H.events || {})[x.id]));
    (D.universes || []).forEach(u => { if (!u._en) u._en = { name: u.name, sub: u.sub };
      const h = (H.universes || {})[u.id]; u.name = lang === "he" && h ? h.name : u._en.name; u.sub = lang === "he" && h ? h.sub : u._en.sub; });
    // Static page text
    document.documentElement.lang = lang; document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { if (!el.dataset.en) el.dataset.en = el.textContent.trim(); el.textContent = lang === "he" && el.dataset.he ? el.dataset.he : t(el.dataset.en); });
    if (!document.documentElement.dataset.enTitle) document.documentElement.dataset.enTitle = document.title;
    document.title = lang === "he" ? "בדרך לד״ר דום · מדריך לכל סרטי מארוול" : document.documentElement.dataset.enTitle;
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { if (!el.dataset.enPh) el.dataset.enPh = el.placeholder; el.placeholder = t(el.dataset.enPh); });
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  }
  function setLang(l, after) { lang = l === "he" ? "he" : "en"; try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ } if (after) after(); }

  document.documentElement.lang = lang; document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  window.I18N = { get lang() { return lang; }, t, tf, hm, localize, setLang, he: () => window.MCU_HE || {} };
})();

(() => {
  "use strict";
  const D = window.MCU;
  const ENDGAME = "2019-04-26";
  const DOOMSDAY = "2026-12-18", DOOMSDAY_IL = "2026-12-17"; // Israeli release is a day earlier
  const STORE_KEY = "doomsday:v1";

  // ── Data prep ──────────────────────────────────────────────
  const titles = [
    ...D.titlesMcu.map(t => ({ ...t, universe: "mcu" })),
    ...(D.titlesMcuAnim || []).map(t => ({ ...t, universe: t.universe || "mcu" })),
    ...(D.titlesTv || []).map(t => ({ ...t, universe: "tv" })),
    ...D.titlesXmen.map(t => ({ ...t, universe: "xmen" })),
    ...(D.titlesXmenTv || []).map(t => ({ ...t, universe: "xmen" })),
    ...(D.titlesOther || []).map(t => ({ ...t, universe: "other" }))
  ];
  titles.forEach(t => {
    t.era = ["xmen", "tv", "other"].includes(t.universe) ? t.universe : t.upcoming ? "next" : t.release <= ENDGAME ? "before" : "after";
  });
  D.characters.push(...(D.charactersMore || []));
  D.characters.forEach(c => { if (D.bioUpdates && D.bioUpdates[c.id]) c.bio = D.bioUpdates[c.id]; });
  const T = Object.fromEntries(titles.map(t => [t.id, t]));
  const C = Object.fromEntries(D.characters.map(c => [c.id, c]));
  const E = Object.fromEntries(D.events.map(e => [e.id, e]));
  D.characters.forEach(c => { c.apps = titles.filter(t => t.chars.includes(c.id)).map(t => t.id); });
  D.events.forEach(e => { e.era = ["xmen", "tv", "other"].includes(e.universe) ? e.universe : e.upcoming ? "next" : (e.titles.map(id => T[id]).filter(Boolean).some(t => t.era === "before") && e.chrono <= 110) ? "before" : "after"; });

  D.universes = (window.MCU.universes || []);
  I18N.localize(D, titles);

  // Warn about broken references (helps when editing data)
  titles.forEach(t => t.chars.forEach(c => { if (!C[c]) console.warn("Unknown character", c, "in", t.id); }));
  D.events.forEach(e => { e.titles.forEach(id => { if (!T[id]) console.warn("Unknown title", id, "in event", e.id); });
    e.chars.forEach(c => { if (!C[c]) console.warn("Unknown character", c, "in event", e.id); }); });

  const ERA_LABEL = { before: "Before & including Endgame", after: "After Endgame", next: "Coming next", xmen: "X-Men (Fox films & shows)", tv: "Marvel TV: Netflix, ABC & more", other: "Other Marvel movies" };
  const ERA_SUB = { before: "The Infinity Saga · 2008–2019", after: "The Multiverse Saga · 2019–2026", next: "December 18, 2026", xmen: "20th Century Fox · 2000–2020, plus the X-Men '97 cartoon · its heroes return in Doomsday", tv: "2013–2020 · Daredevil, Jessica Jones, the Punisher and friends · now part of the MCU's story", other: "Sony & Fox · earlier Spider-Men, Venom, Blade, Elektra and more · some crossed into the MCU" };
  const TEAM_LABEL = { avengers: "Avengers", guardians: "Guardians", street: "Street level", cosmic: "Cosmic", mystic: "Mystic", multiverse: "Multiverse", xmen: "X-Men & Fox", villain: "Villains" };
  const TEAM_HUE = { avengers: 355, guardians: 280, street: 20, cosmic: 210, mystic: 160, multiverse: 45, xmen: 50, villain: 300 };
  const PHASE_HUE = { 1: 0, 2: 25, 3: 215, 4: 265, 5: 175, 6: 35 };

  // ── State (saved to localStorage) ──────────────────────────
  const defaults = { status: {}, era: "all", order: "release", team: "all", layout: "list", pri: "all", shieldUnseen: false, revealed: {}, trivia: {}, plan: { hours: 3, helpful: false } };
  let S = load();
  function load() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}"), revealed: {} }; }
    catch (e) { return { ...defaults }; }
  }
  function save() {
    try { const { revealed, ...rest } = S; localStorage.setItem(STORE_KEY, JSON.stringify(rest)); } catch (e) { /* storage unavailable */ }
  }
  const status = id => S.status[id] || "none";
  const isSeen = id => status(id) === "seen";
  function setStatus(id, st) {
    if (st === "none" || status(id) === st) delete S.status[id]; else S.status[id] = st;
    save(); render();
  }

  // ── Spoiler logic ──────────────────────────────────────────
  // A title's content is protected if:
  //  • you flagged it "No spoilers", or
  //  • it was released after a flagged title and shares characters with it (later stories spoil earlier ones), or
  //  • "Hide spoilers for everything I haven't seen" is on and you haven't seen it.
  function spoilerReason(id) {
    const t = T[id]; if (!t || t.upcoming) return null;
    if (status(id) === "nospoil") return t.title;
    if (isSeen(id)) return null;
    if (S.shieldUnseen) return t.title;
    return null;
  }
  function titleProtectedBy(id) {
    const own = spoilerReason(id); if (own) return own;
    const t = T[id]; if (!t) return null;
    for (const [pid, st] of Object.entries(S.status)) {
      if (st !== "nospoil" || pid === id) continue;
      const p = T[pid];
      if (p && p.release < t.release && p.chars.some(c => t.chars.includes(c))) return p.title;
    }
    return null;
  }
  function groupProtectedBy(titleIds) {
    for (const id of titleIds) { const r = titleProtectedBy(id); if (r) return r; }
    return null;
  }
  function spoilBlock(key, reason, html) {
    if (!reason || S.revealed[key]) return html;
    return `<div class="spoil" data-reveal="${key}"><div class="spoil-inner">${html}</div>
      <div class="spoil-cover"><span>🙈 ${I18N.t("Hidden: spoilers for")} <b>${esc(reason)}</b></span><small>${I18N.t("Tap to reveal")}</small></div></div>`;
  }

  // ── Helpers ────────────────────────────────────────────────
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])); }
  const initials = s => s.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(w => w && !/^(the|of|and|a|in|vol)$/i.test(w)).slice(0, 3).map(w => w[0]).join("").toUpperCase();
  const year = d => d.slice(0, 4);
  const fmtDate = t => t.releaseLabel || new Date(t.release + "T12:00:00").toLocaleDateString(I18N.lang === "he" ? "he-IL" : undefined, { year: "numeric", month: "short", day: "numeric" });
  const typeLabel = x => I18N.t({ movie: "Movie", series: "Series", special: "Special" }[x.type]);
  const hueOf = t => t.universe === "tv" ? 330 : t.universe === "other" ? 190 : t.universe === "xmen" ? 48 : t.upcoming ? 120 : PHASE_HUE[t.phase] ?? 0;
  const orderKey = t => S.order === "chrono" ? t.chrono : Date.parse(t.release) / 1e11;
  const sortTitles = list => [...list].sort((a, b) => orderKey(a) - orderKey(b));
  const eraMatch = era => S.era === "all" || era === S.era || (S.era === "after" && era === "next");
  const q = () => (document.getElementById("search").value || "").trim().toLowerCase();

  function poster(t, big) {
    const img = t.image ? `<img src="${esc(t.image)}" alt="" loading="lazy">` : Art.posterSvg(t, hueOf(t));
    return `<div class="poster ${big ? "big" : ""}" style="--h:${hueOf(t)}">${img}
      <span class="poster-tag">${I18N.t(t.universe === "tv" ? "TV" : t.universe === "other" ? "OTHER" : t.universe === "xmen" ? "X-MEN" : t.upcoming ? "SOON" : "PHASE")}${t.universe === "mcu" && !t.upcoming ? " " + t.phase : ""}</span>
      <span class="poster-type">${typeLabel(t)}</span></div>`;
  }
  function avatar(c, size = "") {
    const inner = c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : Art.icon(Art.charIcon(c.id));
    return `<span class="avatar ${size}" style="--h:${TEAM_HUE[c.team] ?? 0}">${inner}</span>`;
  }
  function statusButtons(id, compact) {
    if (T[id].upcoming) return "";
    const st = status(id);
    if (compact) return `<div class="mini-status">
      <button class="st-btn ${st === "seen" ? "on" : ""}" data-set="${id}" data-st="seen" title="${I18N.t("I've seen it")}" aria-label="${I18N.t("Mark seen")}">✓</button>
      <button class="st-btn ns ${st === "nospoil" ? "on" : ""}" data-set="${id}" data-st="nospoil" title="${I18N.t("Not seen: hide spoilers")}" aria-label="${I18N.t("Hide spoilers")}">🙈</button></div>`;
    return `<div class="status-seg">
      <button class="${st === "none" ? "on" : ""}" data-set="${id}" data-st="none">${I18N.t("Not seen")}</button>
      <button class="${st === "seen" ? "on seen" : ""}" data-set="${id}" data-st="seen">${I18N.t("✓ Seen")}</button>
      <button class="${st === "nospoil" ? "on ns" : ""}" data-set="${id}" data-st="nospoil">${I18N.t("🙈 No spoilers")}</button></div>`;
  }
  function titleCard(t) {
    const st = status(t.id);
    return `<a class="card tcard ${st}" href="#/title/${t.id}">
      ${poster(t)}
      ${st === "seen" ? `<span class="stamp">${I18N.t("WATCHED")}</span>` : ""}
      ${st === "nospoil" ? `<span class="ns-badge">${I18N.t("🙈 No spoilers")}</span>` : ""}
      <div class="tmeta"><h3>${esc(t.title)}</h3>
      <p>${t.upcoming ? fmtDate(t) : year(t.release)} · ${typeLabel(t)}${S.order === "chrono" ? ` · <span class="set">set ${esc(t.setIn)}</span>` : ""}</p></div>
      ${statusButtons(t.id, true)}</a>`;
  }
  // Google search links, phrased to find the screen version rather than the comics
  const FOX = new Set(["xmen"]);
  function searchLinks(q) {
    const e = encodeURIComponent(q);
    return `<div class="glinks"><a href="https://www.google.com/search?q=${e}" target="_blank" rel="noopener">${I18N.t("Search on Google ↗")}</a><a href="https://www.google.com/search?tbm=isch&q=${e}" target="_blank" rel="noopener">${I18N.t("Google Images ↗")}</a></div>`;
  }
  function titleQuery(t) { return `${(t._en && t._en.title) || t.title} ${year(t.release)} ${t.type === "movie" ? "movie" : t.type === "special" ? "Marvel special" : "TV series"}`; }
  // Simple searches: "MCU <name>" (or "X-Men movie <name>"); the actor is added only where several film versions share a name
  const NEEDS_ACTOR = new Set(["tobey", "andrew", "jean", "jeanfox", "peter"]);
  function charQuery(c) {
    const name = ((c._en && c._en.name) || c.name).replace(/\s*\(.*?\)/g, "").replace(/ & .*/, "");
    const actor = NEEDS_ACTOR.has(c.id) ? " " + ((c._en && c._en.actor) || c.actor).split(/[/(]/)[0].trim() : "";
    if (c.id === "venom") return "Venom Eddie Brock movie";
    if (["tobey", "andrew", "blade"].includes(c.id)) return `${name}${actor} movie`;
    if (c.team === "xmen" && c.id !== "jean") return `X-Men movie ${name}${actor}`;
    return `MCU ${name}${actor}`;
  }
  function priBadge(t) { const p = Features.PRI[t.id]; return p ? `<span class="pri ${p}">${I18N.t(p === "essential" ? "Essential" : "Helpful")}</span>` : ""; }
  function titleListRow(t) {
    const st = status(t.id), rt = Features.runtime[t.id];
    return `<div class="lrow ${st}"><a href="#/title/${t.id}">${poster(t)}<span class="lmain"><b>${esc(t.title)}</b>
      <small>${t.upcoming ? fmtDate(t) : year(t.release)} · ${typeLabel(t)}${rt ? " · " + Features.hm(rt) : ""}${S.order === "chrono" ? ` · <span class="set">set ${esc(t.setIn)}</span>` : ""}</small>
      <span class="ltag">${esc(t.tagline)}</span>${priBadge(t)}${st === "nospoil" ? `<span class="pri ns">${I18N.t("🙈 No spoilers")}</span>` : ""}</span></a>${statusButtons(t.id, true)}${Features.jumpsFor(DD, t.id).length ? `<div class="lrecap">${Features.jumpChips(DD, t.id)}</div>` : ""}</div>`;
  }
  function titleRow(t) {
    return `<div class="trow ${status(t.id)}"><a href="#/title/${t.id}">${poster(t)}<span><b>${esc(t.title)}</b><small>${year(t.release)} · ${typeLabel(t)}</small></span></a>${statusButtons(t.id, true)}</div>`;
  }
  function charChip(c) { return `<a class="chip ${charDone(c) ? "done" : ""}" href="#/character/${c.id}">${avatar(c, "xs")}<span>${esc(c.name)}</span></a>`; }
  const watchable = ids => ids.map(id => T[id]).filter(t => t && !t.upcoming);
  function charDone(c) { const w = watchable(c.apps); return w.length > 0 && w.every(t => isSeen(t.id)); }
  function eventDone(e) { const w = watchable(e.titles); return w.length > 0 && w.every(t => isSeen(t.id)); }
  const sectionHead = era => `<div class="section-head era-${era}"><h2>${I18N.t(ERA_LABEL[era])}</h2><p>${I18N.t(ERA_SUB[era])}</p></div>`;

  function progressHtml() {
    const pool = titles.filter(t => !t.upcoming && eraMatch(t.era) && (route().kind !== "titles" || S.pri === "all" || Features.PRI[t.id] === "essential" || (S.pri === "helpful" && Features.PRI[t.id] === "helpful")));
    const seen = pool.filter(t => isSeen(t.id)).length;
    const pct = pool.length ? Math.round(seen / pool.length * 100) : 0;
    return `<div class="bar"><i style="width:${pct}%"></i></div><span>${seen} / ${pool.length} ${I18N.t("watched")}${S.era !== "all" ? " " + I18N.t("in this section") : ""}</span>`;
  }

  // ── Views ──────────────────────────────────────────────────
  function viewTitles() {
    const query = q();
    const priOk = t => S.pri === "all" || Features.PRI[t.id] === "essential" || (S.pri === "helpful" && Features.PRI[t.id] === "helpful");
    const list = sortTitles(titles.filter(t => eraMatch(t.era) && priOk(t) && (!query || (t.title + " " + ((t._en && t._en.title) || "")).toLowerCase().includes(query))));
    const eras = ["before", "after", "next", "tv", "xmen", "other"].filter(e => list.some(t => t.era === e));
    let html = "";
    const dd = T["avengers-doomsday"];
    if (S.pri !== "all") html += `<p class="note">${I18N.t(S.pri === "essential" ? "Showing the 10 titles that matter most for Doomsday." : "Showing the essential titles plus helpful background.")} ${I18N.t("These picks are this guide's own judgment.")}</p>`;
    if (S.order === "chrono") html += `<p class="note">${I18N.t("Timeline order is in-universe and approximate. Each section still keeps its own titles.")}</p>`;
    for (const era of eras) {
      const items = list.filter(t => t.era === era);
      html += sectionHead(era) + (S.layout === "grid" ? `<div class="grid">${items.map(titleCard).join("")}</div>` : `<div class="lrows">${items.map(titleListRow).join("")}</div>`);
    }
    return html || empty();
  }
  function doomHero(t) {
    return `<a class="doom-hero" href="#/title/${t.id}">
      <div><small>NEXT ON THE TIMELINE</small><h2>Avengers: Doomsday</h2><p>${daysLeftText()}. Heroes from several universes against Doctor Doom.</p></div>
      <span class="doom-mask">DOOM</span></a>`;
  }
  function viewTitle(id) {
    const t = T[id]; if (!t) return notFound();
    const ordered = sortTitles(titles.filter(x => x.era === t.era || (t.era === "after" && x.era === "next") || (t.era === "next" && x.era === "after")));
    const i = ordered.findIndex(x => x.id === id);
    const prev = ordered[i - 1], next = ordered[i + 1];
    const reason = titleProtectedBy(id);
    const evs = D.events.filter(e => e.titles.includes(id));
    const chars = t.chars.map(c => C[c]).filter(Boolean);
    return `<article class="detail">
      <a class="back" href="#/titles">${I18N.t("← All titles")}</a>
      <div class="detail-hero">${poster(t, true)}
        <div class="detail-head">
          <span class="kicker">${I18N.t(ERA_LABEL[t.era])}${t.universe === "mcu" && t.phase && !t.upcoming ? ` · ${I18N.t("Phase")} ${t.phase}` : ""}</span>
          <h1>${esc(t.title)}</h1>
          <p class="facts">${typeLabel(t)} · ${I18N.t("Released")} ${fmtDate(t)} · ${I18N.t("Set")} ${esc(t.setIn)}${Features.runtime[id] ? " · " + I18N.hm(Features.runtime[id]) : ""} ${priBadge(t)}</p>
          <p class="tagline">${esc(t.tagline)}</p>
          ${searchLinks(titleQuery(t))}
          ${statusButtons(id)}
          ${Features.jumpsFor(DD, id).length ? `<div class="drecap">${Features.jumpChips(DD, id, "big")}</div>` : ""}
          ${!t.upcoming && i > 0 ? `<button class="link-btn" data-markbefore="${id}">${I18N.t("✓ Mark everything before this as seen")} (${I18N.t(S.order === "chrono" ? "timeline order" : "release order")})</button>` : ""}
        </div></div>
      <section><h2>${I18N.t(t.upcoming ? "What we know" : "Key plot points")}</h2>
        ${spoilBlock("plot-" + id, reason, `<ol class="plot">${t.plot.map(p => `<li>${esc(p)}</li>`).join("")}</ol>`)}</section>
      <section><h2>${I18N.t(t.upcoming ? "What's next" : "Credits scenes")}</h2>
        ${spoilBlock("post-" + id, reason, `<p class="post">${esc(t.post)}</p>`)}</section>
      ${Features.trivia(DD, id)}
      ${Features.videos(DD, id) ? `<section><h2>${I18N.t("Recap videos")}</h2>${Features.videos(DD, id)}</section>` : ""}
      ${chars.length ? `<section><h2>${I18N.t("Characters")}</h2><div class="chips">${chars.map(charChip).join("")}</div></section>` : ""}
      ${evs.length ? `<section><h2>${I18N.t("Events")}</h2><div class="ev-list">${evs.map(eventMini).join("")}</div></section>` : ""}
      ${Conn.forTitle(DD, id)}
      <nav class="pager">${prev ? `<a href="#/title/${prev.id}">${I18N.lang === "he" ? "→" : "←"} ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="#/title/${next.id}">${esc(next.title)} ${I18N.lang === "he" ? "←" : "→"}</a>` : "<span></span>"}</nav>
    </article>`;
  }
  function viewCharacters() {
    const query = q();
    const ERA_RANK = { before: 0, after: 1, next: 2, tv: 3, xmen: 4, other: 5 };
    const pos = Object.fromEntries(sortTitles(titles).sort((a, b) => ERA_RANK[a.era] - ERA_RANK[b.era]).map((t, i) => [t.id, i]));
    let list = D.characters.filter(c => c.apps.some(id => eraMatch(T[id].era)) || (S.era === "all" && !c.apps.length));
    if (S.team !== "all") list = list.filter(c => c.team === S.team);
    if (query) list = list.filter(c => (c.name + " " + c.alias + " " + c.actor + " " + ((c._en && c._en.name) || "")).toLowerCase().includes(query));
    const first = c => Math.min(...c.apps.filter(id => eraMatch(T[id].era)).map(id => pos[id]), 9999);
    list.sort((a, b) => first(a) - first(b));
    const chips = ["all", ...Object.keys(TEAM_LABEL)].map(k => `<button class="${S.team === k ? "on" : ""}" data-team="${k}">${I18N.t(k === "all" ? "All" : TEAM_LABEL[k])}</button>`).join("");
    return `<div class="filter-chips">${chips}</div><p class="note">${I18N.t("Ordered by first appearance")} (${I18N.t(S.order === "chrono" ? "timeline order" : "release order")}).</p>
      <div class="${S.layout === "grid" ? "grid cgrid" : "clist"}">${list.map(charCard).join("") || empty()}</div>`;
  }
  function charCard(c) {
    const w = watchable(c.apps).filter(t => eraMatch(t.era));
    const seen = w.filter(t => isSeen(t.id)).length;
    const done = w.length && seen === w.length;
    return `<a class="card ccard ${done ? "done" : ""}" href="#/character/${c.id}">
      ${avatar(c, "lg")}${done ? `<span class="stamp sm">${I18N.t("CAUGHT UP")}</span>` : ""}
      <div><h3>${esc(c.name)}</h3><p class="alias">${esc(c.alias)}</p><p class="actor">${esc(c.actor)}</p>
      <div class="mini-bar"><i style="width:${w.length ? seen / w.length * 100 : 0}%"></i></div><small>${seen}/${w.length} ${I18N.t("seen")}</small></div></a>`;
  }
  function viewCharacter(id) {
    const c = C[id]; if (!c) return notFound();
    const apps = sortTitles(c.apps.map(a => T[a]));
    const evs = D.events.filter(e => e.chars.includes(id)).sort((a, b) => a.chrono - b.chrono);
    const reason = groupProtectedBy(c.apps);
    return `<article class="detail">
      <a class="back" href="#/characters">${I18N.t("← All characters")}</a>
      <div class="char-hero">${avatar(c, "xl")}<div>
        <span class="kicker">${I18N.t(TEAM_LABEL[c.team])}</span><h1>${esc(c.name)}</h1>
        ${c.alias ? `<p class="alias big">${esc(c.alias)}</p>` : ""}<p class="facts">${I18N.t("Played by")} ${esc(c.actor)}</p>${searchLinks(charQuery(c))}</div></div>
      <section><h2>${I18N.t("Story so far")}</h2>${spoilBlock("cbio-" + id, reason, `<p class="status-line"><b>${I18N.t("Status:")}</b> ${esc(c.status)}</p><p>${esc(c.bio)}</p>`)}</section>
      <section><h2>${I18N.t("Appearances")} <small>${apps.filter(x => isSeen(x.id)).length}/${watchable(c.apps).length} ${I18N.t("seen")}</small></h2>
        <div class="trows">${apps.map(titleRow).join("") || `<p class='note'>${I18N.t("None listed.")}</p>`}</div></section>
      ${Conn.forCharacter(DD, id)}
      ${evs.length ? `<section><h2>${I18N.t("Key events")}</h2><div class="ev-list">${evs.map(eventMini).join("")}</div></section>` : ""}
    </article>`;
  }
  function eventMini(e) {
    return `<a class="ev-mini ${eventDone(e) ? "done" : ""}" href="#/event/${e.id}"><span class="when">${esc(e.when)}</span><b>${esc(e.name)}</b></a>`;
  }
  function viewEvents() {
    const query = q();
    const releaseOf = e => Math.min(...e.titles.map(id => T[id] ? Date.parse(T[id].release) : Infinity));
    let list = D.events.filter(e => eraMatch(e.era) && (!query || e.name.toLowerCase().includes(query)));
    list.sort((a, b) => S.order === "chrono" ? a.chrono - b.chrono : releaseOf(a) - releaseOf(b));
    const eras = ["before", "after", "next", "tv", "xmen", "other"].filter(er => list.some(e => e.era === er));
    return eras.map(er => sectionHead(er) + `<ol class="timeline">${list.filter(e => e.era === er).map(eventItem).join("")}</ol>`).join("") || empty();
  }
  function eventItem(e) {
    const reason = groupProtectedBy(e.titles);
    return `<li class="tl-item ${eventDone(e) ? "done" : ""}"><span class="dot"></span>
      <a href="#/event/${e.id}" class="tl-card"><span class="when">${esc(e.when)}</span><h3>${esc(e.name)}${eventDone(e) ? " <i class='tick'>✓</i>" : ""}</h3>
      ${reason && !S.revealed["ev-" + e.id] ? `<p class="muted">🙈 ${I18N.t("Hidden: spoilers for")} ${esc(reason)}</p>` : `<p>${esc(e.summary)}</p>`}
      <small>${e.titles.filter(id => T[id]).map(id => esc(T[id].title)).join(" · ")}</small></a></li>`;
  }
  function viewEvent(id) {
    const e = E[id]; if (!e) return notFound();
    const reason = groupProtectedBy(e.titles);
    const ts = sortTitles(e.titles.map(x => T[x]).filter(Boolean));
    return `<article class="detail">
      <a class="back" href="#/events">${I18N.t("← All events")}</a>
      <span class="kicker">${I18N.t(ERA_LABEL[e.era])} · ${esc(e.when)}</span><h1>${esc(e.name)}</h1>
      <section><h2>${I18N.t("What happened")}</h2>${spoilBlock("ev-" + id, reason, `<p>${esc(e.summary)}</p><h3>${I18N.t("Why it matters")}</h3><p>${esc(e.impact)}</p>`)}</section>
      <section><h2>${I18N.t("Where it happens")}</h2><div class="trows">${ts.map(titleRow).join("")}</div></section>
      <section><h2>${I18N.t("Who's involved")}</h2><div class="chips">${e.chars.map(c => C[c]).filter(Boolean).map(charChip).join("")}</div></section>
    </article>`;
  }
  const empty = () => `<p class="empty">${I18N.t("Nothing matches.")}</p>`;
  const notFound = () => `<p class="empty">${I18N.t("Not found.")} <a href="#/titles">${I18N.t("Back to the list")}</a></p>`;

  // ── Router & render ────────────────────────────────────────
  const scrollMemo = {};
  let lastRoute = "";
  // Quick reminder (#/start) is the landing page; old #/home links go there too
  function route() { let [, kind = "start", id] = (location.hash || "#/start").split("/"); if (!kind || kind === "home") kind = "start";
    if (kind === "prep") { S.pri = "essential"; save(); history.replaceState(null, "", "#/titles"); kind = "titles"; }
    return { kind, id }; }
  function render() {
    const { kind, id } = route();
    const key = kind + "/" + (id || "");
    const isList = !id;
    document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", kind === a.dataset.tab || kind + "s" === a.dataset.tab));
    document.getElementById("toolbar").classList.toggle("detail-mode", !isList || kind === "prep" || kind === "start" || kind === "more");
    document.getElementById("toolbar").dataset.kind = kind;
    document.querySelectorAll("#priSeg button").forEach(b => b.classList.toggle("on", b.dataset.pri === S.pri));
    document.querySelectorAll("#layoutSeg button").forEach(b => b.classList.toggle("on", b.dataset.layout === S.layout));
    document.querySelectorAll("#eraSeg button").forEach(b => b.classList.toggle("on", b.dataset.era === S.era));
    document.querySelectorAll("#orderSeg button").forEach(b => b.classList.toggle("on", b.dataset.order === S.order));
    document.getElementById("progress").innerHTML = progressHtml();
    document.getElementById("shieldUnseen").checked = S.shieldUnseen;
    const v = document.getElementById("view");
    if (kind === "more") v.innerHTML = Features.more(DD);
    else if (kind === "start") v.innerHTML = Newcomers.view(DD);
    else v.innerHTML = kind === "title" ? viewTitle(id) : kind === "character" ? viewCharacter(id) : kind === "event" ? viewEvent(id)
      : kind === "characters" ? viewCharacters() : kind === "events" ? viewEvents() : viewTitles();
    if (key !== lastRoute) { window.scrollTo(0, isList ? (scrollMemo[key] || 0) : 0); lastRoute = key; }
  }
  // Visitor stats: count each in-site page (hash route) as its own path in GoatCounter
  let lastTracked = "";
  function track() {
    const gc = window.goatcounter; if (!gc || typeof gc.count !== "function") return;
    const route = ((location.hash || "#/start").replace(/^#\/?/, "") || "start").replace(/^home$/, "start");
    if (route === lastTracked) return; lastTracked = route;
    try { gc.count({ path: location.pathname.replace(/\/$/, "") + "/" + route, title: document.title }); } catch (e) { /* stats unavailable */ }
  }
  document.getElementById("gc-script")?.addEventListener("load", track);
  window.addEventListener("hashchange", () => { render(); track(); });
  window.addEventListener("scroll", () => { const { kind, id } = route(); if (!id) scrollMemo[kind + "/"] = window.scrollY; }, { passive: true });

  // ── Events ─────────────────────────────────────────────────
  document.addEventListener("click", ev => {
    const set = ev.target.closest("[data-set]");
    if (set) { ev.preventDefault(); ev.stopPropagation(); setStatus(set.dataset.set, set.dataset.st); return; }
    const rev = ev.target.closest("[data-reveal]");
    if (rev && !S.revealed[rev.dataset.reveal]) { ev.preventDefault(); S.revealed[rev.dataset.reveal] = true; render(); return; }
    const mb = ev.target.closest("[data-markbefore]");
    if (mb) {
      const t = T[mb.dataset.markbefore];
      const list = sortTitles(titles.filter(x => x.era === t.era && !x.upcoming));
      for (const x of list) { if (x.id === t.id) break; if (status(x.id) !== "nospoil") S.status[x.id] = "seen"; }
      save(); render(); return;
    }
    const lg = ev.target.closest("[data-lang]");
    if (lg) { I18N.setLang(lg.dataset.lang, () => { I18N.localize(D, titles); countdown(); render(); }); return; }
    const era = ev.target.closest("[data-era]"); if (era) { S.era = era.dataset.era; save(); render(); return; }
    const pr = ev.target.closest("[data-pri]"); if (pr) { S.pri = pr.dataset.pri; save(); if (route().kind !== "titles") location.hash = "#/titles"; else render(); return; }
    const lay = ev.target.closest("[data-layout]"); if (lay) { S.layout = lay.dataset.layout; save(); render(); return; }
    const ord = ev.target.closest("[data-order]"); if (ord) { S.order = ord.dataset.order; save(); render(); return; }
    const team = ev.target.closest("[data-team]"); if (team) { S.team = team.dataset.team; save(); render(); return; }
  });
  document.getElementById("search").addEventListener("input", () => { if (route().id) location.hash = "#/" + route().kind.replace(/^(title|character|event)$/, "$1s"); else render(); });

  const sheet = document.getElementById("sheet"), backdrop = document.getElementById("sheetBackdrop");
  const openSheet = o => { sheet.hidden = !o; backdrop.hidden = !o; };
  document.getElementById("menuBtn").onclick = () => openSheet(true);
  document.getElementById("closeSheet").onclick = backdrop.onclick = () => openSheet(false);
  document.getElementById("shieldUnseen").onchange = e => { S.shieldUnseen = e.target.checked; S.revealed = {}; save(); render(); };
  const msg = t => { document.getElementById("sheetMsg").textContent = t; };
  document.getElementById("exportBtn").onclick = async () => {
    const { revealed, ...rest } = S;
    const json = JSON.stringify(rest);
    let copied = false;
    try { await navigator.clipboard.writeText(json); copied = true; } catch (e) { /* clipboard blocked */ }
    try {
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
      a.download = "doomsday-progress.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (e) { /* downloads blocked */ }
    msg(I18N.t(copied ? "Backup copied to clipboard (and downloaded if your browser allows)." : "Backup downloaded."));
  };
  async function importText(text) {
    try { const data = JSON.parse(text); if (!data || typeof data.status !== "object") throw 0;
      S = { ...defaults, ...data, revealed: {} }; save(); render(); msg(I18N.t("Backup restored ✓")); }
    catch (err) { msg(I18N.t("That isn't a valid backup.")); }
  }
  document.getElementById("importInput").onchange = async e => { const f = e.target.files[0]; if (f) importText(await f.text()); e.target.value = ""; };
  document.getElementById("pasteBtn").onclick = () => {
    const box = document.getElementById("pasteBox"); box.hidden = !box.hidden; if (!box.hidden) box.focus();
  };
  document.getElementById("pasteBox").addEventListener("input", e => { if (e.target.value.trim().endsWith("}")) importText(e.target.value.trim()); });
  let resetArmed = false;
  document.getElementById("resetBtn").onclick = e => {
    if (!resetArmed) { resetArmed = true; e.target.textContent = I18N.t("Tap again to clear everything"); setTimeout(() => { resetArmed = false; e.target.textContent = I18N.t("Reset all"); }, 4000); return; }
    resetArmed = false; e.target.textContent = I18N.t("Reset all"); S = { ...defaults, revealed: {} }; save(); render(); msg(I18N.t("All marks cleared."));
  };

  // ── Countdown ──────────────────────────────────────────────
  function daysLeft() { return Math.ceil((Date.parse((I18N.lang === "he" ? DOOMSDAY_IL : DOOMSDAY) + "T00:00:00") - Date.now()) / 864e5); }
  function daysLeftText() { const d = daysLeft(); return d > 1 ? `${d} days to go` : d === 1 ? "Tomorrow" : d === 0 ? "Out today" : "Now in theaters"; }
  const countdown = () => { document.getElementById("countdown").innerHTML = `<span>${I18N.t("DOOMSDAY")}</span><b>${daysLeft() > 0 ? (I18N.lang === "he" ? daysLeft() + " ימים" : daysLeft() + "d") : I18N.t("NOW")}</b>`; };
  countdown();

  const DD = { titles, T, C, E, D, sortTitles, state: () => S, save, render, isSeen, status, eraMatch, titleProtectedBy, groupProtectedBy, spoilBlock, avatar, poster };
  window.DD = DD;
  Features.bind(DD);
  render();
})();

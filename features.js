// Doomsday Prep features: readiness, watch plan, recap cards, universe map, stones trail,
// badges, trivia and recap videos. Uses the helpers app.js exposes as window.DD.
(() => {
  "use strict";
  const X = window.MCU;
  const DOOMSDAY = "2026-12-18";
  const PRI = {}; X.priority.essential.forEach(id => PRI[id] = "essential"); X.priority.helpful.forEach(id => PRI[id] = "helpful");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const hm = m => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h}h${r ? " " + r + "m" : ""}` : `${r}m`; };
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : null;

  function localToday() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function daysUntilDoomsday() { const [y, m, d] = DOOMSDAY.split("-").map(Number); return Math.round((new Date(y, m - 1, d) - localToday()) / 864e5); }

  // ── Readiness ──
  function readiness(DD) {
    let got = 0, total = 0;
    for (const [id, p] of Object.entries(PRI)) { const w = p === "essential" ? 3 : 1; total += w; if (DD.isSeen(id)) got += w; }
    return Math.round(got / total * 100);
  }
  const readyLabel = p => p >= 100 ? "Fully ready. Doom doesn't stand a chance." : p >= 75 ? "Nearly there. Catch the last essentials." : p >= 40 ? "Good start. Focus on the essentials." : "Plenty to watch. The plan below can help.";

  // ── Watch plan ──
  function plan(DD) {
    const S = DD.state(); const P = S.plan || { hours: 3, helpful: false };
    const ids = Object.keys(PRI).filter(id => (PRI[id] === "essential" || P.helpful) && !DD.isSeen(id))
      .map(id => DD.T[id]).sort((a, b) => a.release.localeCompare(b.release));
    const cap = Math.max(30, P.hours * 60), days = Math.max(0, daysUntilDoomsday());
    const out = []; let day = { items: [], used: 0 }; const left = [];
    const queue = ids.map(t => ({ t, mins: X.runtime[t.id] || 120, part: 0, parts: 1 }));
    queue.forEach(q => { if (q.mins > cap * 1.15) { q.parts = Math.ceil(q.mins / cap); } });
    const chunks = []; queue.forEach(q => { for (let i = 0; i < q.parts; i++) chunks.push({ t: q.t, mins: q.mins / q.parts, part: q.parts > 1 ? `part ${i + 1}/${q.parts}` : "" }); });
    for (const c of chunks) {
      if (day.used && day.used + c.mins > cap * 1.15) { out.push(day); day = { items: [], used: 0 }; }
      if (out.length >= days) { left.push(c); continue; }
      day.items.push(c); day.used += c.mins;
    }
    if (day.items.length && out.length < days) out.push(day);
    const start = localToday();
    const dayHtml = out.map((d, i) => { const dt = new Date(start); dt.setDate(dt.getDate() + i);
      return `<li><div class="pday"><b>${dt.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</b><span>${hm(d.used)}</span></div>
        <div>${d.items.map(c => `<a href="#/title/${c.t.id}" class="pitem ${PRI[c.t.id]}">${esc(c.t.title)}${c.part ? ` <small>(${c.part})</small>` : ""}</a>`).join("")}</div></li>`; }).join("");
    const leftMins = left.reduce((s, c) => s + c.mins, 0);
    const totalMins = chunks.reduce((s, c) => s + c.mins, 0);
    return `<div class="plan-controls">
        <label>Hours per day <input type="number" id="planHours" min="0.5" max="16" step="0.5" value="${P.hours}"></label>
        <label class="chk"><input type="checkbox" id="planHelpful" ${P.helpful ? "checked" : ""}> Include “helpful” titles</label></div>
      <p class="note">${chunks.length ? `${hm(totalMins)} to watch across ${days} day${days === 1 ? "" : "s"} before December 18. Series are split into parts; runtimes for series are approximate.` : "Nothing left on this list. You're ready!"}</p>
      ${dayHtml ? `<ol class="plan">${dayHtml}</ol>` : ""}
      ${left.length ? `<div class="warnbox">Doesn't fit: ${hm(leftMins)} left over (${[...new Set(left.map(c => esc(c.t.title)))].join(", ")}). Add more hours a day, or watch a recap video for those.</div>` : ""}`;
  }

  // ── Recap cards ──
  function recap(DD) {
    return `<div class="recap-wrap"><div class="recap" id="recap">${X.recap.map((c, i) => {
      const reason = DD.groupProtectedBy(c.refs);
      return `<article class="rcard"><span class="rnum">${i + 1} / ${X.recap.length}</span><h3>${esc(c.h)}</h3>${DD.spoilBlock("recap-" + i, reason, `<p>${esc(c.p)}</p>`)}</article>`; }).join("")}</div>
      <div class="recap-nav"><button data-recap="-1" aria-label="Previous card">←</button><button data-recap="1" aria-label="Next card">→</button></div></div>`;
  }

  // ── Universe map ──
  function universes(DD) {
    const placed = new Set(X.universes.flatMap(u => u.chars || []));
    const cast = new Set(DD.T["avengers-doomsday"].chars);
    return `<div class="umap">${X.universes.map(u => {
      let list = u.chars ? u.chars.map(id => DD.C[id]) : DD.D.characters.filter(c => !placed.has(c.id) && cast.has(c.id));
      list = list.filter(Boolean);
      return `<div class="ucard" style="--h:${u.hue}"><h3>${esc(u.name)}</h3><p>${esc(u.sub)}${u.id === "616" ? ". Showing only those announced for Doomsday." : ""}</p>
        <div class="chips">${list.map(c => `<a class="chip ${cast.has(c.id) ? "cast" : ""}" href="#/character/${c.id}" title="${esc(X.universeNotes[c.id] || "")}">${DD.avatar(c, "xs")}<span>${esc(c.name)}</span>${cast.has(c.id) ? "<i>Doomsday</i>" : ""}</a>`).join("")}</div></div>`; }).join("")}</div>`;
  }

  // ── Infinity Stones ──
  function stones(DD) {
    const rows = X.stones.map(s => {
      const reason = DD.groupProtectedBy(s.steps.map(x => x.t));
      const steps = s.steps.map(x => `<a class="sstep" href="#/title/${x.t}"><small>${esc(DD.T[x.t].title)}</small>${esc(x.text)}</a>`).join(`<span class="sarrow">→</span>`);
      return `<div class="srow" style="--c:${s.color}"><div class="sgem"><span></span><b>${s.name}</b></div>${DD.spoilBlock("stone-" + s.name, reason, `<div class="ssteps">${steps}</div>`)}</div>`;
    }).join("");
    const end = X.stonesEnd;
    return rows + DD.spoilBlock("stone-end", DD.groupProtectedBy([end.t]), `<p class="send"><b>Endgame:</b> ${esc(end.text)}</p>`);
  }

  // ── Badges ──
  const allOf = (DD, pred) => { const l = DD.titles.filter(t => !t.upcoming && pred(t)); return l.length && l.every(t => DD.isSeen(t.id)); };
  const BADGES = [
    { id: "first", name: "First step", desc: "Mark your first title as seen", test: DD => DD.titles.some(t => DD.isSeen(t.id)) },
    { id: "ten", name: "Binge mode", desc: "See 10 titles", test: DD => DD.titles.filter(t => DD.isSeen(t.id)).length >= 10 },
    ...[1, 2, 3, 4, 5, 6].map(p => ({ id: "phase" + p, name: `Phase ${p} complete`, desc: `Every Phase ${p} title`, test: DD => allOf(DD, t => t.universe === "mcu" && t.phase === p) })),
    { id: "assembled", name: "Assembled", desc: "All four original Avengers films", test: DD => ["avengers", "avengers-age-of-ultron", "avengers-infinity-war", "avengers-endgame"].every(DD.isSeen) },
    { id: "infinity", name: "Infinity Saga", desc: "Everything up to Endgame", test: DD => allOf(DD, t => t.era === "before") },
    { id: "multiverse", name: "Multiverse Saga", desc: "Everything after Endgame", test: DD => allOf(DD, t => t.era === "after") },
    { id: "mutant", name: "Mutant & proud", desc: "Every Fox X-Men film", test: DD => allOf(DD, t => t.universe === "xmen") },
    { id: "ready", name: "Doomsday ready", desc: "Every essential title", test: DD => X.priority.essential.every(DD.isSeen) },
    { id: "trivia10", name: "Know-it-all", desc: "10 trivia answers right", test: DD => triviaScore(DD).right >= 10 },
    { id: "triviaAll", name: "Watcher", desc: "Every trivia question right", test: DD => { const s = triviaScore(DD); return s.right === s.total; } },
    { id: "all", name: "Completionist", desc: "Every title in the guide", test: DD => allOf(DD, () => true) }
  ];
  const BADGE_ICON = { first: "sparkle", ten: "film", assembled: "chevrons", infinity: "infinity", multiverse: "spiral", mutant: "atom", ready: "target", trivia10: "eye", triviaAll: "crown", all: "crown" };
  function badges(DD) {
    return `<div class="badges">${BADGES.map(b => { const on = b.test(DD);
      return `<div class="badge ${on ? "on" : ""}">${Art.icon(BADGE_ICON[b.id] || "bolt")}<b>${b.name}</b><small>${b.desc}</small></div>`; }).join("")}</div>`;
  }
  function checkBadges(DD) {
    const S = DD.state(); const had = new Set(S.badges || []);
    const now = BADGES.filter(b => b.test(DD)).map(b => b.id);
    const fresh = now.filter(id => !had.has(id));
    S.badges = now; DD.save();
    if (fresh.length && S.badgesInit) toast(`Badge unlocked: ${BADGES.find(b => b.id === fresh[0]).name}`);
    S.badgesInit = true;
  }
  function toast(text) {
    let t = document.getElementById("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = text; t.className = "show"; clearTimeout(t._h); t._h = setTimeout(() => t.className = "", 2800);
  }

  // ── Trivia ──
  function shuffled(arr, seed) { const a = [...arr]; let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
    for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) | 0; const j = Math.abs(h) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function triviaScore(DD) { const S = DD.state(); let right = 0, total = 0, answered = 0;
    for (const [id, qs] of Object.entries(X.trivia)) qs.forEach((q, i) => { total++; const ans = (S.trivia || {})[id + ":" + i]; if (ans) { answered++; if (ans === q.a) right++; } });
    return { right, total, answered }; }
  function trivia(DD, id) {
    const qs = X.trivia[id]; if (!qs) return "";
    if (!DD.isSeen(id)) return `<section><h2>Trivia</h2><p class="locked">${Art.icon("lens")} Mark this as seen to unlock ${qs.length} question${qs.length > 1 ? "s" : ""}.</p></section>`;
    const S = DD.state();
    return `<section><h2>Trivia</h2>${qs.map((q, i) => { const key = id + ":" + i, ans = (S.trivia || {})[key];
      const opts = shuffled([q.a, ...q.o], key);
      return `<div class="quiz"><p>${esc(q.q)}</p><div class="qopts">${opts.map(o => {
        const cls = ans ? (o === q.a ? "right" : o === ans ? "wrong" : "dim") : "";
        return `<button class="${cls}" data-quiz="${key}" data-ans="${esc(o)}" ${ans ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>
        ${ans ? `<p class="qres ${ans === q.a ? "ok" : ""}">${ans === q.a ? "Correct!" : "Not quite. It's " + esc(q.a) + "."} <button class="link-btn inline" data-quizreset="${key}">Try again</button></p>` : ""}</div>`; }).join("")}</section>`;
  }

  // ── Recap videos ──
  function videos(DD, key) {
    const S = DD.state();
    const shared = key === "general" ? X.videos.general : (X.videos.byTitle[key] || []);
    const mine = (S.videos || {})[key] || [];
    const row = (v, i, own) => { const u = safeUrl(v.url); if (!u) return "";
      return `<li><a href="${esc(u)}" target="_blank" rel="noopener">${Art.icon("film")}<span><b>${esc(v.title || "Recap video")}</b><small>${esc(v.channel || new URL(u).hostname.replace(/^www\./, ""))}</small></span></a>${own ? `<button class="vdel" data-vdel="${esc(key)}" data-vi="${i}" aria-label="Remove">✕</button>` : ""}</li>`; };
    return `<ul class="vlist">${shared.map((v, i) => row(v, i, false)).join("")}${mine.map((v, i) => row(v, i, true)).join("")}</ul>
      ${!shared.length && !mine.length ? `<p class="note">No videos yet. Paste a YouTube link to a recap you liked.</p>` : ""}
      <form class="vform" data-vform="${esc(key)}"><input name="url" type="url" placeholder="YouTube link" required><input name="title" placeholder="Name (optional)"><button>Add</button></form>
      <p class="hint">Links you add are saved on this device. To show one to everyone, add it to <code>data/videos.js</code>.</p>`;
  }

  // ── Prep page ──
  function prep(DD) {
    const p = readiness(DD), ts = triviaScore(DD), days = daysUntilDoomsday();
    const ess = X.priority.essential.map(id => DD.T[id]), help = X.priority.helpful.map(id => DD.T[id]);
    const pill = t => `<a class="pill ${DD.isSeen(t.id) ? "seen" : ""}" href="#/title/${t.id}">${DD.isSeen(t.id) ? "✓ " : ""}${esc(t.title)}</a>`;
    return `<div class="prep">
      <nav class="prep-nav"><a href="#ready">Readiness</a><a href="#plan">Watch plan</a><a href="#recap-sec">Recap</a><a href="#universes">Universes</a><a href="#stones">Stones</a><a href="#videos">Videos</a><a href="#badges">Badges</a></nav>
      <section id="ready" class="ready">
        <div class="meter" style="--p:${p}"><div><b>${p}%</b><small>ready</small></div></div>
        <div><h2>${days > 0 ? `${days} day${days > 1 ? "s" : ""} to Doomsday` : "Doomsday is here"}</h2><p>${readyLabel(p)}</p>
        <p class="small">Trivia: ${ts.right}/${ts.total} right · ${DD.titles.filter(t => DD.isSeen(t.id)).length} titles seen</p></div></section>
      <section><h2>Essential <small>(counts 3×)</small></h2><div class="pills">${ess.map(pill).join("")}</div>
        <h2 class="mt">Helpful <small>(counts 1×)</small></h2><div class="pills">${help.map(pill).join("")}</div>
        <p class="hint">Priority picks are this guide's own judgment of what sets up Doomsday.</p></section>
      <section id="plan"><h2>Watch plan</h2>${plan(DD)}</section>
      <section id="recap-sec"><h2>Previously on…</h2><p class="note">Swipe through the whole saga in about 5 minutes.</p>${recap(DD)}</section>
      <section id="universes"><h2>Universe map</h2><p class="note">Doomsday brings these worlds together. Highlighted characters are announced for the film.</p>${universes(DD)}</section>
      <section id="stones"><h2>Infinity Stones trail</h2>${stones(DD)}</section>
      <section id="videos"><h2>Recap videos</h2>${videos(DD, "general")}</section>
      <section id="badges"><h2>Badges</h2>${badges(DD)}</section></div>`;
  }

  // ── Events (delegated) ──
  function bind(DD) {
    document.addEventListener("click", ev => {
      const q = ev.target.closest("[data-quiz]");
      if (q) { const S = DD.state(); S.trivia = S.trivia || {}; S.trivia[q.dataset.quiz] = q.dataset.ans; DD.save(); DD.render(); return; }
      const qr = ev.target.closest("[data-quizreset]");
      if (qr) { const S = DD.state(); delete (S.trivia || {})[qr.dataset.quizreset]; DD.save(); DD.render(); return; }
      const vd = ev.target.closest("[data-vdel]");
      if (vd) { const S = DD.state(); S.videos[vd.dataset.vdel].splice(+vd.dataset.vi, 1); DD.save(); DD.render(); return; }
      const rn = ev.target.closest("[data-recap]");
      if (rn) { const r = document.getElementById("recap"); r.scrollBy({ left: r.clientWidth * +rn.dataset.recap * 0.9, behavior: "smooth" }); return; }
      const pn = ev.target.closest(".prep-nav a");
      if (pn) { ev.preventDefault(); document.getElementById(pn.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" }); }
    });
    document.addEventListener("submit", ev => {
      const f = ev.target.closest("[data-vform]"); if (!f) return; ev.preventDefault();
      const url = safeUrl(f.url.value.trim()); if (!url) return;
      const S = DD.state(); S.videos = S.videos || {}; (S.videos[f.dataset.vform] = S.videos[f.dataset.vform] || []).push({ url, title: f.title.value.trim() });
      DD.save(); DD.render();
    });
    document.addEventListener("change", ev => {
      if (ev.target.id === "planHours" || ev.target.id === "planHelpful") {
        const S = DD.state(); S.plan = { hours: Math.min(16, Math.max(0.5, +document.getElementById("planHours").value || 3)), helpful: document.getElementById("planHelpful").checked };
        DD.save(); DD.render();
      }
    });
    document.addEventListener("keydown", ev => {
      const r = document.getElementById("recap"); if (!r || !["ArrowLeft", "ArrowRight"].includes(ev.key) || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      r.scrollBy({ left: r.clientWidth * (ev.key === "ArrowRight" ? 0.9 : -0.9), behavior: "smooth" });
    });
  }

  window.Features = { prep, trivia, videos, checkBadges, bind, PRI, runtime: X.runtime, hm };
})();

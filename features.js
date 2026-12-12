// Doomsday Prep features: readiness, watch plan, recap cards, universe map, stones trail,
// trivia and recap videos. Uses the helpers app.js exposes as window.DD.
(() => {
  "use strict";
  const X = window.MCU;
  const DOOMSDAY = "2026-12-18";
  [X.titlesMcu, X.titlesMcuAnim, X.titlesTv, X.titlesXmen, X.titlesXmenTv, X.titlesOther].forEach(a => (a || []).forEach(t => { if (t.rt && !X.runtime[t.id]) X.runtime[t.id] = t.rt; }));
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

  // ── Recap videos (with start times and chapters) ──
  const toSec = v => { if (v == null || v === "") return null; if (/^\d+$/.test(String(v))) return +v;
    const p = String(v).trim().split(":").map(Number); if (p.some(isNaN)) return null; return p.reduce((s, n) => s * 60 + n, 0); };
  const fmtT = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
  function ytId(u) { try { const x = new URL(u); if (x.hostname.endsWith("youtu.be")) return x.pathname.slice(1);
    if (x.searchParams.get("v")) return x.searchParams.get("v"); const m = x.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/); return m ? m[2] : null; } catch (e) { return null; } }
  function atTime(u, sec) {
    if (sec == null) return u; const id = ytId(u);
    if (id) return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}&t=${sec}s`;
    try { const x = new URL(u); x.searchParams.set("t", sec + "s"); return x.toString(); } catch (e) { return u; }
  }
  function urlStart(u) { try { const t = new URL(u).searchParams.get("t"); return t ? toSec(t.replace(/s$/, "")) ?? (() => { const m = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/); return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : null; })() : null; } catch (e) { return null; } }
  const allVideos = DD => { const S = DD.state(); const out = [];
    X.videos.general.forEach((v, i) => out.push({ v, key: "general", i, own: false }));
    Object.entries(X.videos.byTitle).forEach(([k, l]) => l.forEach((v, i) => out.push({ v, key: k, i, own: false })));
    return out; };
  function videoRow(DD, v, key, i, own) {
    const u = safeUrl(v.url); if (!u) return "";
    const start = toSec(v.start) ?? urlStart(u);
    const chapters = (v.chapters || []).map(c => ({ ...c, sec: toSec(c.at) })).filter(c => c.sec != null).sort((a, b) => a.sec - b.sec);
    const host = (() => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } })();
    return `<li class="vitem"><div class="vhead"><a href="${esc(atTime(u, start))}" target="_blank" rel="noopener">${Art.icon("film")}<span><b>${esc(v.title || "Recap video")}</b>
        <small>${v.channelUrl ? "" : esc(v.channel || host)}${start ? (v.channelUrl ? "" : " · ") + "starts at " + fmtT(start) : ""}</small>${v.note ? `<small class="vnote">${esc(v.note)}</small>` : ""}</span></a></div>
      ${v.channelUrl && safeUrl(v.channelUrl) ? `<a class="vchan" href="${esc(v.channelUrl)}" target="_blank" rel="noopener">by ${esc(v.channel || "channel")} ↗</a>` : ""}
      ${chapters.length ? `<ol class="vchaps">${chapters.map(c => `<li class="vchap"><a class="vcj" href="${esc(atTime(u, c.sec))}" target="_blank" rel="noopener"><b>${fmtT(c.sec)}</b><span>${esc(c.label || "")}</span></a>${c.title && DD.T[c.title] ? `<a class="vct" href="#/title/${c.title}" aria-label="Open ${esc(DD.T[c.title].title)} page">page →</a>` : ""}</li>`).join("")}</ol>` : ""}</li>`;
  }
  // All "jump to" points (from any curated video) for one title, in order
  function jumpsFor(DD, id) {
    return allVideos(DD).flatMap(({ v }) => (v.chapters || []).filter(c => c.title === id && toSec(c.at) != null && safeUrl(v.url))
      .map(c => ({ sec: toSec(c.at), time: fmtT(toSec(c.at)), label: c.label, url: atTime(v.url, toSec(c.at)), video: v.title || "Recap video" })));
  }
  function jumpChips(DD, id, cls = "") {
    return jumpsFor(DD, id).map(j => `<a class="rchip ${cls}" href="${esc(j.url)}" target="_blank" rel="noopener" title="Open “${esc(j.video)}” at ${j.time}">${Art.icon("film")}<span>Recap at <b>${j.time}</b></span></a>`).join("");
  }
  function videos(DD, key) {
    const shared = key === "general" ? X.videos.general : (X.videos.byTitle[key] || []);
    const jumps = key === "general" ? [] : allVideos(DD).flatMap(({ v }) => (v.chapters || []).filter(c => c.title === key && toSec(c.at) != null && safeUrl(v.url))
      .map(c => `<li class="vjump"><a href="${esc(atTime(v.url, toSec(c.at)))}" target="_blank" rel="noopener">${Art.icon("film")}<span><b>Jump to ${fmtT(toSec(c.at))}${c.label ? ": " + esc(c.label) : ""}</b><small>in “${esc(v.title || "Recap video")}”</small></span></a></li>`));
    if (!shared.length && !jumps.length) return "";
    return `<ul class="vlist">${jumps.join("")}${shared.map((v, i) => videoRow(DD, v, key, i, false)).join("")}</ul>`;
  }

  // ── Prep page ──
  function prep(DD) {
    const p = readiness(DD), ts = triviaScore(DD), days = daysUntilDoomsday();
    const ess = X.priority.essential.map(id => DD.T[id]), help = X.priority.helpful.map(id => DD.T[id]);
    const pill = t => `<a class="pill ${DD.isSeen(t.id) ? "seen" : ""}" href="#/title/${t.id}">${DD.isSeen(t.id) ? "✓ " : ""}${esc(t.title)}</a>`;
    return `<div class="prep">
      <nav class="prep-nav"><a href="#ready">Readiness</a><a href="#must">What to watch</a><a href="#plan">Watch plan</a></nav>
      <section id="ready" class="ready">
        <div class="meter" style="--p:${p}"><div><b>${p}%</b><small>ready</small></div></div>
        <div><h2>${days > 0 ? `${days} day${days > 1 ? "s" : ""} to Doomsday` : "Doomsday is here"}</h2><p>${readyLabel(p)}</p>
        <p class="small">Trivia: ${ts.right}/${ts.total} right · ${DD.titles.filter(t => DD.isSeen(t.id)).length} titles seen</p></div></section>
      <section id="must"><h2>Essential <small>(counts 3×)</small></h2><div class="pills">${ess.map(pill).join("")}</div>
        <h2 class="mt">Helpful <small>(counts 1×)</small></h2><div class="pills">${help.map(pill).join("")}</div>
        <p class="hint">Priority picks are this guide's own judgment of what sets up Doomsday.</p></section>
      <section id="plan"><h2>Watch plan</h2>${plan(DD)}</section></div>`;
  }

  // ── Home page ──
  function home(DD) {
    const days = daysUntilDoomsday();
    const seen = DD.titles.filter(t => DD.isSeen(t.id)).length, total = DD.titles.filter(t => !t.upcoming).length;
    const tiles = [
      ["#/start", "Quick reminder", "The whole story in 5 minutes, in plain words.", "sparkle"],
      ["#/titles", "Movies & shows", `${total} titles. Mark what you've seen.`, "film"],
      ["#/characters", "Characters", `${DD.D.characters.length} heroes and villains, with who they're connected to.`, "mask"],
      ["#/events", "Events", "The big moments, from the Snap to the multiverse.", "hourglass"],
      ["#/prep", "Doomsday prep", "How ready you are, and a watch plan for the week.", "target"],
      ["#/more", "More", "Extras, like where every Infinity Stone was.", "sparkle"]
    ];
    return `<div class="home">
      <a class="doom-hero" href="#/title/avengers-doomsday"><div><small>NEXT ON THE TIMELINE</small><h2>Avengers: Doomsday</h2>
        <p>${days > 1 ? days + " days to go" : days === 1 ? "Tomorrow" : days === 0 ? "Out today" : "Now in theaters"}. Heroes from several universes against Doctor Doom.${seen ? ` You've seen ${seen} of ${total} titles.` : ""}</p></div><span class="doom-mask">DOOM</span></a>
      <nav class="hometiles">${tiles.map(([h, t, d, i]) => `<a href="${h}">${Art.icon(i)}<span><b>${t}</b><small>${d}</small></span></a>`).join("")}</nav>
      <section id="universes"><h2>Universe map</h2><p class="note">Doomsday brings these worlds together. Highlighted characters are announced for the film.</p>${universes(DD)}</section>
    </div>`;
  }

  // ── More page (extras) ──
  function more(DD) {
    return `<div class="home">
      <h1 class="more-h">More</h1><p class="note">Extras for fans who want to go deeper.</p>
      <section id="stones"><h2>Infinity Stones trail</h2><p class="note">Background from the first saga: where each Stone was, movie by movie. The Stones were destroyed or returned in Endgame, so they matter less for Doomsday. Tap a step to open that title.</p>${stones(DD)}</section>
    </div>`;
  }

  // ── Events (delegated) ──
  function bind(DD) {
    document.addEventListener("click", ev => {
      const q = ev.target.closest("[data-quiz]");
      if (q) { const S = DD.state(); S.trivia = S.trivia || {}; S.trivia[q.dataset.quiz] = q.dataset.ans; DD.save(); DD.render(); return; }
      const qr = ev.target.closest("[data-quizreset]");
      if (qr) { const S = DD.state(); delete (S.trivia || {})[qr.dataset.quizreset]; DD.save(); DD.render(); return; }
      const rn = ev.target.closest("[data-recap]");
      if (rn) { const r = document.getElementById("recap"); r.scrollBy({ left: r.clientWidth * +rn.dataset.recap * 0.9, behavior: "smooth" }); return; }
      const pn = ev.target.closest(".prep-nav a");
      if (pn) { ev.preventDefault(); document.getElementById(pn.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" }); }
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

  window.Features = { home, more, recap, prep, trivia, videos, jumpsFor, jumpChips, bind, PRI, runtime: X.runtime, hm };
})();

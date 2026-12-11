// Connections view: an interactive network of characters (linked by shared titles)
// or titles (linked by shared characters). Pan, pinch/scroll to zoom, drag nodes, tap to explore.
(() => {
  "use strict";
  const G = { mode: "chars", min: 2, sel: null, view: null, data: null, key: "" };
  const NS = "http://www.w3.org/2000/svg";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const TEAM_HUE = { avengers: 355, guardians: 280, street: 20, cosmic: 210, mystic: 160, multiverse: 45, xmen: 50, villain: 300 };
  const PHASE_HUE = { 1: 0, 2: 25, 3: 215, 4: 265, 5: 175, 6: 35 };

  // ── Build nodes & edges from the data ──
  function build(DD) {
    const vis = DD.titles.filter(t => DD.eraMatch(t.era));
    let nodes = [], edges = [];
    if (G.mode === "chars") {
      const apps = {};
      vis.forEach(t => t.chars.forEach(c => { if (DD.C[c]) (apps[c] = apps[c] || []).push(t.id); }));
      nodes = Object.keys(apps).map(id => ({ id, kind: "char", label: DD.C[id].name, sub: DD.C[id].alias, items: apps[id],
        hue: TEAM_HUE[DD.C[id].team] ?? 0, icon: Art.charIcon(id), done: apps[id].every(t => DD.T[t].upcoming || DD.isSeen(t)) }));
    } else {
      nodes = vis.map(t => ({ id: t.id, kind: "title", label: t.title, sub: t.release.slice(0, 4), items: t.chars.filter(c => DD.C[c]),
        hue: t.universe === "xmen" ? 48 : t.upcoming ? 120 : PHASE_HUE[t.phase], done: DD.isSeen(t.id) }));
    }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const shared = a.items.filter(x => b.items.includes(x));
      if (shared.length >= G.min) edges.push({ a, b, w: shared.length, shared });
    }
    const deg = {}; edges.forEach(e => { deg[e.a.id] = (deg[e.a.id] || 0) + 1; deg[e.b.id] = (deg[e.b.id] || 0) + 1; });
    nodes = nodes.filter(n => deg[n.id]); // drop unconnected nodes at this threshold
    nodes.forEach(n => { n.deg = deg[n.id]; n.r = G.mode === "chars" ? 9 + Math.sqrt(n.items.length) * 3.2 : 8 + Math.sqrt(n.items.length) * 2.6; });
    layout(nodes, edges);
    return { nodes, edges };
  }

  // ── Force-directed layout (runs once, synchronously) ──
  function layout(nodes, edges) {
    const n = nodes.length; if (!n) return;
    nodes.forEach((v, i) => { const a = i / n * Math.PI * 2 * 7.3, rad = 60 + i * 4; v.x = Math.cos(a) * rad; v.y = Math.sin(a) * rad; v.vx = 0; v.vy = 0; });
    const maxW = Math.max(...edges.map(e => e.w), 1);
    for (let it = 0, alpha = 1; it < 420; it++, alpha *= 0.992) {
      for (let i = 0; i < n; i++) { const a = nodes[i];
        for (let j = i + 1; j < n; j++) { const b = nodes[j];
          let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy + 0.01;
          const minD = a.r + b.r + 14;
          let k = 1500 / d2; if (d2 < minD * minD) k += 0.6 * (minD - Math.sqrt(d2)) / Math.sqrt(d2);
          dx *= k * alpha; dy *= k * alpha; a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy; } }
      for (const e of edges) {
        const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        const rest = 70 + 90 * (1 - e.w / maxW), k = 0.012 * (0.4 + e.w / maxW) * alpha * (d - rest) / d;
        e.a.vx += dx * k; e.a.vy += dy * k; e.b.vx -= dx * k; e.b.vy -= dy * k;
      }
      for (const v of nodes) { v.vx -= v.x * 0.02 * alpha; v.vy -= v.y * 0.02 * alpha; v.vx *= 0.55; v.vy *= 0.55; v.x += v.vx; v.y += v.vy; }
    }
  }

  // ── Render ──
  function shell(DD) {
    const hint = G.mode === "chars" ? "Lines join characters who appear in the same titles. Thicker = more shared titles." : "Lines join titles that share characters. Thicker = more shared characters.";
    return `<div class="gbar">
      <div class="seg small" id="gMode"><button data-gmode="chars" class="${G.mode === "chars" ? "on" : ""}">Characters</button><button data-gmode="titles" class="${G.mode === "titles" ? "on" : ""}">Movies &amp; shows</button></div>
      <label class="gmin">Min. shared <b id="gMinVal">${G.min}</b><input type="range" id="gMin" min="1" max="8" value="${G.min}"></label>
      <button class="gfit" id="gFit">Fit</button></div>
      <p class="note">${hint} Drag to move, pinch or scroll to zoom, tap a circle to explore.</p>
      <div class="gwrap" id="gwrap"><svg id="gsvg"><g id="gvp"><g id="gedges"></g><g id="gnodes"></g></g></svg></div>
      <div id="gpanel" class="gpanel"></div>`;
  }

  function draw(DD) {
    const { nodes, edges } = G.data;
    const maxW = Math.max(...edges.map(e => e.w), 1);
    document.getElementById("gedges").innerHTML = edges.map((e, i) =>
      `<line data-e="${i}" x1="${e.a.x.toFixed(1)}" y1="${e.a.y.toFixed(1)}" x2="${e.b.x.toFixed(1)}" y2="${e.b.y.toFixed(1)}" stroke-width="${(0.6 + 5 * e.w / maxW).toFixed(2)}" stroke="hsl(${e.a.hue} 60% 65%)"/>`).join("");
    document.getElementById("gnodes").innerHTML = nodes.map(n => {
      const inner = n.kind === "char"
        ? `<circle r="${n.r}" fill="hsl(${n.hue} 65% 32%)" stroke="hsl(${n.hue} 80% 65%)" stroke-width="1.5"/><g transform="translate(${-n.r * .55} ${-n.r * .55}) scale(${n.r * 1.1 / 24})" color="#fff">${Art.icon(n.icon).replace(/^<svg[^>]*>|<\/svg>$/g, "").replace(/stroke="currentColor"/g, "")}</g>`
        : `<rect x="${-n.r * .8}" y="${-n.r}" width="${n.r * 1.6}" height="${n.r * 2}" rx="3" fill="hsl(${n.hue} 65% 30%)" stroke="hsl(${n.hue} 80% 62%)" stroke-width="1.5"/>`;
      return `<g class="gnode ${n.done ? "done" : ""}" data-n="${n.id}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})">${inner}
        <text y="${n.r + 11}" text-anchor="middle">${esc(n.label.length > 22 ? n.label.slice(0, 20) + "…" : n.label)}</text></g>`;
    }).join("");
    // icons inside nodes need stroke settings
    document.querySelectorAll("#gnodes .gnode > g").forEach(g => { g.setAttribute("fill", "none"); g.setAttribute("stroke", "#fff"); g.setAttribute("stroke-width", "1.8"); g.setAttribute("stroke-linecap", "round"); g.setAttribute("stroke-linejoin", "round"); });
    highlight(DD);
  }

  function highlight(DD) {
    const svg = document.getElementById("gsvg"); if (!svg) return;
    const { nodes, edges } = G.data;
    const sel = G.sel && nodes.find(n => n.id === G.sel);
    svg.classList.toggle("has-sel", !!sel);
    const nb = new Set(sel ? [sel.id] : []);
    edges.forEach((e, i) => { const on = sel && (e.a === sel || e.b === sel); if (on) { nb.add(e.a.id); nb.add(e.b.id); }
      const el = svg.querySelector(`[data-e="${i}"]`); if (el) el.classList.toggle("on", !!on); });
    svg.querySelectorAll(".gnode").forEach(g => { g.classList.toggle("nb", nb.has(g.dataset.n)); g.classList.toggle("sel", sel && g.dataset.n === sel.id); });
    panel(DD, sel);
  }

  function nameOf(DD, id) { return G.mode === "chars" ? DD.T[id]?.title : DD.C[id]?.name; }
  function panel(DD, sel) {
    const el = document.getElementById("gpanel"); if (!el) return;
    const { nodes, edges } = G.data;
    if (!nodes.length) { el.innerHTML = `<p class="empty">No connections at this setting. Lower “Min. shared”.</p>`; return; }
    const why = e => e.shared.map(id => esc(nameOf(DD, id))).join(" · ");
    const link = n => n.kind === "char" ? `#/character/${n.id}` : `#/title/${n.id}`;
    if (!sel) {
      const top = [...edges].sort((a, b) => b.w - a.w).slice(0, 12);
      el.innerHTML = `<h3>Strongest connections</h3><ol class="glist">${top.map(e =>
        `<li><button data-gsel="${e.a.id}">${esc(e.a.label)}</button> ↔ <button data-gsel="${e.b.id}">${esc(e.b.label)}</button>
         <span class="gw">${e.w} shared</span><small>${why(e)}</small></li>`).join("")}</ol>`;
      return;
    }
    const mine = edges.filter(e => e.a === sel || e.b === sel).sort((a, b) => b.w - a.w);
    el.innerHTML = `<div class="gsel-head"><div><h3>${esc(sel.label)}</h3><p>${esc(sel.sub || "")} · ${mine.length} connections</p></div>
      <a class="gopen" href="${link(sel)}">Open page →</a><button class="gclear" data-gsel="">✕</button></div>
      <ol class="glist">${mine.map(e => { const o = e.a === sel ? e.b : e.a;
        return `<li><button data-gsel="${o.id}">${esc(o.label)}</button><span class="gw">${e.w} shared</span><small>${G.mode === "chars" ? "Both in: " : "Both feature: "}${why(e)}</small></li>`; }).join("")}</ol>`;
  }

  // ── Pan / zoom / drag ──
  function fit() {
    const svg = document.getElementById("gsvg"); if (!svg || !G.data.nodes.length) return;
    const W = svg.clientWidth, H = svg.clientHeight;
    const xs = G.data.nodes.map(n => n.x).sort((a, b) => a - b), ys = G.data.nodes.map(n => n.y).sort((a, b) => a - b);
    const pc = (a, q) => a[Math.min(a.length - 1, Math.max(0, Math.round(q * (a.length - 1))))];
    const x0 = pc(xs, .04) - 30, x1 = pc(xs, .96) + 30, y0 = pc(ys, .04) - 30, y1 = pc(ys, .96) + 40;
    const k = Math.min(W / (x1 - x0), H / (y1 - y0), 2.5);
    G.view = { k, x: W / 2 - k * (x0 + x1) / 2, y: H / 2 - k * (y0 + y1) / 2 };
    applyView();
  }
  function applyView() {
    const vp = document.getElementById("gvp"); if (!vp) return;
    vp.setAttribute("transform", `translate(${G.view.x} ${G.view.y}) scale(${G.view.k})`);
    document.getElementById("gsvg").classList.toggle("zoomed-out", G.view.k < 0.75);
  }
  function zoomAt(px, py, factor) {
    const v = G.view, k = Math.max(0.2, Math.min(6, v.k * factor)); const f = k / v.k;
    v.x = px - (px - v.x) * f; v.y = py - (py - v.y) * f; v.k = k; applyView();
  }
  function bindPointer(DD) {
    const svg = document.getElementById("gsvg");
    const pts = new Map(); let drag = null, pinch = null, moved = 0;
    const local = ev => { const r = svg.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; };
    svg.addEventListener("pointerdown", ev => {
      svg.setPointerCapture(ev.pointerId); pts.set(ev.pointerId, local(ev)); moved = 0;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; drag = null; return; }
      const g = ev.target.closest(".gnode");
      drag = g ? { node: G.data.nodes.find(n => n.id === g.dataset.n), p: local(ev) } : { pan: true, p: local(ev) };
    });
    svg.addEventListener("pointermove", ev => {
      if (!pts.has(ev.pointerId)) return;
      const p = local(ev); pts.set(ev.pointerId, p);
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch.d); pinch.d = d; return; }
      if (!drag) return;
      const dx = p.x - drag.p.x, dy = p.y - drag.p.y; moved += Math.abs(dx) + Math.abs(dy); drag.p = p;
      if (drag.pan) { G.view.x += dx; G.view.y += dy; applyView(); }
      else if (moved > 4) { drag.node.x += dx / G.view.k; drag.node.y += dy / G.view.k; moveNode(drag.node); }
    });
    const end = ev => {
      if (drag && drag.node && moved <= 4) { G.sel = G.sel === drag.node.id ? null : drag.node.id; highlight(DD); }
      else if (drag && drag.pan && moved <= 4 && G.sel) { G.sel = null; highlight(DD); }
      pts.delete(ev.pointerId); if (pts.size < 2) pinch = null; drag = null;
    };
    svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
    svg.addEventListener("wheel", ev => { ev.preventDefault(); const p = local(ev); zoomAt(p.x, p.y, Math.exp(-ev.deltaY * 0.0015)); }, { passive: false });
  }
  function moveNode(n) {
    const g = document.querySelector(`.gnode[data-n="${CSS.escape(n.id)}"]`); if (g) g.setAttribute("transform", `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);
    G.data.edges.forEach((e, i) => { if (e.a !== n && e.b !== n) return; const l = document.querySelector(`[data-e="${i}"]`);
      if (e.a === n) { l.setAttribute("x1", n.x.toFixed(1)); l.setAttribute("y1", n.y.toFixed(1)); } else { l.setAttribute("x2", n.x.toFixed(1)); l.setAttribute("y2", n.y.toFixed(1)); } });
  }

  // ── Public ──
  function mount(el, DD, query) {
    const key = [G.mode, G.min, DD.state().era, JSON.stringify(DD.state().status)].join("|");
    if (key !== G.key) { G.data = build(DD); G.key = key; G.view = null; }
    el.innerHTML = shell(DD);
    draw(DD); bindPointer(DD);
    if (query) { const hit = G.data.nodes.find(n => n.label.toLowerCase().includes(query)); if (hit) G.sel = hit.id; }
    if (G.sel && !G.data.nodes.some(n => n.id === G.sel)) G.sel = null;
    highlight(DD);
    if (G.view) applyView(); else requestAnimationFrame(fit);
    document.getElementById("gFit").onclick = fit;
    document.getElementById("gMin").oninput = e => { document.getElementById("gMinVal").textContent = e.target.value; };
    document.getElementById("gMin").onchange = e => { G.min = +e.target.value; mount(el, DD, ""); };
    el.querySelectorAll("[data-gmode]").forEach(b => b.onclick = () => { if (G.mode !== b.dataset.gmode) { G.mode = b.dataset.gmode; G.sel = null; G.min = G.mode === "chars" ? 2 : 3; mount(el, DD, ""); } });
    el.querySelector("#gpanel").onclick = ev => { const b = ev.target.closest("[data-gsel]"); if (!b) return;
      G.sel = b.dataset.gsel || null; highlight(DD);
      const n = G.sel && G.data.nodes.find(x => x.id === G.sel);
      if (n) { const svg = document.getElementById("gsvg"); G.view.x = svg.clientWidth / 2 - n.x * G.view.k; G.view.y = svg.clientHeight / 2 - n.y * G.view.k; applyView(); svg.scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
  }
  window.Graph = { mount };
})();

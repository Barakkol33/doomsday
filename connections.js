// In-context connections: a small ring map + "why" list on each character and title page.
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const TEAM_HUE = { avengers: 355, guardians: 280, street: 20, cosmic: 210, mystic: 160, multiverse: 45, xmen: 50, villain: 300 };
  const PHASE_HUE = { 1: 0, 2: 25, 3: 215, 4: 265, 5: 175, 6: 35 };
  const short = (s, n) => s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
  let clipSeq = 0;
  const iconInner = name => Art.icon(name).replace(/^<svg[^>]*>|<\/svg>$/g, "");

  // Shared logic: rank others by how much they share with `items`
  function rank(items, pool, getItems, selfId) {
    return pool.filter(o => o.id !== selfId).map(o => { const shared = getItems(o).filter(x => items.includes(x)); return { o, shared }; })
      .filter(r => r.shared.length).sort((a, b) => b.shared.length - a.shared.length || a.o.id.localeCompare(b.o.id));
  }

  function ring(center, nodes, kind) {
    const W = 340, H = 300, cx = W / 2, cy = H / 2 - 4, R = 108;
    const max = Math.max(...nodes.map(n => n.w), 1);
    const pos = nodes.map((n, i) => { const a = -Math.PI / 2 + i / nodes.length * Math.PI * 2; return { ...n, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R }; });
    const lines = pos.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="hsl(${p.hue} 70% 62%)" stroke-opacity="${(0.25 + 0.6 * p.w / max).toFixed(2)}" stroke-width="${(1 + 6 * p.w / max).toFixed(1)}"/>`).join("");
    const node = (p, big) => {
      const r = big ? 30 : 12 + 8 * p.w / max;
      const shape = kind === "char"
        ? `<circle r="${r}" fill="hsl(${p.hue} 65% 30%)" stroke="hsl(${p.hue} 80% 65%)" stroke-width="${big ? 3 : 1.5}"/>
           <g transform="translate(${-r * .55} ${-r * .55}) scale(${r * 1.1 / 24})" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconInner(p.icon)}</g>`
        : (() => { const h = big ? 25 : 10 + 7 * p.w / max, cid = "cp" + (++clipSeq);
            const art = p.t ? Art.posterSvg(p.t, p.hue).replace('<svg class="art"', `<svg x="${-h}" y="${-h}" width="${h * 2}" height="${h * 2}"`) : "";
            return `<defs><clipPath id="${cid}"><rect x="${-h}" y="${-h}" width="${h * 2}" height="${h * 2}" rx="${h * .3}"/></clipPath></defs>
              <rect x="${-h}" y="${-h}" width="${h * 2}" height="${h * 2}" rx="${h * .3}" fill="hsl(${p.hue} 50% 14%)"/>
              <g clip-path="url(#${cid})">${art}</g>
              <rect x="${-h}" y="${-h}" width="${h * 2}" height="${h * 2}" rx="${h * .3}" fill="none" stroke="hsl(${p.hue} 80% 65%)" stroke-width="${big ? 2.5 : 1.5}"/>`; })();
      const rr = kind === "char" ? r : (big ? 25 : 10 + 7 * p.w / max);
      const label = `<text y="${rr + 13}" text-anchor="middle" class="${big ? "big" : ""}">${esc(short(p.label, big ? 22 : 15))}</text>`;
      return `<a href="${p.href}" class="cnode${big ? " center" : ""}"><g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">${shape}${label}${big ? "" : `<text y="4" text-anchor="middle" class="w">${p.w}</text>`}</g></a>`;
    };
    return `<svg class="cring" viewBox="0 0 ${W} ${H}" role="img" aria-label="${I18N.t("Connections map")}">${lines}${pos.map(p => node(p, false)).join("")}${node({ ...center, x: cx, y: cy }, true)}</svg>`;
  }

  function list(rows, whyPrefix, max = 8) {
    const row = r => `<li><a href="${r.href}"><b>${esc(r.label)}</b><span class="cw">${r.w} ${I18N.t("shared")}</span></a><small>${I18N.t(whyPrefix)} ${r.why}</small></li>`;
    const top = rows.slice(0, max), rest = rows.slice(max, 30);
    return `<ol class="clistw">${top.map(row).join("")}</ol>${rest.length ? `<details class="cmore"><summary>${esc(I18N.tf("Show {n} more", { n: rest.length }))}</summary><ol class="clistw">${rest.map(row).join("")}</ol></details>` : ""}`;
  }

  function forCharacter(DD, id) {
    const c = DD.C[id]; if (!c || !c.apps.length) return "";
    const ranked = rank(c.apps, DD.D.characters.filter(o => o.apps.length), o => o.apps, id);
    if (!ranked.length) return "";
    const rows = ranked.map(({ o, shared }) => ({ id: o.id, label: o.name, w: shared.length, hue: TEAM_HUE[o.team] ?? 0, icon: Art.charIcon(o.id), href: `#/character/${o.id}`,
      why: DD.sortTitles(shared.map(t => DD.T[t])).map(t => esc(t.title)).join(" · ") }));
    const center = { label: c.name, w: 0, hue: TEAM_HUE[c.team] ?? 0, icon: Art.charIcon(c.id), href: `#/character/${c.id}` };
    return `<section class="conn"><h2>${I18N.t("Connections")}</h2><p class="note">${esc(I18N.tf("Who {name} shares the most screen time with. Number = titles together. Tap anyone to jump to them.", { name: c.name.split(" ")[0] }))}</p>
      ${ring(center, rows.slice(0, 8), "char")}${list(rows, "Together in:")}</section>`;
  }

  function forTitle(DD, id) {
    const t = DD.T[id]; if (!t || !t.chars.length) return "";
    const ranked = rank(t.chars, DD.titles, o => o.chars, id);
    if (!ranked.length) return "";
    const hueOf = o => o.universe === "tv" ? 330 : o.universe === "other" ? 190 : o.universe === "xmen" ? 48 : o.upcoming ? 120 : PHASE_HUE[o.phase] ?? 0;
    const rows = ranked.map(({ o, shared }) => ({ id: o.id, t: o, label: o.title, w: shared.length, hue: hueOf(o), href: `#/title/${o.id}`,
      why: shared.map(c => esc(DD.C[c].name)).join(" · ") }));
    const center = { t, label: t.title, w: 0, hue: hueOf(t), href: `#/title/${t.id}` };
    return `<section class="conn"><h2>${I18N.t("Connected movies & shows")}</h2><p class="note">${I18N.t("Titles that share the most characters with this one. Number = characters in common.")}</p>
      ${ring(center, rows.slice(0, 8), "title")}${list(rows, "Shared characters:")}</section>`;
  }

  window.Conn = { forCharacter, forTitle };
})();

{
  const P = window.PROFILE, LIST = window.PROJECTS, NICHES = window.NICHES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nicheLabel = (id) => (NICHES.find((n) => n.id === id) || {}).label || "";
  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

  /* ---------- Geometry for the eight-point star ---------- */
  const pts = (n, r, off = 0) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + off - Math.PI / 2;
    return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];
  });
  const starPath = (n, step, r, off = 0) => {
    const p = pts(n, r, off); let d = "", seen = new Set();
    for (let s = 0; s < n; s++) {
      if (seen.has(s)) continue;
      let i = s; d += `M${p[i]}`;
      do { seen.add(i); i = (i + step) % n; d += `L${p[i]}`; } while (i !== s);
      d += "Z";
    }
    return d;
  };
  const polyPath = (n, r, off = 0) => "M" + pts(n, r, off).join("L") + "Z";
  const circ = (r) => `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`;

  /* ---------- Hero name: one span per letter ---------- */
  const name = $("#heroName");
  const full = P.lastName ? `${P.name} ${P.lastName}` : P.name;
  name.setAttribute("aria-label", full);
  name.innerHTML = `<span aria-hidden="true">${full.split(" ").map((w) =>
    `<span class="word">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join("<br>")}</span>`;
  const letters = $$(".ch", name);

  /* ---------- Rosette ---------- */
  const ros = $("#rosette");
  const layers = [
    ["fill", starPath(8, 3, 94)],
    ["l2", circ(97)],
    ["l1", starPath(8, 3, 94)],
    ["l2", starPath(8, 2, 94, Math.PI / 8)],
    ["l2", polyPath(16, 78, Math.PI / 16)],
    ["l3", starPath(8, 3, 72, Math.PI / 8)],
    ["l1", polyPath(8, 57, Math.PI / 8)]
  ];
  ros.innerHTML = layers.map(([c, d]) => `<path class="${c}" d="${d}" fill="none" pathLength="1"/>`).join("") +
    pts(8, 97).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#ffd84d"/>`).join("");
  $("#phoneStar").innerHTML = `<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="${starPath(8, 3, 92)}"/><path d="${starPath(8, 2, 92, Math.PI / 8)}"/><path d="${circ(60)}"/><path d="${starPath(8, 3, 58, Math.PI / 8)}"/></g>`;

  /* ---------- Portrait ---------- */
  const portrait = $("#portrait");
  if (P.photo) {
    const img = new Image();
    img.src = P.photo; img.alt = `Portrait of ${full}`; img.decoding = "async";
    portrait.append(img);
  } else {
    portrait.innerHTML = `<div class="ph"><b>${esc(P.name[0])}</b><small class="todo">Photo to add</small></div>`;
  }

  /* ---------- Page-load sequence ---------- */
  if (!calm) {
    $$("path", ros).forEach((p, i) => {
      if (p.classList.contains("fill")) {
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 1200, easing: "ease-out", fill: "both" });
        return;
      }
      p.style.strokeDasharray = "1";
      p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1500, delay: 120 + i * 140, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" });
    });
    $$("circle", ros).forEach((c, i) => c.animate([{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1)" }], { duration: 500, delay: 1300 + i * 50, easing: ease, fill: "both", transformOrigin: "center" }));
    portrait.animate([{ opacity: 0, transform: "scale(0.6) rotate(-12deg)" }, { opacity: 1, transform: "none" }], { duration: 1100, delay: 700, easing: ease, fill: "both" });
    letters.forEach((l, i) => {
      l.animate([
        { fontVariationSettings: '"wdth" 62, "wght" 300', opacity: 0, transform: "translateY(0.25em)" },
        { fontVariationSettings: '"wdth" 112, "wght" 800', opacity: 1, transform: "none" }
      ], { duration: 1100, delay: 250 + i * 55, easing: ease, fill: "backwards" });
    });
    $$(".roles li, .hero-lede, .hero-actions").forEach((el, i) =>
      el.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 900 + i * 90, easing: ease, fill: "backwards" }));
  }

  /* Letters widen near the pointer (mouse and trackpad only). */
  if (!calm && matchMedia("(pointer: fine)").matches) {
    const hero = $(".hero"); let raf = 0, px = 0, py = 0;
    const paint = () => {
      raf = 0;
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), (py - (r.top + r.height / 2)) * 1.4);
        const f = Math.exp(-((d / 210) ** 2));
        l.style.setProperty("--w", (96 + 29 * f).toFixed(1));
        l.style.setProperty("--g", Math.round(720 + 180 * f));
      });
    };
    hero.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(paint); });
    hero.addEventListener("pointerleave", () => letters.forEach((l) => { l.style.removeProperty("--w"); l.style.removeProperty("--g"); }));
  }

  /* ---------- Nav ---------- */
  const nav = $("#nav"), menu = $("#menu"), menuBtn = $("#menuBtn");
  const onScroll = () => nav.classList.toggle("solid", scrollY > innerHeight * 0.6 - 68 || menu.classList.contains("open"));
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setMenu = (open) => { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Close" : "Menu"; onScroll(); };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

  /* ---------- Project glyphs: shape by field, lemon centre for phone apps ---------- */
  const glyphShapes = {
    food: () => starPath(8, 3, 9),
    health: () => starPath(8, 2, 9, Math.PI / 8),
    edu: () => polyPath(8, 9, Math.PI / 8) + starPath(8, 2, 6.5),
    commerce: () => starPath(8, 3, 9) + circ(4.6),
    move: () => starPath(16, 5, 9),
    biz: () => polyPath(8, 9, Math.PI / 8) + starPath(8, 3, 9)
  };
  const glyph = (p, cls = "glyph") => `<svg class="${cls}" viewBox="-10 -10 20 20" aria-hidden="true">${p.platforms.includes("mobile") ? `<path class="gf" d="${polyPath(4, 3.6)}"/>` : ""}<path d="${glyphShapes[p.niche]()}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
  const tags = (p) => p.platforms.map((x) => `<span class="tag tag-${x}">${x === "web" ? "Web" : "Mobile"}</span>`).join("");
  const arrow = `<svg class="parrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* ---------- Project list ---------- */
  const plist = $("#plist");
  plist.innerHTML = LIST.map((p) => `<li class="prow" data-id="${p.id}">
    <button class="pbtn" type="button" aria-haspopup="dialog" data-open="${p.id}">
      ${glyph(p)}
      <span class="pn"><span class="pname">${esc(p.name)}</span><span class="pniche">${esc(nicheLabel(p.niche))}</span></span>
      <span class="pline">${esc(p.line)}</span>
      <span class="tags">${tags(p)}</span>
      ${arrow}
    </button></li>`).join("");

  let fNiche = "all", fPlat = "all";
  try { const s = JSON.parse(localStorage.getItem("pf-filter") || "{}"); fNiche = s.n || "all"; fPlat = s.p || "all"; } catch (e) {}
  const match = (p, n = fNiche, pl = fPlat) => (n === "all" || p.niche === n) && (pl === "all" || p.platforms.includes(pl));

  const chips = $("#nicheChips"), seg = $("#platformSeg");
  const drawFilters = () => {
    const nCount = (id) => LIST.filter((p) => match(p, id, fPlat)).length;
    chips.innerHTML = [{ id: "all", label: "All fields" }, ...NICHES].map((n) =>
      `<button class="chip" type="button" role="radio" aria-checked="${fNiche === n.id}" data-n="${n.id}">${esc(n.label)} <span class="n">${nCount(n.id)}</span></button>`).join("");
    seg.innerHTML = [["all", "All"], ["web", "Web"], ["mobile", "Mobile"]].map(([id, l]) =>
      `<button type="button" role="radio" aria-checked="${fPlat === id}" data-p="${id}">${l}</button>`).join("");
  };

  const applyFilter = (animate) => {
    const rows = $$(".prow", plist);
    const before = new Map();
    if (animate && !calm) rows.forEach((r) => { if (!r.hidden) before.set(r, r.getBoundingClientRect().top); });
    let shown = 0;
    rows.forEach((r) => { const ok = match(LIST.find((p) => p.id === r.dataset.id)); r.hidden = !ok; if (ok) shown++; });
    $("#count").textContent = shown === LIST.length ? `Showing all ${LIST.length} projects` : `Showing ${shown} of ${LIST.length} projects`;
    try { localStorage.setItem("pf-filter", JSON.stringify({ n: fNiche, p: fPlat })); } catch (e) {}
    if (!animate || calm) return;
    let k = 0;
    rows.forEach((r) => {
      if (r.hidden) return;
      const top = r.getBoundingClientRect().top;
      if (before.has(r)) {
        const dy = before.get(r) - top;
        if (dy) r.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 550, easing: ease });
      } else {
        r.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: Math.min(k++, 8) * 35, easing: ease, fill: "backwards" });
      }
    });
  };
  const radioKeys = (group, attr, set) => group.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const b = $$("button", group), i = b.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = b[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : b.length - 1)) % b.length];
    set(n.dataset[attr]); $(`[data-${attr}="${n.dataset[attr]}"]`, group).focus();
  });
  const setNiche = (v) => { fNiche = v; drawFilters(); applyFilter(true); };
  const setPlat = (v) => { fPlat = v; drawFilters(); applyFilter(true); };
  chips.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) { setNiche(b.dataset.n); $(`[data-n="${fNiche}"]`, chips).focus(); } });
  seg.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) { setPlat(b.dataset.p); $(`[data-p="${fPlat}"]`, seg).focus(); } });
  radioKeys(chips, "n", setNiche); radioKeys(seg, "p", setPlat);
  drawFilters(); applyFilter(false);

  /* ---------- Project sheet ---------- */
  const sheet = $("#sheet"), body = $("#sheetBody");
  let current = null, opener = null;
  const mailto = (subject) => `mailto:${P.links.email}?subject=${encodeURIComponent(subject)}`;
  const fill = (p) => {
    const vis = LIST.filter((x) => match(x)), pool = vis.some((x) => x.id === p.id) ? vis : LIST;
    const i = pool.findIndex((x) => x.id === p.id), prev = pool[(i - 1 + pool.length) % pool.length], next = pool[(i + 1) % pool.length];
    body.innerHTML = `
      <div class="sheet-top">
        <svg class="bg" viewBox="-100 -100 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="${starPath(8, 3, 94)}"/><path d="${starPath(8, 2, 94, Math.PI / 8)}"/><path d="${polyPath(8, 50)}"/></g></svg>
        <button class="sheet-close" type="button" data-close>Close</button>
        <h2 id="sheetTitle">${esc(p.name)}</h2>
        ${p.gloss ? `<p class="gloss">${esc(p.gloss)}</p>` : ""}
        <div class="tags">${tags(p)}<span class="tag tag-niche">${esc(nicheLabel(p.niche))}</span></div>
      </div>
      <div class="sheet-body">
        <div><p class="lead">${esc(p.line)}</p><p class="about" style="margin-top:12px">${esc(p.about)}</p></div>
        <div><h3>What it does</h3><ul class="feats">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>
        <div><h3>How it's built</h3><dl class="stk">${p.stack.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
        <div class="code-note">
          <p>The code is in a private repository. Ask me and I'll share it.</p>
          ${P.links.email ? `<a class="btn" href="${esc(mailto(`Code for ${p.name}`))}">Ask for the code</a><small>${esc(P.links.email)}</small>` : `<span class="todo">Email to add</span>`}
        </div>
        <div class="sheet-nav">
          <button type="button" data-go="${prev.id}">Previous: ${esc(prev.name)}</button>
          <button type="button" data-go="${next.id}">Next: ${esc(next.name)}</button>
        </div>
      </div>`;
    body.scrollTop = 0;
  };
  const isPhone = () => matchMedia("(max-width: 640px)").matches;
  const openSheet = (id, from) => {
    const p = LIST.find((x) => x.id === id); if (!p) return;
    current = p; fill(p);
    if (!sheet.open) {
      opener = from || document.activeElement;
      sheet.showModal();
      if (!calm) sheet.animate([{ transform: isPhone() ? "translateY(100%)" : "translateX(100%)" }, { transform: "none" }], { duration: 520, easing: ease });
    } else if (!calm) {
      body.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
    }
    $("[data-close]", body).focus();
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  };
  const closeSheet = () => {
    if (!sheet.open) return;
    const done = () => { sheet.close(); };
    if (calm) done();
    else sheet.animate([{ transform: "none" }, { transform: isPhone() ? "translateY(100%)" : "translateX(100%)" }], { duration: 320, easing: "cubic-bezier(0.65, 0, 0.35, 1)" }).onfinish = done;
  };
  sheet.addEventListener("close", () => {
    current = null;
    if (LIST.some((p) => "#" + p.id === location.hash)) history.replaceState(null, "", location.pathname + location.search + "#work");
    if (opener && opener.isConnected) opener.focus();
  });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) return closeSheet();
    if (e.target.closest("[data-close]")) return closeSheet();
    const go = e.target.closest("[data-go]"); if (go) openSheet(go.dataset.go);
  });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b && !sheet.contains(b)) openSheet(b.dataset.open, b); });
  const fromHash = () => { const id = location.hash.slice(1); if (LIST.some((p) => p.id === id)) openSheet(id, $(`[data-open="${id}"]`)); };
  addEventListener("hashchange", fromHash); fromHash();

  /* ---------- Stack counts, derived from the projects ---------- */
  const LANGS = ["TypeScript", "Python", "Java", "PHP", "Dart"];
  const count = {};
  LIST.forEach((p) => new Set(p.tech).forEach((t) => (count[t] = (count[t] || 0) + 1)));
  $("#langs").innerHTML = LANGS.filter((l) => count[l]).sort((a, b) => count[b] - count[a]).map((l) => `<span>${l}<b>${count[l]}</b></span>`).join("");
  const tools = Object.entries(count).filter(([t]) => !LANGS.includes(t)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const bars = $("#bars");
  bars.innerHTML = tools.map(([t, n], i) => `<li style="--i:${i}"><span class="bn">${esc(t)}</span><span class="bt"><span class="bf" style="--p:${(n / LIST.length * 100).toFixed(1)}%"></span></span><span class="bc" aria-label="${n} of ${LIST.length} projects">${n}</span></li>`).join("");
  if (!calm && "IntersectionObserver" in window) {
    bars.classList.add("pending");
    const barObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { bars.classList.remove("pending"); barObs.disconnect(); } }), { threshold: 0.2 });
    barObs.observe(bars);
  }

  /* ---------- Security: protections found in the projects ---------- */
  const icons = {
    sign: '<path d="M10 22a8 8 0 1 1 7.7-10H34v6h-4v5h-5v-5h-7.3A8 8 0 0 1 10 22Zm0-5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>',
    lock: '<path d="M12 18v-5a8 8 0 0 1 16 0v5M9 18h22v16H9z"/><path d="M20 24v4"/>',
    role: '<path d="M20 4 6 9v9c0 9 6 15 14 18 8-3 14-9 14-18V9L20 4Z"/><path d="m14 20 4 4 8-8"/>',
    out: '<path d="M8 6h24v28H8zM13 13h14M13 19h14M13 25h8"/>',
    rate: '<path d="M6 30a14 14 0 1 1 28 0"/><path d="m20 30 7-10"/><path d="M6 34h28"/>',
    eye: '<path d="M3 20s6-11 17-11 17 11 17 11-6 11-17 11S3 20 3 20Z"/><circle cx="20" cy="20" r="5"/><path d="M6 34 34 6"/>'
  };
  const GUARDS = [
    { i: "sign", t: "Signed, short-lived codes", d: "Gym check-in QR codes are signed tokens that expire after 60 seconds, so a screenshot can't be reused. Ticket QR codes carry an HMAC signature, so forged ones are rejected before any lookup.", in: ["nadi", "tadhkira"] },
    { i: "lock", t: "No double booking, no overselling", d: "Races are settled in the database: row locks inside one transaction for seats, Postgres advisory locks for salon slots, atomic job acceptance for drivers, and a test with four bookings fighting for the last seats.", in: ["tadhkira", "lamsa", "wasla", "rihla"] },
    { i: "role", t: "Role checks on the server", d: "Routes check the session and the role before touching data, and multi-tenant workspaces are tested so one business can't reach another's data.", in: ["fatoura", "sanad", "sakan", "gestia"] },
    { i: "out", t: "Safe output", d: "Chat messages are rendered as text, never raw HTML. CSV exports escape their cells so spreadsheet apps don't run them as formulas.", in: ["majlis", "mizan", "rihla", "tadhkira"] },
    { i: "rate", t: "Limits against abuse", d: "Rate limiting against login brute force, a per-user message limit through Redis, helmet security headers and a fixed CORS allow-list.", in: ["gestia", "majlis", "tarik"] },
    { i: "eye", t: "Less personal data on show", d: "Salaries hidden from regular employees, seller phone numbers only for signed-in people, lab reports shared with a doctor for a limited time, and session tokens kept in httpOnly cookies.", in: ["gestia", "tomobil", "labora", "maktaba"] }
  ];
  $("#guards").innerHTML = GUARDS.map((g) => `<li class="guard">
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icons[g.i]}</svg>
    <div><h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>
    <div class="in">${g.in.map((id) => `<button type="button" data-open="${id}">${esc(LIST.find((p) => p.id === id).name)}</button>`).join("")}</div></div></li>`).join("");
  $("#learning").innerHTML = `<h3>What I'm learning now</h3>` + (P.learning.length
    ? `<ul>${P.learning.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
    : `<span class="todo">Topics to add</span>`);

  /* ---------- Links ---------- */
  const L = P.links;
  const linkItem = (href, label, todo) => href
    ? `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a></li>`
    : `<li><span class="todo">${esc(todo || label + " link to add")}</span></li>`;
  $("#videoLinks").innerHTML = linkItem(L.instagram, "Instagram") + (L.tiktok ? linkItem(L.tiktok, "TikTok") : "") + (L.youtube ? linkItem(L.youtube, "YouTube") : "");
  $("#emailSlot").innerHTML = L.email ? `<a class="email" href="mailto:${esc(L.email)}">${esc(L.email)}</a>` : `<span class="todo">Email to add</span>`;
  $("#contactLinks").innerHTML =
    linkItem(L.linkedin, L.linkedin ? `LinkedIn: ${L.linkedinName || "profile"}` : "", `LinkedIn: ${L.linkedinName || ""} (link to add)`) +
    linkItem(L.github, "GitHub") +
    linkItem(L.instagram, "Instagram") +
    (L.tiktok ? linkItem(L.tiktok, "TikTok") : "");

  $("#year").textContent = new Date().getFullYear();

  /* Markdown export from the viewer gets every project, whatever the filter. */
  addEventListener("claude:export", (e) => e.detail?.setRows?.("#plist", LIST.map((p) => ({
    Project: p.name, Field: nicheLabel(p.niche), Platform: p.platforms.join(", "), Summary: p.line, Features: p.features.join("; "), Stack: p.stack.map(([k, v]) => `${k}: ${v}`).join("; ")
  }))));
}

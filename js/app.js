/* Mohamed Sifi portfolio, v3 (black and deep blue).
   GSAP (ScrollTrigger, SplitText, ScrambleText, Flip) + Lenis smooth scroll.
   With prefers-reduced-motion, or if GSAP fails to load, everything is shown
   straight away and nothing moves on its own. */
{
  const P = window.PROFILE, LIST = window.PROJECTS, NICHES = window.NICHES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const root = document.documentElement;
  const G = window.gsap;
  const calm = !G || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine) and (hover: hover)").matches;
  if (calm) root.classList.add("calm");
  if (G) G.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, Flip);

  const NICHE_COLOR = { food: "#5b8cff", health: "#3fc1e0", edu: "#8a7dff", commerce: "#4f6bff", move: "#38a3ff", biz: "#2a4bd7" };
  const nicheLabel = (id) => (NICHES.find((n) => n.id === id) || {}).label || "";
  const full = `${P.name} ${P.lastName}`;

  /* ---------- Geometry: eight-point stars like zellige tiles ---------- */
  const pts = (n, r, off = 0) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + off - Math.PI / 2;
    return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];
  });
  const starPath = (n, step, r, off = 0) => {
    const p = pts(n, r, off); let d = ""; const seen = new Set();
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
  const solidStar = (r) => { // filled 8-point star outline
    const o = pts(8, r), inn = pts(8, r * 0.62, Math.PI / 8);
    return "M" + o.flatMap((p, i) => [p, inn[i]]).join("L") + "Z";
  };
  $("#brandStar").setAttribute("d", solidStar(11));
  $("#loaderStar").setAttribute("d", starPath(8, 3, 46) + circ(30));
  const icon = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const arrowIcon = icon('<path d="M5 12h14M13 6l6 6-6 6"/>');

  /* ---------- Round portrait ---------- */
  const portrait = $("#portrait");
  const img = new Image();
  img.src = P.photo; img.alt = `Portrait of ${full}`; img.decoding = "async";
  portrait.append(img);

  /* ---------- Marquee ---------- */
  const words = ["Full-stack web", "Mobile apps", "Cybersecurity", "Content creation", "ESI Algiers", "24 projects"];
  const mItem = (w) => `<span>${esc(w)}<svg viewBox="-12 -12 24 24"><path d="${solidStar(11)}"/></svg></span>`;
  const tracks = $$(".mtrack");
  { const one = words.map(mItem).join(""); tracks.forEach((t) => { t.innerHTML = one + one + one + one; }); }

  /* ---------- About facts ---------- */
  const FACTS = [
    { k: "Studying", v: "Computer science, third year", i: '<path d="M2 9 12 4l10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>' },
    { k: "School", v: "ESI Algiers", i: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>' },
    { k: "Builds", v: "Full-stack web and mobile apps", i: '<rect x="2" y="4" width="14" height="11" rx="2"/><rect x="15" y="9" width="7" height="12" rx="1.6"/><path d="M6 19h6"/>' },
    { k: "Also", v: "Cybersecurity enthusiast and content creator", i: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>' }
  ];
  $("#facts").innerHTML = FACTS.map((f) => `<li class="fact">${icon(f.i)}<div><p class="k">${esc(f.k)}</p><p class="v">${esc(f.v)}</p></div></li>`).join("");

  /* ---------- Statement: one span per word, lit by scroll ---------- */
  const st = $("#statement");
  st.innerHTML = st.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");

  /* ---------- Project cards ---------- */
  const ART = {
    food: () => [starPath(8, 3, 90), circ(52), starPath(8, 3, 40, Math.PI / 8)],
    health: () => [starPath(8, 2, 90, Math.PI / 8), polyPath(8, 60), circ(30)],
    edu: () => [polyPath(8, 90, Math.PI / 8), starPath(8, 2, 70), starPath(8, 3, 40)],
    commerce: () => [starPath(8, 3, 90), polyPath(16, 62, Math.PI / 16), circ(36)],
    move: () => [starPath(16, 5, 90), circ(66), starPath(8, 3, 42, Math.PI / 8)],
    biz: () => [polyPath(8, 90, Math.PI / 8), starPath(8, 3, 90), polyPath(8, 48)]
  };
  const art = (p, cls = "art") => `<svg class="${cls}" viewBox="-100 -100 200 200" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.4" stroke-linejoin="round">${ART[p.niche]().map((d) => `<path d="${d}"/>`).join("")}</g>${p.platforms.includes("mobile") ? `<path d="${solidStar(14)}" fill="#8fb0ff"/>` : ""}</svg>`;
  /* Real screenshots taken from each app running locally (assets/shots). Wasla and Mizan have none yet. */
  const SHOTS = new Set(["atlas-store","gestia","madrassati","tawla","wasla","nuzul","rihla","dentalia","labora","saydali","nadi","talim","hirely","maktaba","tadhkira","tomobil","sakan","sayara","tarik","lamsa","fatoura","sanad","majlis"]);
  const shot = (p, eager) => SHOTS.has(p.id)
    ? `<img src="assets/shots/${p.id}.webp?v=5" alt="${esc(p.name)}: ${p.id === "lamsa" || p.id === "nadi" || p.id === "wasla" ? "phone app" : "main"} screen" width="960" height="600" ${eager ? "" : 'loading="lazy" '}decoding="async">`
    : `<span class="cover-art">${art(p)}<em>Screens coming soon</em></span>`;
  LIST.sort((a, b) => SHOTS.has(b.id) - SHOTS.has(a.id)); // stable: projects with screens first
  const tags = (p) => p.platforms.map((x) => `<span class="tag tag-${x}">${x === "web" ? "Web" : "Mobile"}</span>`).join("");
  const grid = $("#grid");
  grid.innerHTML = LIST.map((p) => `<li class="card" data-id="${p.id}" style="--c:${NICHE_COLOR[p.niche]}">
    <button class="card-btn" type="button" aria-haspopup="dialog" data-open="${p.id}" aria-label="${esc(p.name)}: ${esc(p.line)}">
      <span class="cover">${shot(p)}</span>
      <span class="card-info">
        <h3>${esc(p.name)}</h3>
        <span class="niche"><i></i>${esc(nicheLabel(p.niche))}</span>
        <span class="line">${esc(p.line)}</span>
        <span class="card-foot">${tags(p)}<span class="open-arrow">${arrowIcon}</span></span>
      </span>
    </button></li>`).join("");
  const cards = $$(".card", grid);

  /* ---------- Filters: search, field, platform ---------- */
  let fNiche = "all", fPlat = "all", q = "";
  try { const s = JSON.parse(localStorage.getItem("pf-filter") || "{}"); fNiche = s.n || "all"; fPlat = s.p || "all"; } catch (e) {}
  const hay = new Map(LIST.map((p) => [p.id, [p.name, p.gloss, p.line, p.about, nicheLabel(p.niche), ...p.features, ...p.tech, ...p.stack.flat(), ...p.platforms].join(" ").toLowerCase()]));
  const match = (p, n = fNiche, pl = fPlat) => (n === "all" || p.niche === n) && (pl === "all" || p.platforms.includes(pl)) && (!q || q.split(/\s+/).every((t) => hay.get(p.id).includes(t)));
  const chips = $("#nicheChips"), seg = $("#platformSeg");
  const drawFilters = () => {
    const nCount = (id) => LIST.filter((p) => match(p, id)).length;
    chips.innerHTML = [{ id: "all", label: "All fields" }, ...NICHES].map((n) =>
      `<button class="chip" type="button" role="radio" aria-checked="${fNiche === n.id}" data-n="${n.id}" tabindex="${fNiche === n.id ? 0 : -1}" ${n.id !== "all" ? `style="--c:${NICHE_COLOR[n.id]}"` : ""}>${n.id !== "all" ? "<i></i>" : ""}${esc(n.label)} <b>${nCount(n.id)}</b></button>`).join("");
    seg.innerHTML = [["all", "All"], ["web", "Web"], ["mobile", "Mobile"]].map(([id, l]) =>
      `<button type="button" role="radio" aria-checked="${fPlat === id}" data-p="${id}" tabindex="${fPlat === id ? 0 : -1}">${l}</button>`).join("");
  };
  let entered = calm, showAll = false;
  const moreBtn = $("#more");
  const isDefault = () => fNiche === "all" && fPlat === "all" && !q;
  const limit = () => (matchMedia("(max-width: 640px)").matches ? 6 : 9);
  /* Hides cards that don't match, and in the default view keeps only the first few until "Show all" */
  const paint = () => {
    let shown = 0, total = 0;
    const cap = isDefault() && !showAll ? limit() : Infinity;
    cards.forEach((c) => { const ok = match(LIST.find((p) => p.id === c.dataset.id)); if (ok) total++; const vis = ok && total <= cap; c.hidden = !vis; if (vis) shown++; });
    $("#count").textContent = !isDefault() ? (total === 1 ? "1 project matches" : `${total} projects match`) : shown === LIST.length ? `Showing all ${LIST.length} projects` : `Showing ${shown} of ${LIST.length} projects`;
    $("#empty").hidden = total > 0;
    moreBtn.hidden = !isDefault();
    $("span", moreBtn).textContent = showAll ? "Show fewer" : `Show all ${LIST.length} projects`;
    moreBtn.setAttribute("aria-expanded", showAll);
  };
  const applyFilter = (animate) => {
    if (!entered) { entered = true; ScrollTrigger.getAll().filter((t) => t.vars.id === "cards").forEach((t) => t.kill()); G.set(cards, { opacity: 1, y: 0 }); }
    const state = animate && !calm ? Flip.getState(cards) : null;
    paint();
    try { localStorage.setItem("pf-filter", JSON.stringify({ n: fNiche, p: fPlat })); } catch (e) {}
    if (state) {
      Flip.from(state, {
        duration: 0.7, ease: "power3.inOut", absolute: true, scale: true, nested: true,
        onEnter: (els) => G.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }),
        onLeave: (els) => G.to(els, { opacity: 0, scale: 0.85, duration: 0.4, ease: "power2.in" }),
        onComplete: () => ScrollTrigger.refresh()
      });
    } else if (G) ScrollTrigger.refresh();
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
  let qTimer = 0;
  $("#q").addEventListener("input", (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => { q = e.target.value.trim().toLowerCase(); drawFilters(); applyFilter(true); }, 160); });
  $("#clearAll").addEventListener("click", () => { q = ""; $("#q").value = ""; fNiche = "all"; fPlat = "all"; drawFilters(); applyFilter(true); $("#q").focus(); });
  moreBtn.addEventListener("click", () => {
    showAll = !showAll; applyFilter(true);
    if (!showAll) { const t = $("#work"); if (lenis) lenis.scrollTo(t, { offset: -20 }); else t.scrollIntoView(); }
  });
  drawFilters();
  paint();

  /* ---------- Project sheet ---------- */
  const sheet = $("#sheet"), body = $("#sheetBody");
  body.setAttribute("data-lenis-prevent", "");
  let opener = null, closing = false, lenis = null;
  const mailto = (subject) => `mailto:${P.links.email}?subject=${encodeURIComponent(subject)}`;
  const check = icon('<path d="m5 12 5 5 9-10"/>', 'stroke-width="2.6"');
  const isPhone = () => matchMedia("(max-width: 640px)").matches;
  const fill = (p) => {
    const vis = LIST.filter((x) => match(x)), pool = vis.some((x) => x.id === p.id) ? vis : LIST;
    const i = pool.findIndex((x) => x.id === p.id), prev = pool[(i - 1 + pool.length) % pool.length], next = pool[(i + 1) % pool.length];
    sheet.style.setProperty("--c", NICHE_COLOR[p.niche]);
    body.innerHTML = `
      <div class="sheet-top">
        ${art(p)}
        <div class="sheet-bar">
          <button class="sheet-close" type="button" data-close>Close</button>
          <span class="sheet-steps">
            <button class="sheet-step" type="button" data-go="${prev.id}" aria-label="Previous project: ${esc(prev.name)}">${icon('<path d="M19 12H5M11 6l-6 6 6 6"/>')}</button>
            <button class="sheet-step" type="button" data-go="${next.id}" aria-label="Next project: ${esc(next.name)}">${arrowIcon}</button>
          </span>
        </div>
        <h2 id="sheetTitle">${esc(p.name)}</h2>
        ${p.gloss ? `<p class="gl">${esc(p.gloss)}</p>` : ""}
        <div class="card-foot">${tags(p)}<span class="tag tag-niche">${esc(nicheLabel(p.niche))}</span></div>
      </div>
      <div class="sheet-body">
        ${SHOTS.has(p.id) ? `<figure class="shot"><span class="shot-bar"><i></i><i></i><i></i></span>${shot(p, true)}<figcaption>A real screen from ${esc(p.name)}, running with its demo data.</figcaption></figure>` : ""}
        <div><p class="lead">${esc(p.line)}</p><p class="about-p">${esc(p.about)}</p></div>
        <div><h3>What it does</h3><ul class="feats">${p.features.map((f) => `<li><b>${check}</b><span>${esc(f)}</span></li>`).join("")}</ul></div>
        <div><h3>How it's built</h3><dl class="stk">${p.stack.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
        <div class="code-note">
          <p>The code is in a private repository. Ask me and I'll share it.</p>
          <a class="btn btn-main" href="${esc(mailto(`Code for ${p.name}`))}"><span>Ask for the code</span></a>
          <small>${esc(P.links.email)}</small>
        </div>
      </div>`;
    body.scrollTop = 0;
  };
  const revealSheet = () => {
    if (calm) return;
    G.from($$(".sheet-top h2, .sheet-top .gl, .sheet-top .card-foot, .sheet-body > *", body), { y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", delay: 0.15 });
    G.from($(".sheet-top svg.art", body), { rotation: -45, scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out", transformOrigin: "50% 50%" });
  };
  const openSheet = (id, from) => {
    const p = LIST.find((x) => x.id === id); if (!p) return;
    fill(p);
    if (!sheet.open) {
      opener = from || document.activeElement;
      sheet.showModal();
      if (lenis) lenis.stop();
      if (!calm) G.fromTo(sheet, isPhone() ? { yPercent: 100, xPercent: 0 } : { xPercent: 100, yPercent: 0 }, { xPercent: 0, yPercent: 0, duration: 0.8, ease: "expo.out" });
    }
    revealSheet();
    $("[data-close]", body).focus({ preventScroll: true });
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  };
  const closeSheet = () => {
    if (!sheet.open || closing) return;
    if (calm) return sheet.close();
    closing = true;
    G.to(sheet, { ...(isPhone() ? { yPercent: 100 } : { xPercent: 100 }), duration: 0.45, ease: "power3.in", onComplete: () => { closing = false; sheet.close(); } });
  };
  sheet.addEventListener("close", () => {
    if (lenis) lenis.start();
    if (LIST.some((p) => "#" + p.id === location.hash)) history.replaceState(null, "", location.pathname + location.search + "#work");
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) return closeSheet();
    if (e.target.closest("[data-close]")) return closeSheet();
    const go = e.target.closest("[data-go]"); if (go) openSheet(go.dataset.go);
  });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b && !sheet.contains(b)) openSheet(b.dataset.open, b); });

  /* ---------- Stack counts, derived from the projects ---------- */
  const LANGS = ["TypeScript", "Python", "Java", "PHP", "Dart"];
  const count = {};
  LIST.forEach((p) => new Set(p.tech).forEach((t) => (count[t] = (count[t] || 0) + 1)));
  $("#langs").innerHTML = LANGS.filter((l) => count[l]).sort((a, b) => count[b] - count[a]).map((l) => `<div class="lang"><b data-n="${count[l]}">${count[l]}</b><span>${l}</span></div>`).join("");
  const tools = Object.entries(count).filter(([t]) => !LANGS.includes(t)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  $("#tools").innerHTML = tools.map(([t, n]) => `<li class="tool"><span class="fill" style="--p:${(n / LIST.length * 100).toFixed(1)}%"></span><span>${esc(t)}</span><b aria-label="used in ${n} of ${LIST.length} projects">${n}</b></li>`).join("");

  /* ---------- Security ---------- */
  const GI = {
    sign: '<circle cx="7.5" cy="12" r="3.5"/><path d="M11 12h10v3M17 12v3"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    role: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    out: '<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3"/>',
    rate: '<path d="M3 18a9 9 0 1 1 18 0"/><path d="m12 18 4-6M3 21h18"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 20 20 4"/>'
  };
  const GUARDS = [
    { i: "sign", t: "Signed, short-lived codes", d: "Gym check-in QR codes are signed tokens that expire after 60 seconds, so a screenshot can't be reused. Ticket QR codes carry an HMAC signature, so forged ones are rejected before any lookup.", in: ["nadi", "tadhkira"] },
    { i: "lock", t: "No double booking, no overselling", d: "Races are settled in the database: row locks inside one transaction for seats, Postgres advisory locks for salon slots, atomic job acceptance for drivers, and a test with four bookings fighting for the last seats.", in: ["tadhkira", "lamsa", "wasla", "rihla"] },
    { i: "role", t: "Role checks on the server", d: "Routes check the session and the role before touching data, and multi-tenant workspaces are tested so one business can't reach another's data.", in: ["fatoura", "sanad", "sakan", "gestia"] },
    { i: "out", t: "Safe output", d: "Chat messages are rendered as text, never raw HTML. CSV exports escape their cells so spreadsheet apps don't run them as formulas.", in: ["majlis", "mizan", "rihla", "tadhkira"] },
    { i: "rate", t: "Limits against abuse", d: "Rate limiting against login brute force, a per-user message limit through Redis, helmet security headers and a fixed CORS allow-list.", in: ["gestia", "majlis", "tarik"] },
    { i: "eye", t: "Less personal data on show", d: "Salaries hidden from regular employees, seller phone numbers only for signed-in people, lab reports shared with a doctor for a limited time, and session tokens kept in httpOnly cookies.", in: ["gestia", "tomobil", "labora", "maktaba"] }
  ];
  const chev = icon('<path d="m6 9 6 6 6-6"/>', 'class="chev"');
  $("#guards").innerHTML = GUARDS.map((g, i) => `<details class="guard" name="guards"${i === 0 ? " open" : ""}><summary><span class="ic">${icon(GI[g.i])}</span><h3 data-text="${esc(g.t)}">${esc(g.t)}</h3>${chev}</summary>
    <div class="gbody"><p>${esc(g.d)}</p>
    <div class="in">${g.in.map((id) => `<button type="button" data-open="${id}">See ${esc(LIST.find((p) => p.id === id).name)}</button>`).join("")}</div></div></details>`).join("");
  $("#learning").innerHTML = `<h3>What I'm learning now</h3>` + (P.learning.length
    ? `<ul>${P.learning.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
    : `<span class="todo">Topics to add</span>`);
  const TERM = [
    ["cmd", "whoami"], ["out", "mohamed, computer science student at ESI Algiers"],
    ["cmd", "cat focus.txt"], ["out", "learning cybersecurity in depth"],
    ["cmd", "./practice --on my-own-projects"], ["ok", "6 protections built in, listed here"]
  ];
  const termBody = $("#termBody");
  const termLine = ([k, t]) => k === "cmd" ? `<span class="pr">$</span> ${esc(t)}\n` : k === "ok" ? `<span class="ok">✓</span> ${esc(t)}\n` : `${esc(t)}\n`;
  const caret = `<span class="caret"></span>`;
  termBody.innerHTML = TERM.map(termLine).join("") + `<span class="pr">$</span> ${caret}`;
  const typeTerm = () => {
    let done = "", li = 0, ci = 0;
    const step = () => {
      if (li >= TERM.length) { termBody.innerHTML = done + `<span class="pr">$</span> ${caret}`; return; }
      const [k, t] = TERM[li];
      if (k !== "cmd") { done += termLine(TERM[li]); li++; termBody.innerHTML = done + caret; return setTimeout(step, 380); }
      ci++;
      termBody.innerHTML = done + `<span class="pr">$</span> ${esc(t.slice(0, ci))}${caret}`;
      if (ci >= t.length) { done += termLine(TERM[li]); li++; ci = 0; return setTimeout(step, 260); }
      setTimeout(step, 34 + Math.random() * 50);
    };
    step();
  };

  /* ---------- Links ---------- */
  const L = P.links;
  const SI = {
    ig: '<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm5.3-3.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"/>',
    gh: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.46-1.1-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
    in: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3zM9.75 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-3.88z"/>'
  };
  const goIcon = '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  const linkItem = (href, label, svg) => href
    ? `<li><a href="${esc(href)}" target="_blank" rel="noopener">${svg ? `<svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>` : ""}<span>${esc(label)}</span>${goIcon}</a></li>`
    : `<li><span class="todo">${esc(label)} link to add</span></li>`;
  $("#emailRow").innerHTML = `<a class="email" href="mailto:${esc(L.email)}">${esc(L.email)}</a>
    <button class="copy magnetic" type="button" id="copyEmail">${icon('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>')}<span>Copy email</span></button>`;
  $("#contactLinks").innerHTML = linkItem(L.linkedin, `LinkedIn: ${L.linkedinName}`, SI.in) + linkItem(L.instagram, "Instagram @sifi.ih", SI.ig) + linkItem(L.tiktok, "TikTok") + linkItem(L.github, "GitHub @mohamedsifi472-art", SI.gh);
  const toast = $("#toast"); let toastT = 0;
  const say = (t) => { toast.textContent = t; toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 2200); };
  $("#copyEmail").addEventListener("click", () => {
    try {
      navigator.clipboard.writeText(L.email).then(() => say("Email copied"), () => say(`Copy failed. The email is ${L.email}`));
    } catch (e) { say(`Copy failed. The email is ${L.email}`); }
  });
  $("#year").textContent = new Date().getFullYear();

  /* Markdown export from the viewer gets every project, whatever the filter. */
  addEventListener("claude:export", (e) => e.detail?.setRows?.("#grid", LIST.map((p) => ({
    Project: p.name, Field: nicheLabel(p.niche), Platform: p.platforms.join(", "), Summary: p.line, Features: p.features.join("; "), Stack: p.stack.map(([k, v]) => `${k}: ${v}`).join("; ")
  }))));

  /* ---------- Menu ---------- */
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", open);
    if (open) {
      menu.hidden = false; if (lenis) lenis.stop();
      if (!calm) {
        G.fromTo(menu, { clipPath: "circle(0% at calc(100% - 40px) 38px)" }, { clipPath: "circle(150% at calc(100% - 40px) 38px)", duration: 0.8, ease: "expo.inOut" });
        G.fromTo($$("a span", menu), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: "expo.out", delay: 0.25 });
      }
    } else {
      if (lenis) lenis.start();
      if (calm) { menu.hidden = true; return; }
      G.to(menu, { clipPath: "circle(0% at calc(100% - 40px) 38px)", duration: 0.55, ease: "expo.inOut", onComplete: () => { menu.hidden = true; } });
    }
  };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  /* ---------- Nav state: active link ---------- */
  const nav = $("#nav");
  const navLinks = $$(".nav-links a");
  const tracked = ["about", "skills", "work", "security", "contact"].map((id) => $("#" + id));
  const navState = () => {
    const mid = innerHeight * 0.4;
    const cur = tracked.find((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
    navLinks.forEach((a) => a.classList.toggle("active", !!cur && a.getAttribute("href") === "#" + cur.id));
  };

  /* ---------- Everything that moves ---------- */
  const loader = $("#loader");

  if (calm) {
    loader.remove();
    addEventListener("scroll", navState, { passive: true }); navState();
    if (window.BG) BG.run(false);
  } else {
    /* Smooth scroll */
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      G.ticker.add((t) => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || !lenis) return;
      const id = a.getAttribute("href"); const t = id === "#top" ? 0 : $(id);
      if (t === null) return;
      e.preventDefault();
      lenis.scrollTo(t, { offset: id === "#top" ? 0 : -20, duration: 1.4 });
      if (id !== "#top" && t.focus) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    });

    /* Loader, then the hero entrance */
    const heroChars = new SplitText("#heroName .line", { type: "chars", charsClass: "char" }).chars;
    G.set(heroChars, { yPercent: 115, rotateX: -70, transformOrigin: "50% 100%" });
    G.set([".hello", ".role", ".lede", ".hero-cta > *", ".scroll-hint", ".nav"], { opacity: 0, y: 24 });
    G.set(".avatar-img", { scale: 0.6, clipPath: "circle(0% at 50% 50%)" });
    G.set(".avatar-orbit", { opacity: 0, rotation: -90, scale: 0.8 });
    G.set(".avatar-cap", { opacity: 0, y: 16 });
    const star = $("#loaderStar"), len = star.getTotalLength();
    G.set(star, { strokeDasharray: len, strokeDashoffset: len });
    const num = $("#loaderNum"), cnt = { v: 0 };
    const intro = G.timeline({ paused: true, defaults: { ease: "expo.out" } })
      .to(heroChars, { yPercent: 0, rotateX: 0, duration: 1.4, stagger: 0.04 })
      .to(".avatar-img", { clipPath: "circle(50% at 50% 50%)", duration: 1.4, ease: "expo.inOut" }, 0.1)
      .to(".avatar-img", { scale: 1, duration: 1.8 }, 0.2)
      .to(".avatar-orbit", { opacity: 1, rotation: 0, scale: 1, duration: 1.8 }, 0.5)
      .to(".avatar-cap", { opacity: 1, y: 0, duration: 0.8 }, 1.1)
      .to([".nav", ".hello", ".role", ".lede", ".hero-cta > *", ".scroll-hint"], { opacity: 1, y: 0, duration: 1, stagger: 0.07 }, 0.5);
    G.timeline()
      .to(cnt, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => { num.textContent = Math.round(cnt.v); } })
      .to(star, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0)
      .to(star.parentNode, { rotation: 90, duration: 1.8, ease: "power2.inOut" }, 0)
      .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut", onStart: () => intro.play() }, "+=0.1")
      .add(() => loader.remove());

    /* Role words scramble in turn */
    const roles = ["computer science student", "full-stack web and mobile builder", "content creator", "cybersecurity enthusiast"];
    let ri = 0;
    const roleWord = $("#roleWord");
    roleWord.parentNode.setAttribute("aria-label", "I'm a " + roles.join(", "));
    setInterval(() => {
      if (document.hidden) return;
      ri = (ri + 1) % roles.length;
      G.to(roleWord, { duration: 1.1, scrambleText: { text: roles[ri], chars: "abcdefghijklmnopqrstuvwxyz", speed: 0.6, revealDelay: 0.15 } });
    }, 3200);

    /* Hero scroll: name lifts, portrait drifts, background reacts */
    G.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true, onUpdate: (s) => BG.scroll(s.progress) } })
      .to("#heroName", { yPercent: -35, ease: "none" }, 0)
      .to(".avatar", { y: -60, ease: "none" }, 0)
      .to(".avatar-orbit", { rotation: 60, ease: "none" }, 0);
    G.to(".avatar-orbit .orb", { rotation: 360, svgOrigin: "0 0", duration: 14, ease: "none", repeat: -1 });
    let heroOn = true, contactOn = false;
    const bgSync = () => BG.run(heroOn || contactOn);
    ScrollTrigger.create({ trigger: "#hero", start: "top bottom", end: "bottom top", onToggle: (s) => { heroOn = s.isActive; bgSync(); } });
    ScrollTrigger.create({ trigger: "#contact", start: "top bottom", end: "bottom top", onToggle: (s) => { contactOn = s.isActive; bgSync(); } });
    bgSync();

    /* Marquees: loop forever, faster and reversed with the scroll */
    const loops = tracks.map((t) => G.fromTo(t, { xPercent: 0 }, { xPercent: -50, duration: 30, ease: "none", repeat: -1 }));
    let dir = 1;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (s) => {
        const v = s.getVelocity();
        if (Math.abs(v) > 30) dir = v > 0 ? 1 : -1;
        const boost = Math.min(Math.abs(v) / 250, 5);
        loops.forEach((l) => G.to(l, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true, onComplete: () => G.to(l, { timeScale: dir, duration: 1.2, overwrite: true }) }));
        navState();
      }
    });

    /* Nav: hides on the way down, back on the way up */
    const navShow = G.quickTo(nav, "y", { duration: 0.45, ease: "power3.out" });
    let lastY = 0;
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => {
      const y = s.scroll();
      if (menu.hidden) navShow(y > lastY && y > 300 ? -110 : 0);
      lastY = y;
    } });
    navState();

    /* Progress bar */
    G.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    /* Section titles rise letter by letter */
    $$("[data-split]").forEach((el) => {
      const s = new SplitText(el, { type: "lines,words,chars", mask: "lines", linesClass: "line-mask" });
      G.from(s.chars, { yPercent: 110, duration: 1.1, stagger: 0.025, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    $$(".sec-lede, .muted, .sec-note, .contact-lede").forEach((el) => G.from(el, { y: 30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));

    /* About: the statement lights up word by word */
    G.to("#statement .w", { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#statement", start: "top 78%", end: "bottom 45%", scrub: 0.6 } });
    G.from(".fact", { y: 60, opacity: 0, duration: 1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: "#facts", start: "top 85%" } });

    /* Projects: cards arrive in batches */
    G.from(".toolbar", { y: 30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".toolbar", start: "top 90%" } });
    G.set(cards, { opacity: 0, y: 70 });
    ScrollTrigger.batch(cards, {
      id: "cards", start: "top 92%", once: true,
      onEnter: (b) => G.to(b, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "expo.out", overwrite: true })
    });

    /* Stack: counters and bars */
    $$("#langs b").forEach((b) => {
      const o = { v: 0 }, n = +b.dataset.n;
      b.textContent = "0";
      G.to(o, { v: n, duration: 1.6, ease: "power3.out", onUpdate: () => { b.textContent = Math.round(o.v); }, scrollTrigger: { trigger: "#langs", start: "top 85%" } });
    });
    G.from(".lang", { y: 50, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: "#langs", start: "top 85%" } });
    G.from("#tools .fill", { scaleX: 0, duration: 1.3, stagger: 0.03, ease: "expo.out", scrollTrigger: { trigger: "#tools", start: "top 88%" } });
    G.from("#tools .tool", { y: 20, opacity: 0, duration: 0.8, stagger: 0.02, ease: "expo.out", scrollTrigger: { trigger: "#tools", start: "top 88%" } });

    /* Security: terminal types, protections slide in with scrambled titles */
    termBody.innerHTML = caret;
    ScrollTrigger.create({ trigger: "#term", start: "top 80%", once: true, onEnter: typeTerm });
    ScrollTrigger.batch(".guard", {
      start: "top 88%", once: true,
      onEnter: (b) => {
        G.from(b, { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" });
        b.forEach((g, i) => { const h = $("h3", g); G.to(h, { delay: 0.1 + i * 0.1, duration: 1.2, scrambleText: { text: h.dataset.text, chars: "01<>/{}#$", speed: 0.5 } }); });
      }
    });

    /* Security cards: opening one slides its body open */
    $$(".guard").forEach((d) => d.addEventListener("toggle", () => { if (d.open) G.from($(".gbody", d), { height: 0, opacity: 0, duration: 0.5, ease: "power3.out", clearProps: "height,opacity", onComplete: () => ScrollTrigger.refresh() }); }));

    /* Contact: the big title */
    const cChars = new SplitText(".contact-title .line", { type: "chars", charsClass: "char" }).chars;
    G.from(cChars, { yPercent: 115, rotateX: -60, duration: 1.3, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: ".contact-title", start: "top 80%" } });
    G.from(["#emailRow > *", ".find"], { y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: "#emailRow", start: "top 92%" } });

    /* Pointer-only extras: cursor, magnetic buttons, card tilt and spotlight */
    if (fine) {
      root.classList.add("has-cursor");
      const cur = $("#cursor"), ring = $(".cursor-ring"), dot = $(".cursor-dot"), label = $("#cursorLabel");
      const rx = G.quickTo(ring, "x", { duration: 0.5, ease: "power3" }), ry = G.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
      const dx = G.quickTo(dot, "x", { duration: 0.08 }), dy = G.quickTo(dot, "y", { duration: 0.08 });
      addEventListener("pointermove", (e) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); }, { passive: true });
      document.addEventListener("pointerover", (e) => {
        const card = e.target.closest(".card-btn");
        const link = e.target.closest("a, button, input, [role=radio]");
        cur.classList.toggle("is-card", !!card);
        cur.classList.toggle("is-link", !card && !!link);
        label.textContent = card ? "Open" : "";
      });
      document.addEventListener("pointerleave", () => G.to(cur, { opacity: 0, duration: 0.2 }));
      document.addEventListener("pointerenter", () => G.to(cur, { opacity: 1, duration: 0.2 }));

      $$(".magnetic").forEach((el) => {
        const mx = G.quickTo(el, "x", { duration: 0.6, ease: "power3" }), my = G.quickTo(el, "y", { duration: 0.6, ease: "power3" });
        el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.3); my((e.clientY - r.top - r.height / 2) * 0.4); });
        el.addEventListener("pointerleave", () => { G.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }); });
      });

      $$(".card-btn").forEach((b) => {
        b.addEventListener("pointermove", (e) => {
          const r = b.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          b.style.setProperty("--mx", px * 100 + "%"); b.style.setProperty("--my", py * 100 + "%");
          G.to(b, { rotateY: (px - 0.5) * 10, rotateX: (0.5 - py) * 8, duration: 0.5, ease: "power3.out", transformPerspective: 900 });
        });
        b.addEventListener("pointerleave", () => G.to(b, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" }));
      });
    }

    addEventListener("load", () => ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  /* Opening a project straight from its link: #tawla */
  const fromHash = () => { const id = location.hash.slice(1); if (LIST.some((p) => p.id === id)) openSheet(id, $(`[data-open="${id}"]`)); };
  addEventListener("hashchange", fromHash);
  setTimeout(fromHash, calm ? 0 : 1900);
}

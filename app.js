/* Ramesh × WorkIndia: live prototype.
   Real UI (no screenshots): every screen is HTML rendered from state, with native-feel transitions. */
(() => {
  "use strict";

  // ---------- Icons (Feather, same family as the Figma icon set) ----------
  const P = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    pkg: '<path d="m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    msg: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  };
  const ic = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n]}</svg>`;
  const playIc = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const pauseIc = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';

  // ---------- People ----------
  const PEOPLE = {
    ravi: { name: "Ravi K.", img: "ravi", km: "2.1 km", fit: "Fit 5/5 · Join: High · ₹17k ok", ex: "Parcel · Delhivery 1 yr  ✓" },
    imran: { name: "Imran S.", img: "imran", km: "3.4 km", fit: "Fit 4/5 · Join: High · ₹16k ok", ex: "Food · Swiggy 2 yrs  ~" },
    arjun: { name: "Arjun P.", img: "arjun", km: "1.2 km", fit: "Fit 4/5 · Join: Medium · ₹17k ok", ex: "Bike taxi · Rapido 6 mths  ~" },
    vikas: { name: "Vikas R.", mono: "VK", km: "2.6 km", fit: "Fit 4/5 · Join: Medium · ₹22k ask", ex: "Parcel · Shadowfax 1 yr  ✓" },
    deepak: { name: "Deepak M.", mono: "DM", km: "0.9 km", fit: "Fit 4/5 · Join: Medium · ₹16k ok", ex: "AI put in Maybe · no parcel exp." },
    sameer: { name: "Sameer P.", mono: "SP", km: "1.8 km", fit: "Fit 4/5 · Join: Medium · ₹17k ok", ex: "Parcel · Dunzo 8 mths  ✓" },
    rahul: { name: "Rahul T.", mono: "RT", km: "2.8 km", fit: "Fit 4/5 · Join: Medium · ₹17k ok", ex: "AI put in Maybe · 2.8 km" },
  };
  const av = (id, cls = "", shared = "") => {
    const p = PEOPLE[id];
    const sh = shared ? ` data-shared="${shared}"` : "";
    return p.img ? `<img class="av ${cls}" src="img/${p.img}.jpg" alt=""${sh}>` : `<span class="mono round ${cls}"${sh}>${p.mono}</span>`;
  };

  // ---------- State ----------
  const fresh = () => ({
    role: "", area: "Bangalore · Koramangala", phone: "", verified: false,
    type: "", count: 0, petrol: null, needBy: "10 days", paySet: false, assist: "full", meet: "Trial ride", updates: "WhatsApp", wa: true,
    picks: new Set(["ravi", "imran", "arjun", "vikas", "deepak", "sameer"]), mine: new Set(["ravi", "imran", "deepak", "vikas"]),
    trial: ["ravi", "imran", "arjun", "vikas", "deepak", "sameer"], slot: "Tomorrow 5 PM", trialPay: false,
    filter: "All 57", showMore: false, rahul: null, offered: false, sameerCame: null, replaced: false, day: 1, compare: "imran",
  });
  let S = fresh();

  // ---------- Shell refs ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const phone = $("#phone"), stack = $("#stack"), statusEl = $("#status"), timeEl = $("#time");
  let scale = 1;
  let cur = null;          // { key, el, cleanup[] }
  let hist = [];           // [{ key, t }]

  // ---------- Small helpers ----------
  const timers = () => cur.cleanup;
  const later = (fn, ms) => { const id = setTimeout(fn, ms); cur.cleanup.push(() => clearTimeout(id)); return id; };
  const every = (fn, ms) => { const id = setInterval(fn, ms); cur.cleanup.push(() => clearInterval(id)); return id; };
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("on"), 2000);
  }
  function banner({ app = "WhatsApp", color = "#25d366", icon = "msg", time = "now", title, body, to, t = "up" }) {
    $$(".banner", phone).forEach(n => n.remove());
    const b = document.createElement("button");
    b.className = "banner";
    b.innerHTML = `<span class="ic" style="background:${color}">${ic(icon)}</span><span style="flex:1;min-width:0"><span class="meta"><span>${app}</span><span>${time}</span></span><span class="bt">${title}</span><span class="bs">${body}</span></span>`;
    phone.appendChild(b);
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add("on")));
    const owner = cur;
    const kill = () => { b.classList.remove("on"); setTimeout(() => b.remove(), 500); };
    b.onclick = () => { kill(); go(to, { t }); };
    owner.cleanup.push(kill);
    let y0 = null;
    b.addEventListener("pointerdown", e => { y0 = e.clientY; });
    b.addEventListener("pointerup", e => { if (y0 !== null && y0 - e.clientY > 20) { e.stopPropagation(); kill(); } y0 = null; });
  }
  function sheet(html, onMount) {
    const back = document.createElement("div"); back.className = "sheet-back";
    const sh = document.createElement("div"); sh.className = "sheet"; sh.innerHTML = `<div class="grab"></div>${html}`;
    phone.append(back, sh);
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add("on"); sh.classList.add("on"); }));
    const close = () => { back.classList.remove("on"); sh.classList.remove("on"); setTimeout(() => { back.remove(); sh.remove(); }, 450); };
    back.onclick = close;
    cur.cleanup.push(() => { back.remove(); sh.remove(); });
    onMount && onMount(sh, close);
    return close;
  }
  function countUp(el, to, ms = 900) {
    const from = +el.textContent || 0, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function typeInto(el, text, ms, done) {
    let i = 0; el.classList.add("caret");
    const id = setInterval(() => { i++; el.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(id); el.classList.remove("caret"); done && done(); } }, ms);
    cur.cleanup.push(() => clearInterval(id));
  }
  const jobLine = () => `${S.role || "Delivery"} · ${S.area}`;
  const jobCard = sub => `<div class="jobcard">${ic("check")}<div style="flex:1"><div class="t">${jobLine()}</div><div class="s">${sub}</div></div><button class="link t12" data-act="editJob">Edit</button></div>`;
  const head = (title, backBtn = true, right = "") => `<div class="head">${backBtn ? `<button class="back" data-act="back" aria-label="Back">${ic("back")}</button>` : ""}<div class="h2">${title}</div>${right}</div>`;
  const tabbar = on => `<nav class="tabbar">${[["home", "Home", "home"], ["brief", "Jobs", "jobs"], ["users", "Candidates", "cands"], ["truck", "Team", "team"]]
    .map(([i, l, a]) => `<button data-act="tab-${a}" class="${on === a ? "on" : ""}">${ic(i)}${l}</button>`).join("")}</nav>`;
  const tabActs = {
    "tab-home": () => go(S.day > 1 ? "06" : "05b", { t: "fade" }),
    "tab-jobs": () => toast("1 active job · Delivery Executive"),
    "tab-cands": () => go("17", { t: "fade" }),
    "tab-team": () => go("10", { t: "fade" }),
  };

  // ---------- Screens ----------
  const SCREENS = {};

  // 00a · Landing
  SCREENS["00a"] = {
    title: "Landing", time: "10:20", grey: true,
    render: () => `
      <div class="appbar"><span class="logo">WorkIndia</span><button class="iconbtn" data-act="menu" aria-label="Menu">${ic("menu")}</button></div>
      <div class="scroll"><div class="pad" style="padding-top:18px;text-align:center">
        <span class="tag red" style="height:30px;padding:0 12px;font-size:12px;gap:6px;border:1px solid #f5c2bd">${ic("users", 'style="width:16px;height:16px"')} 30L+ Candidates actively looking for jobs</span>
        <h1 style="font-size:24px;font-weight:500;line-height:1.25;margin:14px 8px 10px">Get Candidate Calls in 12 hours</h1>
        <p class="t14" style="margin-bottom:22px">We'll find active candidates in your city</p>
        <div class="card" style="padding:14px;text-align:left;border-color:#e6e8ec">
          <div class="card" style="padding:14px 14px 16px;border-color:#e6e8ec">
            <div class="t13 mid" style="margin-bottom:8px">Tell us who you're hiring</div>
            <div class="field" data-shared="search">${ic("search")}<input data-act="openSearch" readonly placeholder="e.g. Delivery Executive" aria-label="Role"><button class="micbtn" data-act="voice" aria-label="Speak">${ic("mic")}</button></div>
            <div class="t13 mid" style="margin:14px 0 8px">City</div>
            <div class="field">${ic("search")}<input placeholder="e.g. Bangalore, Mysuru" value="" aria-label="City"></div>
            <button class="btn primary" style="margin-top:12px" data-act="start">Start Hiring Now</button>
          </div>
          <p class="t13" style="text-align:center;margin-top:14px">Already a User? <button class="link" data-act="login">Login Here</button></p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0 24px;text-align:left">
          ${[["users", "4Cr+", "Candidates"], ["brief", "45L+", "Employers"], ["clock", "48 Hr", "Avg hiring time"]].map(([i, a, b]) => `
          <div style="display:flex;gap:8px;align-items:center"><span style="width:28px;height:28px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--indigo)">${ic(i, 'style="width:16px;height:16px"')}</span>
          <span><b class="t14 b" style="display:block">${a}</b><span class="t11 mid" style="white-space:nowrap">${b}</span></span></div>`).join("")}
        </div>
      </div></div>`,
    acts: {
      openSearch: () => go("00b", { t: "morph" }),
      start: () => go("00b", { t: "morph" }),
      voice: () => voiceSheet(),
      menu: () => toast("Menu · Language: English"),
      login: () => toast("Login · returning employers skip to 02"),
    },
  };

  function voiceSheet() {
    const said = "Need 3 delivery boys in Koramangala, with bike, fifteen to eighteen thousand";
    sheet(`
      <div style="display:flex;justify-content:space-between;align-items:center"><b class="t14 b" id="vsTitle">Listening…</b><span class="tag" style="border:1px solid var(--line)">English · auto</span></div>
      <p class="t14" style="margin:14px 0 6px;min-height:60px;line-height:1.45">"<span id="vsText"></span>"</p>
      <div class="wave" id="vsWave">${"<i></i>".repeat(18)}</div>
      <button class="mic-big live" style="width:72px;height:72px;margin:14px auto 6px" id="vsMic"><span class="ring"></span><span class="ring"></span>${ic("mic", 'style="width:28px;height:28px"')}</button>
      <p class="t12 mid" style="text-align:center" id="vsHint">Tap to finish</p>
      <div id="vsConfirm"></div>`, (sh, close) => {
      const bars = $$("#vsWave i", sh);
      const w = setInterval(() => bars.forEach(b => (b.style.height = 6 + Math.random() * 26 + "px")), 120);
      cur.cleanup.push(() => clearInterval(w));
      const finish = () => {
        clearInterval(w); bars.forEach(b => (b.style.height = "6px"));
        $("#vsMic", sh).classList.remove("live"); $("#vsTitle", sh).textContent = "Here's what I got"; $("#vsHint", sh).textContent = "";
        S.role = "Delivery"; S.type = "Parcel"; S.count = 3;
        $("#vsConfirm", sh).innerHTML = `
          <div class="card rows fade-up" style="margin-top:8px">${[["Role", "Delivery Executive · Parcel"], ["Openings", "3"], ["Area", "Koramangala"], ["Pay", "₹15,000 – 18,000 / month"], ["Must have", "Own bike + licence"]]
            .map(([k, v]) => `<div class="row" style="padding:8px 12px"><span style="color:var(--green);width:14px">✓</span><span class="t12 mid" style="width:74px">${k}</span><span class="t13 grow">${v}</span></div>`).join("")}</div>
          <button class="btn primary fade-up" style="margin-top:14px" data-v="ok">Looks right, continue</button>`;
        $("[data-v=ok]", sh).onclick = () => { close(); setTimeout(() => go("01", { t: "push" }), 120); };
      };
      typeInto($("#vsText", sh), said, 45, () => later(finish, 500));
      $("#vsMic", sh).onclick = finish;
    });
  }

  // 00b · Type-ahead
  const ROLES = [["truck", "Delivery", "Parcel · Food · Grocery · Shop"], ["truck", "Driver", "Personal · Commercial"], ["home", "Housekeeping", "Home · Office · Hotel"], ["brief", "Field Sales", "Retail · B2B"], ["shield", "Security", "Guards · Supervisors"]];
  SCREENS["00b"] = {
    title: "Type-ahead + AI", time: "10:21", grey: true,
    render: () => `
      <div class="appbar"><span class="logo">WorkIndia</span><button class="iconbtn" data-act="menu">${ic("menu")}</button></div>
      <div class="scroll"><div class="pad" style="padding-top:16px">
        <h1 style="font-size:20px;font-weight:500;text-align:center;margin-bottom:14px">Who are you hiring?</h1>
        <div class="card" style="padding:14px">
          <div class="t13 mid" style="margin-bottom:8px">Tell us who you're hiring</div>
          <div class="field" data-shared="search">${ic("search", 'style="color:var(--indigo)"')}<input id="q" placeholder="Search or describe a role" autocomplete="off" aria-label="Role" value="${S.role}"><button class="micbtn" data-act="voice">${ic("mic")}</button></div>
          <div class="card" style="margin-top:6px;padding:4px 0" id="sugg"></div>
          <div class="t13 mid" style="margin:14px 0 8px">City</div>
          <div class="field">${ic("pin")}<input value="${S.area}" aria-label="City" style="font-weight:500"></div>
          <button class="btn primary" style="margin-top:12px" data-act="start" id="startBtn">Start Hiring Now</button>
        </div>
      </div></div>`,
    mount(el) {
      const q = $("#q", el), sugg = $("#sugg", el);
      const draw = () => {
        const v = q.value.trim().toLowerCase();
        const list = ROLES.filter(r => !v || (r[1] + " " + r[2]).toLowerCase().includes(v) || v.includes(r[1].toLowerCase().slice(0, 4)));
        sugg.innerHTML = `<div class="label" style="margin:8px 13px 4px">${v ? "Matching roles" : "Popular roles"}</div>` +
          list.map(r => `<button class="row" style="width:100%;text-align:left;padding:7px 13px${S.role === r[1] ? ";background:var(--indigo-l)" : ""}" data-act="pick" data-r="${r[1]}">
            <span class="mono" style="background:${S.role === r[1] ? "#fff" : "#f0f1f4"};color:var(--indigo)">${ic(r[0], 'style="width:16px;height:16px"')}</span>
            <span class="grow"><span class="title" style="font-size:14px">${r[1]}</span><span class="sub" style="display:block">${r[2]}</span></span>
            ${S.role === r[1] ? `<span style="color:var(--indigo)">${ic("check", 'style="width:18px;height:18px"')}</span>` : ""}</button>`).join("") +
          `<button class="row" style="width:calc(100% - 12px);margin:6px;text-align:left;border:1px solid var(--indigo);border-radius:2px" data-act="describe">
            <span class="mono round" style="background:var(--indigo);color:#fff">${ic("zap", 'style="width:16px;height:16px"')}</span>
            <span class="grow"><span class="title link" style="font-size:14px">Describe in your own words</span><span class="sub" style="display:block">${v && !list.length ? `"${q.value}"` : '"Need 3 delivery boys with bike in Koramangala"'}</span></span></button>`;
      };
      q.addEventListener("input", draw);
      q.addEventListener("keydown", e => { if (e.key === "Enter") { const first = $("[data-act=pick]", sugg); if (first) first.click(); } });
      draw();
      later(() => q.focus({ preventScroll: true }), 420);
      this.draw = draw;
    },
    acts: {
      pick(b) { S.role = b.dataset.r; $("#q", cur.el).value = S.role; SCREENS["00b"].draw(); },
      describe: () => voiceSheet(),
      voice: () => voiceSheet(),
      menu: () => toast("Menu · Language: English"),
      start() {
        if (!S.role) { const f = $("#q", cur.el).closest(".field"); f.classList.remove("err"); void f.offsetWidth; f.classList.add("err"); toast("Pick a role, or describe it"); return; }
        go("01");
      },
    },
  };

  // 01 · Verify number
  SCREENS["01"] = {
    title: "Verify number", time: "10:22",
    render: () => `
      <div class="scroll">${jobCard("From your search · Step 1 of 2")}
      <div class="pad">
        <h1 class="h2" style="margin-top:20px">Verify your number to post</h1>
        <p class="t14 mid" style="margin-top:8px">Candidates and updates come to this number on WhatsApp.</p>
        <div class="field" style="margin-top:20px"><span class="pre">+91</span><span style="width:1px;height:22px;background:var(--line)"></span><input id="ph" inputmode="numeric" maxlength="10" placeholder="Mobile number" value="${S.phone}" aria-label="Mobile number"></div>
        <button class="btn primary" style="margin-top:12px" data-act="otp" id="otpBtn" ${S.phone.length === 10 ? "" : "disabled"}>Get OTP</button>
        <p class="t12 mid" style="margin-top:12px">Business details asked later, after you see candidates.</p>
        <div class="label">Hired on WorkIndia this week · Koramangala</div>
        <div class="card rows">${[["SG", "Shree Ganesh Couriers", "Hired 4 delivery riders", "2 days"], ["MK", "Mehta Kirana Stores", "Hired 2 delivery boys", "4 days"], ["QB", "QuickBite Cloud Kitchen", "Hired 3 riders, 1 cook", "6 days"]]
          .map(([m, t, s, d]) => `<div class="row"><span class="mono">${m}</span><span class="grow"><div class="title">${t}</div><div class="sub">${s}</div></span><span class="time">${d}</span></div>`).join("")}</div>
      </div></div>`,
    mount(el) {
      const ph = $("#ph", el), btn = $("#otpBtn", el);
      ph.addEventListener("input", () => { ph.value = ph.value.replace(/\D/g, "").slice(0, 10); S.phone = ph.value; btn.disabled = ph.value.length !== 10; });
      ph.addEventListener("keydown", e => { if (e.key === "Enter" && !btn.disabled) btn.click(); });
      if (!S.phone) later(() => ph.focus({ preventScroll: true }), 450);
    },
    acts: {
      editJob: () => back(),
      otp() {
        const n = S.phone;
        sheet(`<b class="h2" style="font-size:18px">Enter the code</b><p class="t13 mid" style="margin-top:6px">Sent by SMS to +91 ${n.slice(0, 5)} ${n.slice(5)}</p>
          <div class="otp">${"<span></span>".repeat(4)}</div><p class="t12 mid" style="text-align:center" id="otpMsg">Reading code from SMS…</p>`, (sh, close) => {
          const boxes = $$(".otp span", sh), code = "4821";
          code.split("").forEach((d, i) => later(() => { boxes[i].textContent = d; boxes[i].classList.add("on"); }, 500 + i * 220));
          later(() => { $("#otpMsg", sh).innerHTML = `<span style="color:var(--green)">✓ Verified</span>`; }, 1500);
          later(() => { S.verified = true; close(); setTimeout(() => go("02"), 150); }, 2100);
        });
      },
    },
  };

  // 02 · Tell us about the job
  SCREENS["02"] = {
    title: "Tell us about the job", time: "10:23",
    render: () => `
      <div class="scroll">${jobCard("Step 2 of 2 · only the details left")}
      <div class="pad">
        <h1 class="h2" style="margin-top:20px">Tell us about the job</h1>
        <p class="t14 mid" style="margin-top:8px">How many, pay, timing, must-haves. Say it in one go.</p>
        <div style="padding:26px 0 8px;text-align:center">
          <button class="mic-big" id="mic" aria-label="Hold to speak"><span class="ring"></span><span class="ring"></span>${ic("mic")}</button>
          <div class="t14 b" style="margin-top:14px" id="micLbl">Hold to speak</div>
        </div>
        <div class="card p" style="border-style:dashed;margin-top:8px"><div class="t12 mid">Example</div><p class="t14 mid" style="margin-top:6px;line-height:1.45" id="said">"3 riders with own bike, ₹15–18k a month, day shift, start next week"</p></div>
        <div class="label">Or tap · what will they deliver?</div>
        <div class="chips" data-group="type">${["Parcel", "Food", "Grocery", "Shop orders"].map(c => `<button class="chip ${S.type === c ? "on" : ""}" data-act="type" data-v="${c}">${c}</button>`).join("")}</div>
        <div class="label">How many?</div>
        <div class="chips">${[1, 2, 3, "5+"].map(c => `<button class="chip ${S.count == c ? "on" : ""}" style="min-width:40px" data-act="count" data-v="${c}">${c}</button>`).join("")}</div>
        <div style="height:20px"></div>
      </div></div>
      <div class="foot" id="foot02">
        <div class="field" style="height:46px"><input id="typed" placeholder="Type instead…" aria-label="Type the job"><button class="micbtn" data-act="send" aria-label="Send">${ic("chevR")}</button></div>
      </div>`,
    mount(el) {
      const mic = $("#mic", el), said = $("#said", el), lbl = $("#micLbl", el);
      const text = "3 riders with own bike, ₹15–18k a month, day shift, start next week";
      let id = null, i = 0, done = false;
      const start = e => {
        e.preventDefault(); if (done) return;
        mic.classList.add("live"); lbl.textContent = "Listening… release when done";
        said.classList.remove("mid"); said.style.color = "var(--ink)"; said.previousElementSibling.textContent = "You said";
        id = setInterval(() => { i = Math.min(text.length, i + 1); said.innerHTML = `"${text.slice(0, i)}<span class="tail">${text.slice(i, i + 14)}</span>"`; if (i >= text.length) stop(); }, 38);
        cur.cleanup.push(() => clearInterval(id));
      };
      const stop = () => {
        if (!id) return; clearInterval(id); id = null; mic.classList.remove("live");
        if (i < 18) { lbl.textContent = "Hold a little longer"; return; }
        done = true; said.textContent = `"${text}"`; lbl.innerHTML = `<span style="color:var(--green)">✓ Got it</span>`;
        S.type = "Parcel"; S.count = 3; this.sync(el);
        later(() => go("03"), 750);
      };
      mic.addEventListener("pointerdown", start);
      ["pointerup", "pointerleave", "pointercancel"].forEach(ev => mic.addEventListener(ev, stop));
      mic.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { start(e); later(stop, 2900); } });
      $("#typed", el).addEventListener("keydown", e => { if (e.key === "Enter") SCREENS["02"].acts.send(); });
    },
    sync(el) {
      $$("[data-act=type]", el).forEach(c => c.classList.toggle("on", c.dataset.v === S.type));
      $$("[data-act=count]", el).forEach(c => c.classList.toggle("on", c.dataset.v == S.count));
      const foot = $("#foot02", el);
      let go2 = $("#go03", foot);
      if (S.type && S.count && !go2) {
        foot.insertAdjacentHTML("afterbegin", `<button class="btn primary fade-up" id="go03" data-act="next" style="margin-bottom:10px">Continue · ${S.count} ${S.type.toLowerCase()} rider${S.count == 1 ? "" : "s"}</button>`);
      } else if (go2) go2.textContent = `Continue · ${S.count} ${S.type.toLowerCase()} rider${S.count == 1 ? "" : "s"}`;
    },
    acts: {
      editJob: () => back(),
      type(b) { S.type = b.dataset.v; SCREENS["02"].sync(cur.el); },
      count(b) { S.count = b.dataset.v; SCREENS["02"].sync(cur.el); },
      next: () => go("03"),
      send() { const v = $("#typed", cur.el).value.trim(); if (!v) { $("#typed", cur.el).focus(); return; } S.type = S.type || "Parcel"; S.count = S.count || (v.match(/\d+/) || [3])[0]; go("03"); },
    },
  };

  // 03 · AI job draft
  SCREENS["03"] = {
    title: "AI job draft", time: "10:25",
    render: () => {
      const n = S.count || 3;
      const items = [["✓", `Delivery partner · ${n} opening${n == 1 ? "" : "s"}`], ["✓", "Koramangala"], ["✓", "Own bike + driving licence"], ["✓", "₹15,000 – 18,000 / month"], ["~", "Day shift 9 AM – 7 PM", 1], ["~", "Age 18–40 · Kannada/Hindi", 1], ["~", "Aadhaar, DL, RC", 1]];
      return `${head("Your job post")}
      <div class="scroll"><div class="pad">
        <div class="label" style="margin-top:4px">AI understood</div>
        <div class="card p"><ul class="check-list">${items.map(([m, t, e], i) => `<li class="fade-up" style="animation-delay:${80 + i * 90}ms"><span class="mk ${m === "~" ? "t" : ""}">${m}</span>${t}${e ? `<button class="edit" data-act="edit">Edit</button>` : ""}</li>`).join("")}</ul></div>
        <div class="label">Just 2 more</div>
        <div class="card p">
          <div class="t14">Petrol allowance?</div>
          <div class="chips" style="margin-top:10px">${["Yes", "No"].map(v => `<button class="chip ${S.petrol === v ? "on" : ""}" data-act="petrol" data-v="${v}">${v}</button>`).join("")}</div>
          <div class="t14" style="margin-top:14px">Need them by?</div>
          <div class="chips" style="margin-top:10px">${["3 days", "1 week", "10 days"].map(v => `<button class="chip ${S.needBy === v ? "on" : ""}" data-act="need" data-v="${v}">${v}</button>`).join("")}</div>
        </div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="next" id="n03" ${S.petrol ? "" : "disabled"}>${S.petrol ? "Next" : "Answer 1 more to continue"}</button></div>`;
    },
    acts: {
      petrol(b) { S.petrol = b.dataset.v; $$("[data-act=petrol]", cur.el).forEach(c => c.classList.toggle("on", c === b)); const n = $("#n03", cur.el); n.disabled = false; n.textContent = "Next"; },
      need(b) { S.needBy = b.dataset.v; $$("[data-act=need]", cur.el).forEach(c => c.classList.toggle("on", c === b)); },
      edit: () => toast("Edit inline · AI guessed this"),
      next: () => go("04"),
    },
  };

  // 04 · Nudge
  SCREENS["04"] = {
    title: "Nudge + AI assist", time: "10:27",
    render: () => `${head("Before you post")}
      <div class="scroll"><div class="pad">
        <div class="card p" id="nudge" style="border-color:${S.paySet ? "#bfe3cd" : "#f3d9b5"};background:${S.paySet ? "var(--green-l)" : "#fffaf3"};margin-top:4px">${nudgeHTML()}</div>
        <div class="label">How should we hire for you?</div>
        ${[["full", "Full assist (recommended)", "AI calls, screens & books trial rides. You approve final hires."], ["self", "Send me candidates", "I'll call them myself."]]
          .map(([v, t, s]) => `<button class="radio ${S.assist === v ? "on" : ""}" data-act="assist" data-v="${v}"><span class="dot"></span><span><span class="t14 b" style="display:block">${t}</span><span class="t12 mid">${s}</span></span></button>`).join("")}
        <div class="label">Meet candidates by</div>
        <div class="chips">${["Trial ride", "Interview"].map(v => `<button class="chip ${S.meet === v ? "on" : ""}" data-act="meet" data-v="${v}">${v}</button>`).join("")}</div>
        <div class="label">Updates on</div>
        <div class="chips">${["WhatsApp", "App only"].map(v => `<button class="chip ${S.updates === v ? "on" : ""}" data-act="upd" data-v="${v}">${v}</button>`).join("")}</div>
        <div class="label">Similar jobs near you</div>
        <div class="card rows" style="margin-bottom:16px">
          <div class="row"><span class="grow"><div class="title">Parcel rider · HSR Layout</div><div class="sub">₹18,000 + petrol · 31 applied</div></span><span class="time">2 km</span></div>
          <div class="row"><span class="grow"><div class="title">Delivery boy · BTM Layout</div><div class="sub">₹15,000 · only 6 applied</div></span><span class="time">3 km</span></div>
        </div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="post" id="postBtn">Post job</button></div>`,
    acts: {
      setPay() { S.paySet = true; const n = $("#nudge", cur.el); n.style.background = "var(--green-l)"; n.style.borderColor = "#bfe3cd"; n.innerHTML = nudgeHTML(); n.classList.add("pop-in"); },
      keep: () => toast("Kept ₹15–18k · you can change it later"),
      assist(b) { S.assist = b.dataset.v; $$("[data-act=assist]", cur.el).forEach(c => c.classList.toggle("on", c === b)); },
      meet(b) { S.meet = b.dataset.v; $$("[data-act=meet]", cur.el).forEach(c => c.classList.toggle("on", c === b)); },
      upd(b) { S.updates = b.dataset.v; $$("[data-act=upd]", cur.el).forEach(c => c.classList.toggle("on", c === b)); },
      post(b) { b.innerHTML = `<span class="spin"></span>Posting…`; b.style.pointerEvents = "none"; later(() => go("05", { t: "fade" }), 900); },
    },
  };
  function nudgeHTML() {
    return S.paySet
      ? `<div class="t14 b" style="color:var(--green)">✓ Pay set to ₹17,000 – 18,000</div><p class="t13 mid" style="margin-top:6px">Matches what riders near you earn. Expect ~40% more applicants.</p>`
      : `<div class="t14 b">Riders near you earn ₹17–20k</div><p class="t13 mid" style="margin-top:6px;line-height:1.45">At ₹15k you may get ~40% fewer applicants. Petrol allowance doubles joinings.</p>
         <div class="row-btns" style="margin-top:12px"><button class="btn primary sm" data-act="setPay">Set ₹17–18k</button><button class="btn secondary sm" style="height:32px" data-act="keep">Keep</button></div>`;
  }

  // 05 · Job is live
  SCREENS["05"] = {
    title: "Job is live", time: "10:31",
    render: () => `
      <div class="scroll"><div class="pad" style="padding-top:16px">
        <div class="card" style="display:flex;gap:20px;align-items:center;padding:28px 14px">
          <div class="success pop-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
          <div><div class="h2 fade-up" style="animation-delay:.2s">Job posted</div>
            <div class="stack-av fade-up" style="margin:8px 0;animation-delay:.3s">${av("ravi")}${av("imran")}<span class="mono" style="background:var(--green-l);color:var(--green)">VS</span><span class="mono" style="background:var(--red-l);color:var(--red)">MD</span><span class="mono" style="background:var(--indigo-l);color:var(--indigo)">+19</span></div>
            <div class="t13 mid fade-up" style="animation-delay:.4s">Matching riders within 5 km</div></div>
        </div>
        <div class="card p" style="margin-top:12px"><div class="t14 b"><span id="m5">0</span> riders within 5 km match</div>
          <div class="seg" style="margin:12px 0" id="seg5"><i></i><i></i><i></i><i></i></div>
          <div class="t13 mid">AI is calling them now · First shortlist by 2 PM</div></div>
        <div class="card p" style="margin-top:12px;display:flex;gap:12px;align-items:flex-start"><div style="flex:1"><div class="t14 b">WhatsApp updates</div><div class="t13 mid" style="margin-top:6px">We message you only when you need to decide.</div></div><button class="toggle ${S.wa ? "on" : ""}" data-act="wa" aria-label="WhatsApp updates"></button></div>
        <div class="card row" style="margin-top:12px"><span class="mono">JOB</span><span class="grow"><div class="title">Delivery Executive · ${S.type || "Parcel"}</div><div class="sub">₹${S.paySet ? "17,000" : "15,000"}/mo · <span id="views">0</span> views · <span id="applied">0</span> applied</div></span><button class="link t13" data-act="editPost">Edit</button></div>
        <div class="label">Live activity</div>
        <div class="card rows" id="live5"></div>
        <div style="height:12px"></div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="progress">See hiring progress</button></div>`,
    mount(el) {
      countUp($("#m5", el), 23, 1200);
      later(() => $$("#seg5 i", el)[0].style.setProperty("--f", 1), 300);
      later(() => $$("#seg5 i", el)[1].style.setProperty("--f", .35), 1300);
      countUp($("#views", el), 142, 2600); countUp($("#applied", el), 9, 2600);
      const feed = [
        [`<span class="mono">DM</span>`, "Deepak M. didn't pick up", `<span style="color:var(--amber)">AI retries at 12:00</span>`, "10:39"],
        [av("imran"), "Imran S. applied", "Food 2 yrs · 0.8 km", "10:44"],
        [av("ravi"), "Ravi K. said yes on call", "Own bike · Parcel 1 yr · 2.1 km", "10:48"],
      ];
      const box = $("#live5", el);
      feed.forEach((f, i) => later(() => box.insertAdjacentHTML("afterbegin", `<div class="row live-in">${f[0]}<span class="grow"><div class="title">${f[1]}</div><div class="sub">${f[2]}</div></span><span class="time">${f[3]}</span></div>`), 700 + i * 1100));
    },
    acts: {
      wa(b) { S.wa = !S.wa; b.classList.toggle("on", S.wa); toast(S.wa ? "WhatsApp updates on" : "Updates in app only"); },
      editPost: () => toast("Edit job post"),
      progress: () => go("05b"),
    },
  };

  // 05b · Hiring home · Day 1
  SCREENS["05b"] = {
    title: "Hiring home · Day 1", time: "10:52",
    render: () => `
      <div class="head" style="padding-bottom:4px"><div class="h2" style="flex:1">3 Delivery Riders · by 31 Dec</div><span class="tag green">Day 1</span></div>
      <div class="scroll"><div class="pad">
        <div class="seg" style="margin:8px 0 10px"><i></i><i></i><i></i></div>
        <div class="t12 mid">0 of 3 hired · shortlist by 2 PM</div>
        <div class="label">Needs you (0)</div>
        <div class="card p"><div class="t14 b">Nothing needs you right now</div><div class="t13 mid" style="margin-top:6px">We'll WhatsApp you when the shortlist is ready (by 2 PM).</div></div>
        <div class="card p"><div class="t14 b">Petrol allowance not set</div><div class="t13 mid" style="margin-top:6px">Riders keep asking. Adding ₹2k lifts yes-rate ~25%.</div><button class="link t13" style="margin-top:8px" data-act="petrol">Add ₹2k petrol</button></div>
        <div class="label">AI is calling</div>
        <div class="card p"><div class="t14 b"><span id="c1">14</span> of 23 called · <span id="y1">6</span> said yes</div><div class="bar" style="margin:10px 0"><i id="cb" style="transform:scaleX(.6)"></i></div><div class="t13 mid">Next batch at 11:30 AM · 3 to retry</div></div>
        <div class="label">So far today</div>
        <div class="card stats"><div><b id="c2">14</b><span>Called</span></div><div><b id="y2">6</b><span>Said yes</span></div><div><b>0</b><span>Trials</span></div></div>
        <div class="label">Recent</div>
        <div class="card rows" id="rec">
          <div class="row">${av("imran")}<span class="grow"><div class="title">Imran S. said yes on call</div><div class="sub">Food 2 yrs · 0.8 km</div></span><span class="time">10:52</span></div>
          <div class="row"><span class="mono">DM</span><span class="grow"><div class="title">Deepak M. didn't pick up</div><div class="sub" style="color:var(--amber)">AI retries at 12:00</div></span><span class="time">10:39</span></div>
        </div>
        <div style="height:16px"></div>
      </div></div>${tabbar("home")}`,
    mount(el) {
      let c = 14, y = 6;
      every(() => {
        if (c >= 23) return;
        c++; if (Math.random() > .45) y++;
        ["#c1", "#c2"].forEach(s => ($(s, el).textContent = c)); ["#y1", "#y2"].forEach(s => ($(s, el).textContent = y));
        $("#cb", el).style.transform = `scaleX(${c / 23})`;
      }, 700);
      later(() => $("#rec", el).insertAdjacentHTML("afterbegin", `<div class="row live-in">${av("arjun")}<span class="grow"><div class="title">Arjun P. said yes on call</div><div class="sub">Bike taxi · Rapido 6 mths · 1.2 km</div></span><span class="time">11:20</span></div>`), 2200);
      later(() => { timeEl.textContent = "2:00"; banner({ app: "WHATSAPP", time: "2:00 PM", title: "WorkIndia - Hire Assistant", body: "Shortlist Ready: 6 riders are ready for your trial ride", to: "05c" }); }, 4200);
    },
    acts: { petrol: () => toast("Petrol allowance ₹2k added · riders notified"), ...tabActs, "tab-home": () => toast("You're on Home") },
  };

  // 05c · WhatsApp
  SCREENS["05c"] = {
    title: "WhatsApp · Hire Assistant", time: "2:00", wa: true,
    render: () => `
      <div class="wa-head"><button data-act="back" aria-label="Back" style="display:grid">${ic("chevL")}</button><span class="wa-logo">Wi</span>
        <span style="flex:1"><span class="t14 b" style="color:var(--wa-ink);font-size:15px">WorkIndia - Hire Assistant<span class="verified">${ic("check")}</span></span><span class="t12" style="display:block;color:var(--wa-mid)">Business account</span></span></div>
      <div class="scroll"><div class="msgs" id="msgs">
        <span class="day">Today</span>
        <div class="bubble"><div class="in"><div class="bt">Job is Live</div><p>Hello Ramesh,<br><br>Your <b>Delivery Executive job is live</b>. We are calling 23 riders near Koramangala. Your shortlist will be ready by 2 PM.</p>
          <div class="ft"><span>Team WorkIndia</span><span>10:31 AM</span></div></div>
          <button class="act" data-act="progress">${ic("ext")}See Hiring Progress</button></div>
      </div></div>
      <div class="wa-input">${ic("plus")}<span class="pill"></span>${ic("camera")}<span class="micc">${ic("mic")}</span></div>`,
    mount(el) {
      const box = $("#msgs", el);
      later(() => box.insertAdjacentHTML("beforeend", `<div class="typing live-in" id="typing"><i></i><i></i><i></i></div>`), 350);
      later(() => {
        $("#typing", el)?.remove();
        box.insertAdjacentHTML("beforeend", `<div class="bubble live-in"><div class="in"><div class="bt">Shortlist Ready</div>
          <p>Hello Ramesh,<br><br><b>6 riders are ready</b> for your trial ride:<br>•&nbsp; All have own bike + licence<br>•&nbsp; 4 with parcel experience<br>•&nbsp; 5 can come tomorrow, 5 PM</p>
          <div class="ft"><span>Team WorkIndia</span><span>2:00 PM</span></div></div>
          <button class="act" data-act="see">${ic("users")}See the 6 Riders</button>
          <button class="act" data-act="bookAll">${ic("check")}Book Trial for All 6</button>
          <button class="act" data-act="call">${ic("phone")}Call Us</button></div>`);
      }, 1500);
    },
    acts: {
      progress: () => go("05b", { t: "fade" }),
      see: () => go("17"),
      bookAll() { S.trial = [...S.picks]; go("19"); },
      call: () => toast("Calling WorkIndia support…"),
    },
  };

  // 17 · Candidates · Top picks
  const candCard = (id, on, opts = {}) => {
    const p = PEOPLE[id];
    return `<div class="cand ${on ? "" : "off"}" data-act="open" data-id="${id}" role="button" tabindex="0">
      ${av(id, "l", opts.shared ? "av-" + id : "")}
      <span class="grow"><span class="nm"><span ${opts.shared ? `data-shared="nm-${id}"` : ""}>${p.name}</span><span class="km">${p.km}</span></span>
        <div class="fit">${p.fit}</div><div class="ex">${p.ex}</div></span>
      <span class="side-c"><button class="cbox ${on ? "on" : ""}" data-act="tick" data-id="${id}" aria-label="Select ${p.name}">${ic("check", 'stroke-width="3"')}</button>
        <button class="play" data-act="play" data-id="${id}">${playIc}<span>0:10</span></button></span></div>`;
  };
  SCREENS["17"] = {
    title: "Candidates · Top picks", time: "2:05",
    render: () => {
      const vis = { "All 57": ["ravi", "imran", "arjun"], "Parcel 12": ["ravi"], "Food 18": ["imran"], "Bike taxi 9": ["arjun"], "Fresher 11": [] }[S.filter];
      const n = S.picks.size;
      return `
      <div class="head" style="padding-bottom:0;align-items:flex-start"><div style="flex:1"><div class="h2">Candidates</div><div class="t12 mid" style="margin-top:2px">3 Parcel Riders · Koramangala</div></div><span class="tag indigo">57 responded</span></div>
      <div class="scroll"><div class="pad">
        <div class="chips scrollx" style="margin-top:14px">${["All 57", "Parcel 12", "Food 18", "Bike taxi 9", "Fresher 11"].map(c => `<button class="chip ${S.filter === c ? "on" : ""}" data-act="filter" data-v="${c}">${c}</button>`).join("")}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0 10px"><span class="label" style="margin:0">Top picks (6) · invite 6 to get 3</span><button class="link t12" data-act="mine">Choose myself →</button></div>
        <div id="list">${vis.length ? vis.map(id => candCard(id, S.picks.has(id), { shared: true })).join("") : `<div class="card p t13 mid fade-up">11 freshers applied · none made the top picks. <button class="link" data-act="mine">See all</button></div>`}
          ${S.filter === "All 57" && S.showMore ? ["vikas", "deepak", "sameer"].map(id => `<div class="fade-up" style="margin-top:12px">${candCard(id, S.picks.has(id))}</div>`).join("") : ""}</div>
        ${S.filter === "All 57" ? `<button class="t12 mid" style="margin:12px 0 0" data-act="more">${S.showMore ? "Show less" : "+ 3 more top picks"}  ·  ✓ same type  ~ related type</button>` : ""}
        <div class="card group rows" style="margin-top:16px">
          ${[["maybe", "Maybe (9)", "Fit 4/5 · missing experience or 5–8 km"], ["nofit", "Not a fit (32)", "18 no bike · 9 over 8 km · 5 want ₹22k+"], ["noreply", "No reply (10)", "AI is following up"]]
            .map(([k, t, s]) => `<div><div class="row"><span class="grow"><div class="title">${t}</div><div class="sub">${s}</div></span><button class="btn secondary sm" style="height:32px;border-color:#c9cdd6;color:var(--ink)" data-act="view" data-k="${k}">View</button></div><div class="acc" id="acc-${k}"></div></div>`).join("")}
        </div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="book" id="bookBtn" ${n ? "" : "disabled"}>Book ${n} for trial ride</button></div>`;
    },
    rerender() { const sc = $(".scroll", cur.el).scrollTop; cur.el.innerHTML = this.render(); $(".scroll", cur.el).scrollTop = sc; },
    acts: {
      filter(b) { S.filter = b.dataset.v; SCREENS["17"].rerender(); },
      more() { S.showMore = !S.showMore; SCREENS["17"].rerender(); },
      tick(b, e) {
        e.stopPropagation(); const id = b.dataset.id;
        S.picks.has(id) ? S.picks.delete(id) : S.picks.add(id);
        b.classList.toggle("on", S.picks.has(id)); b.closest(".cand").classList.toggle("off", !S.picks.has(id));
        const n = S.picks.size, bb = $("#bookBtn", cur.el); bb.textContent = `Book ${n} for trial ride`; bb.disabled = !n;
      },
      play: (b, e) => playVoice(b, e),
      open(b, e) { if (e.target.closest("[data-act=tick],[data-act=play]")) return; S.profile = b.dataset.id; go("18", { t: b.dataset.id === "ravi" || PEOPLE[b.dataset.id].img ? "morph" : "push" }); },
      view(b) {
        const acc = $("#acc-" + b.dataset.k, cur.el), open = acc.style.height && acc.style.height !== "0px";
        if (open) { acc.style.height = "0px"; b.textContent = "View"; return; }
        acc.innerHTML = { maybe: `<div class="row">${av("rahul")}<span class="grow"><div class="title">Rahul T.</div><div class="sub">Fit 4/5 · 2.8 km · Parcel 4 mths</div></span><button class="link t13" data-act="addR">Add</button></div><div class="row">${av("deepak")}<span class="grow"><div class="title">Deepak M.</div><div class="sub">Fit 4/5 · 0.9 km · no parcel exp.</div></span><span class="tag indigo">In picks</span></div>`,
          nofit: `<div class="row"><span class="mono round">AK</span><span class="grow"><div class="title">Anil K.</div><div class="sub">No bike · 3.1 km</div></span><button class="link t13" data-act="mine">Pick anyway</button></div>`,
          noreply: `<div class="row"><span class="mono round">SN</span><span class="grow"><div class="title">Suresh N.</div><div class="sub">Called twice · WhatsApp sent 11:40</div></span><span class="t12 mid">Retry 3 PM</span></div>` }[b.dataset.k];
        acc.style.height = acc.scrollHeight + "px"; b.textContent = "Hide";
      },
      addR(b) { S.picks.add("rahul"); b.outerHTML = `<span class="tag green">Added</span>`; const n = S.picks.size, bb = $("#bookBtn", cur.el); bb.textContent = `Book ${n} for trial ride`; },
      mine: () => go("17b"),
      book() { S.trial = [...S.picks]; go("19"); },
    },
  };
  function playVoice(b, e) {
    e && e.stopPropagation();
    if (b.classList.contains("on")) return;
    b.classList.add("on"); b.innerHTML = `${pauseIc}<span>0:00</span>`;
    let s = 0; const lab = b.querySelector("span");
    const id = setInterval(() => { s++; lab.textContent = "0:" + String(s).padStart(2, "0"); if (s >= 10) { clearInterval(id); b.classList.remove("on"); b.innerHTML = `${playIc}<span>0:10</span>`; } }, 300);
    cur.cleanup.push(() => clearInterval(id));
  }

  // 18 · Rider profile + compare
  SCREENS["18"] = {
    title: "Rider profile + compare", time: "2:06",
    render: () => {
      const id = S.profile || "ravi", p = PEOPLE[id];
      return `${head("Rider profile")}
      <div class="scroll"><div class="pad">
        <div style="display:flex;gap:12px;align-items:center;margin-top:6px">${av(id, "xl", "av-" + id)}<div style="flex:1"><div class="t14 b" style="font-size:18px" data-shared="nm-${id}">${p.name}</div><div class="t12 mid" style="margin-top:3px">24 yrs · ${p.km} · Kannada, Hindi</div></div><span class="tag amber">Top pick</span></div>
        <div class="card" style="margin-top:14px;display:flex;align-items:center;gap:12px;padding:12px 13px">
          <button class="mic-big" style="width:36px;height:36px;margin:0;box-shadow:none" data-act="voice" aria-label="Play voice intro">${playIc.replace("<svg", '<svg style="width:16px;height:16px"')}</button>
          <div style="flex:1"><div class="t13 b">Voice intro · <span id="vt">0:10</span></div><div class="wave dim" id="vw" style="justify-content:flex-start;height:22px;margin-top:4px">${Array.from({ length: 26 }, (_, i) => `<i style="height:${6 + ((i * 7) % 13)}px"></i>`).join("")}</div></div></div>
        <div class="label">Screening answers (WhatsApp)</div>
        <div class="card p">${[["Own bike?", "Yes"], ["Driving licence", "Verified ✓"], ["Can start", "Monday"], ["Past work", "Parcel · Delhivery 1 yr"]].map(([k, v]) => `<div class="kv"><span>${k}</span><span>${v}</span></div>`).join("")}</div>
        <div class="label">Compare with ${PEOPLE[S.compare].name}</div>
        <div class="card"><table class="cmp"><tr><th></th><th>${p.name.split(" ")[0]}</th><th>${PEOPLE[S.compare].name.split(" ")[0]}</th></tr>
          ${[["Distance", p.km, "3.4 km"], ["Experience", "Parcel · 1 yr", "Food · 2 yrs"], ["Type match", "Same ✓", "Related ~"], ["Expects", "₹17k", "₹16k"], ["Likely to join", "High", "High"]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table></div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot" style="display:flex;gap:8px"><button class="btn secondary" style="width:84px;flex:none" data-act="nofit">Not a fit</button><button class="btn primary" data-act="select">${S.picks.has(id) ? "✓ Selected · back" : "Select for trial"}</button></div>`;
    },
    acts: {
      voice(b) {
        const bars = $$("#vw i", cur.el), t = $("#vt", cur.el); let k = 0;
        b.innerHTML = pauseIc.replace("<svg", '<svg style="width:16px;height:16px"');
        const id = setInterval(() => { k++; bars.forEach((x, i) => (x.style.background = i < k * 2.6 ? "var(--indigo)" : "#c9cdd6")); t.textContent = "0:" + String(Math.max(0, 10 - k)).padStart(2, "0"); if (k >= 10) { clearInterval(id); b.innerHTML = playIc.replace("<svg", '<svg style="width:16px;height:16px"'); } }, 400);
        cur.cleanup.push(() => clearInterval(id));
      },
      nofit() { const id = S.profile || "ravi"; S.picks.delete(id); S.mine.delete(id); toast(`${PEOPLE[id].name} marked not a fit · AI re-ranks`); back(); },
      select() { const id = S.profile || "ravi"; S.picks.add(id); S.mine.add(id); toast(`${PEOPLE[id].name} selected for trial`); back(); },
    },
  };

  // 17b · Choose yourself
  SCREENS["17b"] = {
    title: "Choose yourself", time: "2:07",
    render: () => {
      const order = ["ravi", "imran", "deepak", "vikas", "arjun", "sameer", "rahul"];
      const n = S.mine.size, joiners = Math.max(0, Math.round(n * 0.5));
      return `
      <div class="head" style="padding-bottom:0;align-items:flex-start"><div style="flex:1"><div class="h2">Choose yourself</div><div class="t12 mid" style="margin-top:2px">All 57 · best fit first</div></div><span class="tag indigo" id="selTag">${n} selected</span></div>
      <div class="scroll"><div class="pad">
        <div class="chips scrollx" style="margin-top:14px">${["All 57", "Parcel 12", "Food 18", "Bike taxi 9", "Fresher 11"].map((c, i) => `<button class="chip ${i ? "" : "on"}" data-act="f">${c}</button>`).join("")}</div>
        <div class="label">Sort: best fit  ·  Filter: own bike, ≤ 5 km</div>
        ${order.map(id => `<div class="cand-wrap" style="margin-top:12px">${candCard(id, S.mine.has(id))}<div class="contact"><button data-act="call" data-id="${id}">Call</button><button data-act="wa" data-id="${id}">WhatsApp</button><button data-act="prof" data-id="${id}">View profile</button></div></div>`).join("")}
        <p class="t12 mid" style="margin:14px 0">Each row shows where the AI placed the rider. He can pick anyone.</p>
        <div class="card group rows" id="warn">${warnHTML(n, joiners)}</div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="book" id="book4" ${n ? "" : "disabled"}>Book trial for ${n}</button></div>`;
    },
    acts: {
      f: () => toast("Filters · own bike, ≤ 5 km"),
      tick(b, e) {
        e.stopPropagation(); const id = b.dataset.id;
        S.mine.has(id) ? S.mine.delete(id) : S.mine.add(id);
        b.classList.toggle("on", S.mine.has(id)); b.closest(".cand").classList.toggle("off", !S.mine.has(id));
        const n = S.mine.size; $("#selTag", cur.el).textContent = `${n} selected`;
        const bk = $("#book4", cur.el); bk.textContent = `Book trial for ${n}`; bk.disabled = !n;
        const w = $("#warn", cur.el); w.innerHTML = warnHTML(n, Math.round(n * .5)); w.classList.remove("flash"); void w.offsetWidth; w.classList.add("flash");
      },
      play: (b, e) => playVoice(b, e),
      open(b, e) { if (e.target.closest("[data-act]") !== b) return; S.profile = b.dataset.id; go("18"); },
      prof(b) { S.profile = b.dataset.id; go("18"); },
      call: b => toast(`Calling ${PEOPLE[b.dataset.id].name}…`),
      wa: b => toast(`Opening WhatsApp chat with ${PEOPLE[b.dataset.id].name}`),
      add2() { ["arjun", "sameer"].forEach(id => S.mine.add(id)); SCREENS["17b"].rerender(); toast("Added Arjun P. and Sameer P."); },
      keepV: b => { b.outerHTML = `<span class="tag green">Kept</span>`; },
      callS: () => toast("Calling Sameer P.…"),
      book() { S.trial = [...S.mine]; go("19"); },
    },
    rerender() { const sc = $(".scroll", cur.el).scrollTop; cur.el.innerHTML = this.render(); $(".scroll", cur.el).scrollTop = sc; },
  };
  function warnHTML(n, j) {
    const few = n < 6;
    return `<div class="row"><span class="grow"><div class="title" style="color:${few ? "var(--amber)" : "var(--green)"}">${n} trial${n === 1 ? "" : "s"} → expect ~${j} joiner${j === 1 ? "" : "s"}</div><div class="sub">${few ? `AI suggests 6 for 3 seats. Add ${6 - n} more?` : "Enough to fill 3 seats."}</div></span>${few ? `<button class="btn secondary sm" style="height:32px;border-color:#c9cdd6;color:var(--ink)" data-act="add2">Add ${Math.min(2, 6 - n)}</button>` : ""}</div>
      ${S.mine.has("vikas") ? `<div class="row"><span class="grow"><div class="title">Vikas R. picked from Not a fit</div><div class="sub">Expects ₹22k, you offer ₹17k</div></span><button class="btn secondary sm" style="height:32px;border-color:#c9cdd6;color:var(--ink)" data-act="keepV">Keep</button></div>` : ""}
      <div class="row"><span class="grow"><div class="title">Sameer P. hasn't replied</div><div class="sub">Call him yourself, or let the AI retry</div></span><button class="btn secondary sm" style="height:32px;border-color:#c9cdd6;color:var(--ink)" data-act="callS">Call</button></div>`;
  }

  // 19 · Book trial ride
  SCREENS["19"] = {
    title: "Book trial ride", time: "2:09",
    render: () => {
      const n = S.trial.length;
      return `${head("Book trial ride")}
      <div class="scroll"><div class="pad">
        <div class="card p" style="margin-top:4px"><div class="t14 b">${n} rider${n === 1 ? "" : "s"} selected</div><div class="stack-av" style="margin-top:10px">${S.trial.slice(0, 7).map(id => av(id)).join("")}</div></div>
        <div class="label">When</div>
        <div class="card p"><div style="display:flex;justify-content:space-between;align-items:center"><div class="t14 b" id="slotT">${S.slot.replace(" ", " · ")}</div><span class="tag amber">AI suggested</span></div>
          <div class="t12 mid" style="margin-top:4px" id="slotS">${S.slot === "Tomorrow 5 PM" ? `${Math.min(5, n - 1) || n} of ${n} riders said they are free then` : `${Math.max(1, n - 3)} of ${n} riders said they are free then`}</div>
          <div class="chips" style="margin-top:12px">${["Tomorrow 5 PM", "Tomorrow 11 AM", "Pick time"].map(v => `<button class="chip sm ${S.slot === v ? "on" : ""}" data-act="slot" data-v="${v}">${v}</button>`).join("")}</div></div>
        <div class="label">Where</div>
        <div class="card"><div class="map"><span class="pin shop" style="left:46%;top:38%"></span><span class="pin" style="left:20%;top:60%"></span><span class="pin" style="left:72%;top:22%"></span><span class="pin" style="left:62%;top:70%"></span></div>
          <div class="row">${ic("pin", 'style="width:20px;height:20px;color:var(--indigo)"')}<span class="grow"><div class="title">Near your shop</div><div class="sub">Koramangala · pin shared on WhatsApp</div></span></div></div>
        <div class="label">Riders will get</div>
        <div class="card p" style="border-style:dashed"><ul class="check-list"><li><span class="mk">✓</span>Invite with pay, timing, location</li><li><span class="mk">✓</span>Reminder tonight + 1 hr before</li>
          <li style="align-items:center"><span class="mk t">~</span>₹200 for the trial ride<span style="margin-left:auto;display:flex;gap:8px;align-items:center"><span class="t12 mid">Optional</span><button class="toggle ${S.trialPay ? "on" : ""}" data-act="tp"></button></span></li></ul></div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="send">Send ${n} invite${n === 1 ? "" : "s"}</button></div>`;
    },
    acts: {
      slot(b) {
        if (b.dataset.v === "Pick time") { toast("Time picker · any slot works"); return; }
        S.slot = b.dataset.v; $$("[data-act=slot]", cur.el).forEach(c => c.classList.toggle("on", c === b));
        const n = S.trial.length; $("#slotT", cur.el).textContent = S.slot.replace(" ", " · ");
        $("#slotS", cur.el).textContent = S.slot === "Tomorrow 5 PM" ? `${Math.min(5, n - 1) || n} of ${n} riders said they are free then` : `${Math.max(1, n - 3)} of ${n} riders said they are free then`;
      },
      tp(b) { S.trialPay = !S.trialPay; b.classList.toggle("on", S.trialPay); },
      send(b) { b.innerHTML = `<span class="spin"></span>Sending invites…`; b.style.pointerEvents = "none"; later(() => go("20"), 900); },
    },
  };

  // 20 · Invites, live
  const STATUS = {
    ravi: [["Confirmed", "green", "Confirmed on WhatsApp", 600]],
    imran: [["Confirmed", "green", "Confirmed on WhatsApp", 1100]],
    arjun: [["Calling…", "indigo", "AI is calling now", 300], ["Confirmed", "green", "Confirmed after AI call", 2600]],
    vikas: [["Confirmed", "green", "Confirmed on WhatsApp", 1700]],
    deepak: [["Waiting", "amber", "Seen, no reply yet", 400]],
    sameer: [["Waiting", "amber", "Delivered on WhatsApp", 300], ["Declined", "red", "Found another job", 3200]],
    rahul: [["Waiting", "amber", "Invite sent just now", 100], ["Confirmed", "green", "Confirmed on WhatsApp", 1800]],
  };
  SCREENS["20"] = {
    title: "Invites, live", time: "6:40",
    render: () => `${head("Trial · " + S.slot.replace("Tomorrow ", "Tomorrow "))}
      <div class="scroll"><div class="pad">
        <div class="card p" style="margin-top:4px"><div style="display:flex;justify-content:space-between;align-items:center"><div class="t14 b"><span id="conf">0</span> of <span id="tot">${S.trial.length}</span> confirmed</div><span class="tag green" id="track">On track</span></div>
          <div class="seg" style="margin:12px 0" id="seg20">${S.trial.map(() => "<i></i>").join("")}</div>
          <div class="t12 mid">Expected to show up ~${Math.max(1, S.trial.length - 2)} · expected to join ~${Math.min(3, Math.max(1, S.trial.length - 3))}</div></div>
        <div class="label">Riders</div>
        <div class="card rows" id="riders">${S.trial.map(id => `<div class="row" id="r-${id}">${av(id)}<span class="grow"><div class="title">${PEOPLE[id].name}</div><div class="sub" id="s-${id}">Invite sent</div></span><span class="tag" id="t-${id}" style="border:1px solid var(--line)">Sent</span></div>`).join("")}</div>
        <div id="repl"></div>
        <div style="height:16px"></div>
      </div></div>`,
    mount(el) {
      const seg = $$("#seg20 i", el);
      const refresh = () => {
        const c = $$("#riders .tag.green", el).length; $("#conf", el).textContent = c; $("#tot", el).textContent = $$("#riders .row", el).length;
        $$("#seg20 i", el).forEach((s, i) => s.style.setProperty("--f", i < c ? 1 : 0));
      };
      const runFor = id => (STATUS[id] || STATUS.deepak).forEach(([lab, col, sub, ms]) => later(() => {
        const t = $("#t-" + id, el), s = $("#s-" + id, el); if (!t) return;
        t.className = "tag " + col; t.style.border = "0"; t.textContent = lab; s.textContent = sub;
        $("#r-" + id, el).classList.remove("flash"); void t.offsetWidth; $("#r-" + id, el).classList.add("flash");
        refresh();
        if (id === "sameer" && lab === "Declined") later(() => {
          $("#repl", el).innerHTML = `<div class="card p fade-up" style="margin-top:12px"><div class="t14 b">Replacement suggested</div><p class="t13 mid" style="margin-top:6px">Sameer declined. Add Rahul? (Maybe · Fit 4/5 · 2.8 km)</p>
            <div class="row-btns" style="margin-top:12px"><button class="btn primary sm" data-act="addRahul">Add Rahul</button><button class="btn secondary sm" style="height:32px" data-act="skip">Skip</button></div></div>`;
        }, 500);
      }, ms));
      S.trial.forEach(runFor);
      this.runFor = runFor;
      if (!S.trial.includes("sameer")) later(() => this.toTrial(), 4200);
    },
    toTrial() {
      later(() => banner({ app: "WORKINDIA", color: "var(--indigo)", icon: "clock", time: "Tomorrow 4:45 PM", title: "Trial rides start in 15 min", body: "4 riders confirmed · 1 backup booked. Tap to follow live.", to: "08", t: "fade" }), 1400);
    },
    acts: {
      addRahul() {
        S.rahul = true; S.trial.push("rahul");
        $("#repl", cur.el).innerHTML = `<div class="card p fade-up" style="margin-top:12px;background:var(--green-l);border-color:#bfe3cd"><div class="t14 b" style="color:var(--green)">✓ Rahul invited</div><p class="t13 mid" style="margin-top:4px">Same slot, same pin. We'll tell you when he confirms.</p></div>`;
        $("#riders", cur.el).insertAdjacentHTML("beforeend", `<div class="row live-in" id="r-rahul">${av("rahul")}<span class="grow"><div class="title">Rahul T.</div><div class="sub" id="s-rahul">Invite sent</div></span><span class="tag" id="t-rahul" style="border:1px solid var(--line)">Sent</span></div>`);
        SCREENS["20"].runFor("rahul"); SCREENS["20"].toTrial();
      },
      skip() { $("#repl", cur.el).innerHTML = ""; toast("Skipped · 4 is enough for 3 seats"); SCREENS["20"].toTrial(); },
    },
  };

  // 08 · Trial day, live
  SCREENS["08"] = {
    title: "Trial day, live", time: "5:10",
    render: () => `${head("Trial rides · Today 5 PM")}
      <div class="scroll"><div class="pad">
        <div class="t12 mid" style="margin-top:-4px">Near Koramangala depot · 4 booked · 1 backup</div>
        <div class="card rows" style="margin-top:14px">
          ${[["ravi", "Arrived", "green", "Reached 4:52 PM"], ["sameer", "Coming", "amber", "On the way · 1.2 km"], ["imran", "Confirmed", "green", "Confirmed this morning"], ["deepak", "At risk", "red", "No reply to 2 reminders"]]
            .map(([id, t, c, s]) => `<div class="row" id="d-${id}">${av(id)}<span class="grow"><div class="title">${PEOPLE[id].name}</div><div class="sub" id="ds-${id}">${s}</div></span><span class="tag ${c}" id="dt-${id}">${t}</span></div>`).join("")}
        </div>
        <div class="card p" style="margin-top:12px"><div class="t14 b">Backup booked automatically</div><p class="t13 mid" style="margin-top:6px">Amit R. (3 km) confirmed for 5:30 PM in place of Deepak</p></div>
        <div class="card p" style="margin-top:12px"><div class="t14 b">After each ride</div><p class="t13 mid" style="margin-top:6px">Rate the rider in 1 tap. AI adds it to the hire decision.</p>
          <div class="t12 mid" style="margin-top:12px">${av("ravi").replace('class="av ', 'style="width:20px;height:20px;display:inline-block;vertical-align:-5px;margin-right:6px" class="av ')}Ravi K. · 34 orders, 0 complaints</div>
          <div class="chips" style="margin-top:10px">${["Good", "Okay", "Not fit"].map(v => `<button class="chip" data-act="rate" data-v="${v}">${v}</button>`).join("")}</div></div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot"><button class="btn secondary" data-act="map">Open live map</button></div>`,
    mount(el) {
      S.day = 2;
      const set = (id, t, c, s) => { const tg = $("#dt-" + id, el); tg.className = "tag " + c; tg.textContent = t; $("#ds-" + id, el).textContent = s; const r = $("#d-" + id, el); r.classList.remove("flash"); void r.offsetWidth; r.classList.add("flash"); };
      later(() => set("sameer", "Arrived", "green", "Reached 5:02 PM"), 2200);
      later(() => set("imran", "Arrived", "green", "Reached 5:04 PM"), 3600);
    },
    acts: {
      rate(b) {
        $$("[data-act=rate]", cur.el).forEach(c => c.classList.toggle("on", c === b));
        toast(`Ravi rated "${b.dataset.v}" · added to decision`);
        later(() => banner({ app: "WORKINDIA", color: "var(--indigo)", icon: "check", time: "6:05 PM", title: "Ravi finished trial ride", body: "82% likely to join · Make offer?", to: "07", t: "push" }), 900);
      },
      map() {
        sheet(`<b class="h2" style="font-size:18px">Live map</b><p class="t13 mid" style="margin:4px 0 12px">Riders heading to Koramangala depot</p>
          <div class="map" style="height:260px"><span class="pin shop" style="left:48%;top:46%"></span><span class="pin" id="p1" style="left:12%;top:80%"></span><span class="pin" id="p2" style="left:85%;top:12%"></span><span class="pin" style="left:50%;top:50%;background:var(--green)"></span></div>`, sh => {
          later(() => { $("#p1", sh).style.left = "40%"; $("#p1", sh).style.top = "56%"; $("#p2", sh).style.left = "58%"; $("#p2", sh).style.top = "36%"; }, 400);
        });
      },
    },
  };

  // 07 · Decision card
  SCREENS["07"] = {
    title: "Decision card", time: "6:05",
    render: () => `${head("Candidate")}
      <div class="scroll"><div class="pad">
        <div style="display:flex;gap:12px;align-items:center;margin-top:6px">${av("ravi", "xxl", "av-ravi")}<div><div class="t14 b" style="font-size:18px" data-shared="nm-ravi">Ravi K.</div><div class="t12 mid" style="margin-top:3px">24 yrs · 2.1 km away · Kannada, Hindi</div></div></div>
        <div class="card p" style="margin-top:16px"><div style="display:flex;justify-content:space-between"><span class="t14 b">Joining likelihood</span><span class="t14 b" style="color:var(--green)">High · <span id="pct">0</span>%</span></div>
          <div class="bar" style="margin:10px 0 12px"><i id="likely" style="transform:scaleX(0);background:var(--green)"></i></div>
          <ul class="check-list"><li><span class="mk">✓</span>Own bike + driving licence</li><li><span class="mk">✓</span>Confirmed trial twice, arrived early</li><li><span class="mk">✓</span>34 orders in trial, 0 complaints</li><li><span class="mk w">!</span>Asked about night shift. Clarify in offer</li></ul></div>
        <div class="card p" style="margin-top:12px"><div class="t14 b">AI call summary</div><p class="t13 mid" style="margin-top:6px;line-height:1.5">"Has own bike and licence. 1 yr parcel experience around Koramangala. Can start Monday, prefers day shift. Asked about night shifts."</p>
          <button class="play" style="margin-top:12px;height:28px;padding:0 10px" data-act="rec">${playIc}<span>Play call recording · 1:42</span></button></div>
        <div style="height:16px"></div>
      </div></div>
      <div class="foot"><button class="btn primary" data-act="offer">Make offer · ₹18k</button><button class="btn secondary" data-act="notnow">Not now</button></div>`,
    mount(el) { later(() => { $("#likely", el).style.transform = "scaleX(.82)"; countUp($("#pct", el), 82, 1000); }, 350); },
    acts: {
      rec(b) { b.classList.add("on"); b.querySelector("span").textContent = "Playing · 0:03 / 1:42"; later(() => { b.classList.remove("on"); b.querySelector("span").textContent = "Play call recording · 1:42"; }, 3000); },
      notnow() { S.day = 2; go("06", { t: "fade" }); },
      offer() {
        sheet(`<b class="h2" style="font-size:18px">Send offer to Ravi</b><p class="t13 mid" style="margin-top:4px">Goes on WhatsApp. He accepts with one tap.</p>
          <div class="card p" style="margin:14px 0">${[["Pay", "₹18,000 / month + petrol"], ["Shift", "Day · 9 AM – 7 PM (no nights)"], ["Start", "Monday 9 AM"], ["Where", "Koramangala depot · pin"]].map(([k, v]) => `<div class="kv"><span>${k}</span><span>${v}</span></div>`).join("")}</div>
          <button class="btn primary" data-v="send">Send offer on WhatsApp</button>`, (sh, close) => {
          $("[data-v=send]", sh).onclick = e => {
            const b = e.currentTarget; b.innerHTML = `<span class="spin"></span>Sending…`;
            setTimeout(() => { b.innerHTML = "✓ Offer sent"; b.style.background = "var(--green)"; }, 700);
            setTimeout(() => { close(); S.offered = true; setTimeout(() => go("09"), 200); }, 1400);
          };
        });
      },
    },
  };

  // 09 · Joining & check-ins
  SCREENS["09"] = {
    title: "Joining & check-ins", time: "9:00",
    render: () => `${head("Joining & check-ins", false)}
      <div class="scroll"><div class="pad">
        <div class="card p" style="margin-top:4px;background:var(--green-l);border-color:#bfe3cd"><div class="t14 b">Ravi confirmed joining</div><div class="t12 mid" style="margin-top:4px">Monday 9 AM · Offer accepted on WhatsApp</div>
          <ul class="check-list" style="margin-top:8px"><li><span class="mk">✓</span>Location pin sent</li><li><span class="mk">✓</span>Reminder · Sunday evening</li><li><span class="mk t">~</span>Reminder · Monday 8 AM<span class="edit" style="color:var(--mid)">Scheduled</span></li></ul></div>
        <div class="label">Quick check · Day 7</div>
        <div class="card p" id="qc"><div class="t14">Did Sameer come to work today?</div><div class="chips" style="margin-top:12px"><button class="chip" data-act="came" data-v="Yes">Yes</button><button class="chip" data-act="came" data-v="No">No</button></div></div>
        <div class="card p" style="margin-top:12px;border-color:#f3d9b5;background:#fffaf3" id="risk"><div class="t14 b" style="color:var(--amber)">! Sameer missed 2 days</div><p class="t13 mid" style="margin-top:6px">Riders like this often quit in week 2.</p>
          <div class="row-btns" style="margin-top:12px"><button class="btn secondary sm" style="height:32px" data-act="callS">Call him</button><button class="btn primary sm" data-act="backup">Line up backup</button></div></div>
        <div style="height:16px"></div>
      </div></div>${tabbar("home")}`,
    acts: {
      came(b) {
        $$("[data-act=came]", cur.el).forEach(c => c.classList.toggle("on", c === b));
        if (b.dataset.v === "Yes") { $("#risk", cur.el).style.opacity = ".5"; toast("Marked present · we'll check again Friday"); later(() => go("10", { t: "fade" }), 1100); }
        else { const r = $("#risk", cur.el); r.classList.remove("pop-in"); void r.offsetWidth; r.classList.add("pop-in"); toast("Noted · backup recommended"); }
      },
      callS: () => toast("Calling Sameer P.…"),
      backup() { S.replaced = false; go("10", { t: "fade" }); },
      ...tabActs,
    },
  };

  // 10 · Team & rehire
  SCREENS["10"] = {
    title: "Team & rehire", time: "9:30",
    render: () => `<div class="head"><div class="h2" style="flex:1">Your team</div><span class="tag green">3 active</span></div>
      <div class="scroll"><div class="pad">
        <div class="card rows">
          <div class="row">${av("ravi")}<span class="grow"><div class="title">Ravi K.</div><div class="sub">Day 24 · always on time</div></span><span class="tag green">Active</span></div>
          <div class="row">${av("imran")}<span class="grow"><div class="title">Imran S.</div><div class="sub">Day 24</div></span><span class="tag green">Active</span></div>
          <div class="row" id="third">${S.replaced ? `${av("rahul")}<span class="grow"><div class="title">Rahul T.</div><div class="sub">Starts tomorrow · replaced Sameer</div></span><span class="tag indigo">New</span>` : `${av("sameer")}<span class="grow"><div class="title">Sameer P.</div><div class="sub">Missed 2 days</div></span><span class="tag red">At risk</span>`}</div>
        </div>
        <div class="label">Your bench</div>
        <div class="card p"><div class="t14 b">4 riders ready from past trials</div><p class="t13 mid" style="margin-top:6px">Replace anyone in 1 tap. Confirmed by tomorrow.</p>
          <div class="stack-av" style="margin:12px 0">${av("arjun")}${av("vikas")}${av("deepak")}${av("rahul")}</div>
          <button class="btn primary" data-act="replace" ${S.replaced ? "disabled" : ""}>${S.replaced ? "✓ Rahul replaces Sameer" : "Replace Sameer"}</button></div>
        <div class="card p" style="margin-top:12px"><div class="t14 b">New Year week: orders +30% here</div><p class="t13 mid" style="margin-top:6px">Hire 1 backup rider?</p>
          <button class="btn secondary" style="margin-top:12px" data-act="again">Hire again like last time</button></div>
        <p class="t12 mid" style="margin:16px 0">This month AI saved you ~9 hrs · 38 calls made</p>
      </div></div>${tabbar("team")}`,
    acts: {
      replace(b) {
        b.innerHTML = `<span class="spin"></span>Asking the bench…`; b.style.pointerEvents = "none";
        later(() => { S.replaced = true; const t = $("#third", cur.el); t.innerHTML = `${av("rahul")}<span class="grow"><div class="title">Rahul T.</div><div class="sub">Starts tomorrow · replaced Sameer</div></span><span class="tag indigo">New</span>`; t.classList.add("flash"); b.innerHTML = "✓ Rahul replaces Sameer"; b.disabled = true; toast("Rahul confirmed on WhatsApp"); }, 1300);
      },
      again() { S.count = 1; S.petrol = "Yes"; toast("Last job copied · 1 rider"); go("03"); },
      ...tabActs, "tab-team": () => toast("You're on Team"),
    },
  };

  // 06 · Hiring home (hub)
  SCREENS["06"] = {
    title: "Hiring home (hub)", time: "11:02",
    render: () => `<div class="head" style="padding-bottom:4px"><div class="h2" style="flex:1">3 Delivery Riders · by 31 Dec</div><span class="tag green">On track</span></div>
      <div class="scroll"><div class="pad">
        <div class="seg" style="margin:8px 0 10px" id="seg06"><i></i><i></i><i></i></div>
        <div class="t12 mid">2 of 3 confirmed joining</div>
        <div class="label">Needs you (2)</div>
        <div class="card p"><div class="t14 b">Ravi finished trial ride</div><div class="t13 mid" style="margin-top:6px">82% likely to join · Make offer?</div><button class="btn primary" style="margin-top:12px" data-act="review">Review</button></div>
        <div class="card p" id="payc"><div class="t14 b">Pay below area average</div><div class="t13 mid" style="margin-top:6px">Raise to ₹17k to get ~40% more applicants</div><button class="link t13" style="margin-top:8px" data-act="raise">Raise to ₹17k</button></div>
        <div class="label">Today</div>
        <div class="card p"><div class="t14 b">4 trial rides · 5 PM · Koramangala depot</div><div class="t13 mid" style="margin-top:6px">All 4 confirmed on WhatsApp</div></div>
        <div class="label">AI did for you</div>
        <div class="card stats"><div><b id="a1">0</b><span>Called</span></div><div><b id="a2">0</b><span>Screened</span></div><div><b id="a3">0</b><span>Trials</span></div></div>
        <div class="label">Recent</div>
        <div class="card rows">
          <div class="row">${av("imran")}<span class="grow"><div class="title">Imran S. confirmed Sat trial</div><div class="sub">On WhatsApp</div></span><span class="time">11:02</span></div>
          <div class="row"><span class="mono">SP</span><span class="grow"><div class="title">Sameer P. asked about night shift</div><div class="sub link" style="font-weight:400">Suggested reply ready</div></span><span class="time">10:15</span></div>
        </div>
        <div style="height:16px"></div>
      </div></div>${tabbar("home")}`,
    mount(el) {
      S.day = 2;
      const seg = $$("#seg06 i", el); later(() => { seg[0].style.setProperty("--f", 1); seg[1].style.setProperty("--f", 1); }, 250);
      countUp($("#a1", el), 38); countUp($("#a2", el), 31); countUp($("#a3", el), 6);
    },
    acts: {
      review: () => go("07"),
      raise(b) { const c = $("#payc", cur.el); c.style.background = "var(--green-l)"; c.style.borderColor = "#bfe3cd"; c.innerHTML = `<div class="t14 b" style="color:var(--green)">✓ Pay raised to ₹17,000</div><div class="t13 mid" style="margin-top:6px">Job post updated · riders notified</div>`; },
      ...tabActs, "tab-home": () => toast("You're on Home"),
    },
  };

  // ---------- Stages (sidebar) ----------
  const STAGES = [
    { n: 1, title: "Post the job", when: "Day 1 · 10:20 – 10:31 AM", screens: ["00a", "00b", "01", "02", "03", "04", "05"] },
    { n: 2, title: "AI finds riders", when: "Day 1 · 10:31 AM – 2 PM", screens: ["05b", "05c"] },
    { n: 3, title: "Choose who comes for a trial", when: "Day 1 · 2:00 – 2:10 PM", screens: ["17", "18", "17b", "19", "20"] },
    { n: 4, title: "Trial ride, then hire", when: "Day 2 – 5", screens: ["08", "07", "09"] },
    { n: 5, title: "Why Ramesh comes back", when: "Day 7 onwards", screens: ["10", "06"] },
  ];
  const ORDER = STAGES.flatMap(s => s.screens);

  // ---------- Router + transitions ----------
  const EASE = "cubic-bezier(.32,.72,0,1)";
  function build(key) {
    const def = SCREENS[key];
    const el = document.createElement("section");
    el.className = "screen" + (def.grey ? " grey" : "") + (def.wa ? " wa" : "");
    el.dataset.key = key;
    el.innerHTML = def.render();
    return el;
  }
  function bind(entry) {
    const def = SCREENS[entry.key];
    entry.el.addEventListener("click", e => {
      const a = e.target.closest("[data-act]");
      if (!a || !entry.el.contains(a)) return;
      const name = a.dataset.act;
      if (name === "back") { back(); return; }
      const fn = def.acts && def.acts[name];
      if (fn) fn.call(def, a, e);
    });
    entry.el.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); } });
  }

  function sharedPairs(oldEl, newEl) {
    const pr = phone.getBoundingClientRect();
    const rect = el => { const r = el.getBoundingClientRect(); return { x: (r.left - pr.left) / scale, y: (r.top - pr.top) / scale, w: r.width / scale, h: r.height / scale }; };
    const out = [];
    $$("[data-shared]", newEl).forEach(n => {
      const o = $(`[data-shared="${n.dataset.shared}"]`, oldEl);
      if (o) out.push({ o, n, from: rect(o), to: rect(n) });
    });
    return out;
  }

  function animate(oldEl, newEl, t, track) {
    const D = 460;
    const opts = { duration: D, easing: EASE, fill: "both" };
    const done = [];
    if (t === "push" || t === "pop") {
      const fwd = t === "push";
      const top = fwd ? newEl : oldEl;
      top.style.boxShadow = "-16px 0 32px rgba(15,23,42,.10)";
      done.push(newEl.animate(fwd ? [{ transform: "translateX(100%)" }, { transform: "none" }] : [{ transform: "translateX(-28%)", filter: "brightness(.94)" }, { transform: "none", filter: "none" }], opts).finished);
      done.push(oldEl.animate(fwd ? [{ transform: "none", filter: "none" }, { transform: "translateX(-28%)", filter: "brightness(.94)" }] : [{ transform: "none" }, { transform: "translateX(100%)" }], opts).finished);
    } else if (t === "up") {
      done.push(newEl.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { ...opts, duration: 520 }).finished);
      done.push(oldEl.animate([{ transform: "none", filter: "none" }, { transform: "scale(.94)", filter: "brightness(.8)" }], { ...opts, duration: 520 }).finished);
    } else if (t === "morph") {
      const pairs = sharedPairs(oldEl, newEl);
      done.push(oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease-out", fill: "both" }).finished);
      done.push(newEl.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 80, easing: EASE, fill: "both" }).finished);
      pairs.forEach(({ o, n, from, to }) => {
        const ghost = n.cloneNode(true);
        Object.assign(ghost.style, { position: "absolute", left: to.x + "px", top: to.y + "px", width: to.w + "px", height: to.h + "px", margin: 0, zIndex: 45, transformOrigin: "top left", pointerEvents: "none" });
        phone.appendChild(ghost); track.ghosts.push(ghost); track.hidden.push(o, n);
        o.style.visibility = "hidden"; n.style.visibility = "hidden";
        const sx = from.w / to.w, sy = from.h / to.h;
        const tag = n.tagName === "IMG" || n.classList.contains("mono");
        done.push(ghost.animate([{ transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${tag ? sx : sx},${tag ? sy : sy})` }, { transform: "none" }], { duration: 520, easing: EASE, fill: "both" }).finished
          .then(() => { ghost.remove(); n.style.visibility = ""; }, () => {}));
      });
    } else { // fade-through
      done.push(oldEl.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.985)" }], { duration: 180, easing: "ease-in", fill: "both" }).finished);
      done.push(newEl.animate([{ opacity: 0, transform: "scale(1.015)" }, { opacity: 1, transform: "none" }], { duration: 340, delay: 120, easing: EASE, fill: "both" }).finished);
    }
    return Promise.all(done.map(p => p.catch(() => {})));
  }

  let pending = null;
  function show(key, t) {
    if (!SCREENS[key]) return;
    if (pending) pending.settle(); // a tap mid-transition snaps the running one to its end first
    const prev = cur;
    if (prev) { prev.cleanup.forEach(f => { try { f(); } catch (_) {} }); prev.cleanup = []; }
    $$(".banner,.sheet,.sheet-back", phone).forEach(n => n.remove());
    const el = build(key);
    const entry = { key, el, cleanup: [] };
    if (!prev || t !== "pop") stack.appendChild(el);
    cur = entry;
    bind(entry);
    const def = SCREENS[key];
    timeEl.textContent = def.time; statusEl.classList.toggle("dark", !!def.wa);
    syncNav(key);
    if (location.hash.slice(1) !== key) history.replaceState(null, "", "#" + key);
    document.title = `${key} ${def.title} · Ramesh × WorkIndia`;
    if (!prev) { def.mount && def.mount.call(def, el); return; }
    el.style.pointerEvents = "none";
    if (t === "pop") stack.insertBefore(el, prev.el);
    def.mount && def.mount.call(def, el);
    const track = { ghosts: [], hidden: [] };
    let settled = false;
    const job = {
      settle() {
        if (settled) return; settled = true;
        track.ghosts.forEach(g => g.remove()); track.hidden.forEach(n => (n.style.visibility = ""));
        prev.el.remove();
        el.getAnimations().forEach(a => a.cancel());
        el.style.boxShadow = ""; el.style.pointerEvents = "";
        if (pending === job) pending = null;
      },
    };
    pending = job;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { job.settle(); return; }
    animate(prev.el, el, t, track).then(() => job.settle(), () => job.settle());
  }
  function go(key, opts = {}) {
    if (opts.reset) hist = [];
    else if (cur && cur.key !== key) hist.push({ key: cur.key, t: opts.t || "push" });
    show(key, opts.t || "push");
  }
  function back() {
    const h = hist.pop();
    if (!h) return;
    const rev = { push: "pop", up: "fade", morph: "morph", fade: "fade" }[h.t] || "pop";
    show(h.key, rev);
  }

  // ---------- Sidebar ----------
  const nav = $("#nav");
  nav.innerHTML = STAGES.map(s => `<section class="stage"><h2><span>${s.n}</span>${s.title}</h2><p class="when">${s.when}</p>
    <ol>${s.screens.map(k => `<li><button data-k="${k}"><span class="k">${k}</span>${SCREENS[k].title}</button></li>`).join("")}</ol></section>`).join("") +
    `<button class="reset" id="resetBtn">↺ Restart from the beginning</button>`;
  nav.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) go(b.dataset.k, { t: "fade", reset: true }); });
  $("#resetBtn").onclick = () => { S = fresh(); go("00a", { t: "fade", reset: true }); };
  function syncNav(k) { $$("#nav [data-k]").forEach(b => b.setAttribute("aria-current", b.dataset.k === k)); }

  document.addEventListener("keydown", e => {
    if (e.target.matches("input")) return;
    const i = ORDER.indexOf(cur.key);
    if (e.key === "ArrowRight" && ORDER[i + 1]) go(ORDER[i + 1], { t: "push" });
    else if (e.key === "ArrowLeft" && ORDER[i - 1]) go(ORDER[i - 1], { t: "fade" });
    else if (e.key === "Escape") back();
  });

  // ---------- Fit phone to window ----------
  function fit() {
    const small = innerWidth <= 440;
    const availH = innerHeight - (small ? 0 : 64);
    const availW = small ? innerWidth : innerWidth - (innerWidth <= 820 ? 16 : 292 + 32);
    scale = Math.min(availH / 800, availW / 360, small ? 4 : 1);
    phone.style.transform = `scale(${scale})`;
    const wrap = phone.parentElement; wrap.style.width = 360 * scale + "px"; wrap.style.height = 800 * scale + "px";
  }
  addEventListener("resize", fit); fit();

  // Preload photos
  ["ravi", "imran", "arjun"].forEach(n => { const i = new Image(); i.src = `img/${n}.jpg`; });

  const start = location.hash.slice(1);
  go(SCREENS[start] ? start : "00a", { reset: true });
  window.__proto = { go, back, get S() { return S; }, get cur() { return cur; } };
})();

/* SafeBuddy — scam-call safety app (web draft).
 * Design rules taken from how MINDS supports persons with ID:
 *  - visual aids + simple language (every action has a picture and a short sentence)
 *  - read-aloud on every important line (speaker button) in EN / 中文 / BM / தமிழ்
 *  - offer choices, never rush (confirm before any call; only the SOS button uses a timer)
 *  - learn by practice with positive feedback (scam quiz)
 *  - consistent layout, big targets (min 48px), adjustable text size
 */
(() => {
  "use strict";

  // ---------- State ----------
  // Each account keeps its own settings, contacts and progress, so a new account on a shared
  // phone starts fresh and never sees the last person's data.
  const KEY = "safebuddy:v1:" + (document.documentElement.dataset.uid || "guest");
  try { localStorage.removeItem("safebuddy:v1"); } catch {} // old shared copy from before accounts were separate
  const defaults = { onboarded: false, lang: "en", name: "", size: 1, autoRead: false, simpleView: false, guidance: "standard", contacts: [], practice: {} };
  let S = { ...defaults, ...load() };
  let route = location.hash === "#accessibility" ? "accessibility" : S.onboarded ? "home" : "onboarding";
  let accessibilityDraft = null;
  let accessibilityResetPrompt = false;
  let accessibilityNotice = "";
  let checkPrivacyAcknowledged = false;
  let obStep = 0;
  let chatLog = [];
  let account = { user: null, supporters: [], lessons: [], csrf: "", admin: false };
  let checkTab = "number";
  let help = null; // { category, picked, phase, id, status, seen }
  let quiz = null; // { i, score, answer: null | "scam" | "safe" }
  let practice = null;
  // Phone or website layout. Wide screens get the website layout; only the admin can force one.
  const wide = matchMedia("(min-width: 900px)");
  const forced = document.documentElement.dataset.force;
  if (forced) { if (forced === "auto") delete S.view; else S.view = forced; save(); }
  const applyView = () => { document.documentElement.dataset.view = S.view || (wide.matches ? "web" : "phone"); };
  wide.addEventListener("change", () => render()); // { view: "play" | "stars", topic, phase, risky, choice, stars }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); setLangCookie(); return true; } catch { return false; } }
  // The Jinja pages read the language from this cookie. It holds nothing else.
  function setLangCookie() { document.cookie = `lang=${S.lang}; path=/; max-age=31536000; SameSite=Lax`; }

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function t(key, vars = {}) {
    let s = (STRINGS[S.lang] && STRINGS[S.lang][key]) ?? STRINGS.en[key] ?? key;
    for (const k in vars) s = s.replace(`{${k}}`, () => vars[k]);
    return s;
  }
  const plain = (html) => html.replace(/<[^>]+>/g, "");
  const { digits, dialable, sameNumber } = Risk;
  const initials = (n) => n.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  const COLORS = ["#00A5E3", "#EF5B5D", "#1F9D6B", "#7A5AF8", "#E29A00", "#0083B5"];
  const colorFor = (n) => COLORS[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
  const avatar = (name, extra = "") => `<span class="avatar ${extra}" style="background:${colorFor(name || "?")}" aria-hidden="true">${esc(initials(name || "?"))}</span>`;

  const ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M22 21v-1a6 6 0 0 0-4-5.6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    hangup: '<path d="M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8"/><path d="m22 2-20 20"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
    learn: '<path d="M2 7 12 3l10 4-10 4z"/><path d="M6 9v5c0 1.7 2.7 3 6 3s6-1.3 6-3V9"/><path d="M22 7v6"/>',
    speaker: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>',
    back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2"/><path d="M4.9 19.1a10 10 0 0 1 0-14.2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    sync: '<path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  };
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
  const sayBtn = (text) => `<button class="say" data-say="${esc(plain(text))}" aria-label="${esc(t("listen"))}">${icon("speaker")}</button>`;

  // ---------- Account (optional; the app works without signing in) ----------
  let lastAccount = "";
  async function loadAccount() {
    try {
      const r = await fetch("/api/me");
      if (!r.ok) return;
      const text = await r.text();
      const changed = text !== lastAccount;
      lastAccount = text;
      account = JSON.parse(text);
      if (account.user && !S.name) { S.name = account.user.name; save(); } // a new account starts with the name it signed up with
      if (!account.admin && S.view) { delete S.view; save(); applyView(); }
      viewSwitch();
      const simple = !!S.simpleView || (!!account.user && account.user.support_level === "simple");
      document.documentElement.toggleAttribute("data-simple", simple);
      if (["home", "me"].includes(route) && !$("#modal-root").innerHTML && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !$("#checkResult")?.innerHTML && changed) render();
    } catch { /* offline */ }
  }
  async function post(url, data) {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "X-CSRF-Token": account.csrf }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }

  // ---------- Read aloud ----------
  let voices = [];
  const warnedVoice = new Set();
  const loadVoices = () => { voices = "speechSynthesis" in window ? speechSynthesis.getVoices() : []; };
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  // Privacy cue: before the first read-aloud, remind the user that others may hear.
  let cued = false;
  function speak(text, btn, language = S.lang) {
    if (!cued && "speechSynthesis" in window) {
      cued = true;
      return openSheet(`<h2>🎧 ${esc(t("privacyCue"))}</h2><div class="stack" style="margin-top:14px">
        <button class="btn" data-close data-hear="${esc(text)}" data-hear-lang="${esc(language)}">${esc(t("listenNow"))}</button>
        <button class="btn ghost" data-close>${esc(t("no"))}</button></div>`);
    }
    if (!("speechSynthesis" in window)) return toast(t("voiceMissing"));
    speechSynthesis.cancel();
    document.querySelectorAll(".say.speaking").forEach((b) => b.classList.remove("speaking"));
    const code = (LANGS[language] || LANGS.en).voice;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = code;
    u.rate = 0.85; // slower, clearer speech
    const prefix = code.split("-")[0];
    const v = voices.find((v) => v.lang.replace("_", "-") === code) || voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
    if (v) u.voice = v;
    else if (voices.length && !warnedVoice.has(code)) { warnedVoice.add(code); toast(t("voiceMissing")); }
    if (btn) { btn.classList.add("speaking"); u.onend = u.onerror = () => btn.classList.remove("speaking"); }
    speechSynthesis.speak(u);
  }

  // ---------- Toast / sheets ----------
  let toastTimer;
  function toast(msg, prominent = false) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.toggle("prominent", prominent);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }
  function openSheet(html, onMount) {
    const root = $("#modal-root");
    root.innerHTML = `<div class="backdrop" data-close><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
    root.querySelector(".backdrop").addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closeSheet(); });
    onMount && onMount(root.querySelector(".sheet"));
  }
  const closeSheet = () => ($("#modal-root").innerHTML = "");
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if ($("#modal-root").innerHTML) closeSheet();
    else if (botOpen) { botOpen = false; renderBot(); $("#botFab")?.focus(); }
  });
  // Phone keyboards cover the lower half: keep the box being typed in visible.
  document.addEventListener("focusin", (e) => {
    if (!e.target.matches("input:not([type=radio]):not([type=checkbox]), textarea")) return;
    setTimeout(() => e.target.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" }), 300);
  });

  function confirmCall(label, number) {
    const q = t("confirmCall", { name: label });
    openSheet(`
      <div class="title-row"><h2>${esc(q)}</h2>${sayBtn(q + " " + number)}</div>
      <div class="big-num">📞 ${esc(number)}</div>
      <div class="stack">
        <a class="btn coral" href="tel:${dialable(number)}" style="text-decoration:none">${icon("phone")} ${esc(t("yesCall"))}</a>
        <button class="btn ghost" data-close>${esc(t("no"))}</button>
      </div>`);
    if (S.autoRead) speak(q);
  }

  // ---------- Router ----------
  function go(r) { botOpen = false; if (r === "home") help = null; if (r !== "learn") practice = null; if (r === "accessibility" && route !== "accessibility") { accessibilityDraft = { size: S.size, lang: S.lang, autoRead: S.autoRead, simpleView: !!S.simpleView, guidance: S.guidance || "standard" }; accessibilityNotice = ""; } if (r !== "accessibility") { accessibilityDraft = null; accessibilityResetPrompt = false; } route = r; render(); if (r === "home") loadAccount(); }

  let shownRoute = null;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function render() {
    document.documentElement.lang = S.lang;
    document.documentElement.dataset.size = S.size;
    document.documentElement.toggleAttribute("data-simple", !!S.simpleView || (!!account.user && account.user.support_level === "simple"));
    applyView();
    const screen = $("#screen");
    const moved = route !== shownRoute;
    const top = screen.scrollTop;
    shownRoute = route;
    const views = { onboarding: viewOnboarding, home: viewHome, people: viewPeople, chat: viewChat, learn: viewLearn, me: viewMe, accessibility: viewAccessibility, alert: viewAlert };
    const auto = (views[route] || viewHome)(screen);
    screen.classList.toggle("full", ["onboarding", "alert", "chat"].includes(route));
    renderTabs();
    // Same screen re-drawn (language, size, tab inside a card): stay where the person was.
    if (route !== "chat") screen.scrollTop = moved ? 0 : top;
    if (moved && !reduceMotion.matches) { screen.classList.remove("enter"); void screen.offsetWidth; screen.classList.add("enter"); }
    if (S.autoRead && auto) speak(auto);
    renderBot();
  }

  // ---------- Floating scam helper (bottom right) ----------
  // The same helper as the Helper tab, in a small panel you can open from any screen.
  let botOpen = false;
  const CAT = '<img src="/static/icons/cat-ranger.svg" alt="" class="cat" />'; // Cat Ranger, the helper's face
  function renderBot() {
    const phone = $("#phone");
    const hide = ["onboarding", "alert", "chat"].includes(route);
    if (hide) botOpen = false;
    let fab = $("#botFab"), panel = $("#botPanel");
    if (!fab) {
      fab = document.createElement("button");
      fab.id = "botFab"; fab.className = "bot-fab"; fab.setAttribute("aria-controls", "botPanel");
      fab.addEventListener("click", () => { botOpen = !botOpen; renderBot(); if (botOpen) $("#chatIn")?.focus(); else fab.focus(); });
      phone.append(fab);
    }
    fab.hidden = hide;
    fab.setAttribute("aria-expanded", String(botOpen));
    fab.setAttribute("aria-label", t("chat_title"));
    fab.innerHTML = botOpen ? '<span aria-hidden="true">✕</span>' : CAT;
    if (!botOpen) { panel && panel.remove(); return; }
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "botPanel"; panel.className = "bot-panel"; panel.setAttribute("role", "dialog");
      phone.append(panel);
    }
    panel.setAttribute("aria-label", t("chat_title"));
    viewChat(panel);
  }

  function renderTabs() {
    const bar = $("#tabbar");
    const hidden = route === "onboarding" || route === "alert";
    bar.classList.toggle("hidden", hidden);
    if (hidden) return;
    const tabs = [["home", "home"], ["people", "users"], ["chat", "chat"], ["learn", "learn"], ["me", "me"]];
    bar.innerHTML = tabs.map(([r, ic]) =>
      `<button class="tab" data-go="${r}" ${route === r || (r === "me" && route === "accessibility") ? 'aria-current="page"' : ""}>${icon(ic)}<span>${esc(r === "accessibility" ? "Accessibility" : r === "me" ? t("me_title") : t("nav_" + r))}</span></button>`).join("");
  }

  // ---------- Home ----------
  // What scam callers commonly say (ScamShield / SPF scam types, in easy words).
  const TOPICS = [
    ["money", "💸"], ["otp", "🔑"], ["police", "👮"], ["prize", "🎁"], ["friend", "🙊"], ["link", "🔗"],
  ];
  // Scam-related help lines only.
  const LINES = [
    ["1799", "line_1799", "🛡️", "#fff4b1"],
    ["1800 255 0000", "line_police", "👮", "#e3f5fc"],
    ["6479 5655", "line_minds", "🏠", "#e2f6ee"],
  ];

  function viewHome(el) {
    const hello = t("hi", { name: S.name || t("friend") });
    el.innerHTML = `
      <div class="row home-head">
        ${avatar(S.name || "🙂")}
        <span class="hello">${esc(hello)}</span>
        <span class="spacer"></span>
        <button class="icon-btn coral" data-go="chat" aria-label="${esc(t("chat_title"))}">${icon("shield")}</button>
      </div>
      <section class="hero">
        <h1 class="urgent">${esc(t("urgent"))}</h1>
        <div class="need head">${t("needHelp")}</div>
        <p class="hint">${esc(t("holdHint"))} ${sayBtn(t("needHelpSay") + " " + t("holdHint"))}</p>
      </section>
      <div class="sos-wrap">
        <button class="sos" id="sos" aria-label="${esc(t("holdHint"))}">
          <span class="core"><span class="knob">${icon("hangup")}</span></span>
        </button>
      </div>
      <button class="link-btn tap-instead" id="tapHelp">${esc(t("tapInstead"))}</button>
      <div class="hold-status" id="holdStatus"></div>
      <div class="rule"><span aria-hidden="true">✋</span><b>${esc(t("rule"))}</b>${sayBtn(t("rule"))}</div>

      <div class="card check-card" id="checkCard">
        <div class="title-row"><h2 style="font-size:1.2em;flex:1">${icon("search")} Pause &amp; Check</h2>${sayBtn(t("checkTitle") + ". " + t("sub_" + checkTab))}</div>
        <div class="seg cols-3" style="margin:8px 0">
          ${["number", "message", "link"].map((k) => `<button data-checktab="${k}" aria-pressed="${checkTab === k}">${esc(t("tab_" + k))}</button>`).join("")}
        </div>
        <p class="sub" style="margin-bottom:12px">${esc(t("sub_" + checkTab))}</p>
        <div class="check-privacy card" id="checkPrivacy" ${checkPrivacyAcknowledged ? "hidden" : ""}><b>Privacy first</b><p>We check only this on your device. Nothing is opened, called or shared automatically.</p><button class="btn ghost" id="privacyOk" type="button">OK, I understand</button></div>
        <form id="checkForm" class="stack">
          <label class="field"><span class="sr">${esc(t("tab_" + checkTab))}</span>
            ${checkTab === "message" ? `<textarea id="checkNum" rows="3" maxlength="2000" autocomplete="off"></textarea>`
              : `<input id="checkNum" type="${checkTab === "number" ? "tel" : "text"}" inputmode="${checkTab === "number" ? "tel" : "url"}" maxlength="2000" autocomplete="off" spellcheck="false" placeholder="${checkTab === "number" ? "+65 9123 4567" : "example.com"}" />`}
          </label>
          <button class="btn" type="submit">${esc(t("checkBtn"))}</button>
        </form>
        <div id="checkResult" style="margin-top:12px"></div>
      </div>

      <div class="section-h std"><h2>${esc(t("quickHelp"))}</h2>${sayBtn(t("quickHelp"))}</div>
      <div class="qc-grid std">
        ${TOPICS.map(([k, e]) => `
          <button class="qc c-${k}" data-topic="${k}">
            <span class="go">${icon("arrow")}</span>
            <span class="emoji" aria-hidden="true">${e}</span>
            <span class="t">${esc(t("qc_" + k + "_t"))}</span>
            <span class="d">${esc(t("qc_" + k + "_d"))}</span>
          </button>`).join("")}
      </div>

      <div class="section-h"><h2>${esc(t("helpLines"))}</h2>${sayBtn(t("helpLines"))}</div>
      <div class="stack">
        ${LINES.map(([num, key, e, bg]) => `
          <button class="line" data-line="${num}" data-label="${key}">
            <span class="ico" style="background:${bg}" aria-hidden="true">${e}</span>
            <span class="lbl"><b>${esc(num)}</b><span>${esc(t(key))}</span></span>
            <span class="ph">${icon("phone")}</span>
          </button>`).join("")}
      </div>`;
    const privacyOk = $("#privacyOk", el);
    if (privacyOk) privacyOk.addEventListener("click", () => { checkPrivacyAcknowledged = true; $("#checkPrivacy", el).hidden = true; });
    setupHold($("#sos", el));
    $("#checkForm", el).addEventListener("submit", (e) => { e.preventDefault(); runCheck($("#checkNum").value); });
    $("#tapHelp", el).addEventListener("click", () => startHelp("call"));
    return `${t("needHelpSay")} ${t("rule")}`;
  }

  // On-device check. Nothing is sent or saved unless the user presses "Save".
  const LIGHT = { green: "✅", amber: "⏸️", red: "🛑" };
  function runCheck(value) {
    const out = $("#checkResult");
    if (!checkPrivacyAcknowledged) { toast("Please tap OK on the privacy note before checking."); return; }
    const r = checkTab === "number" ? Risk.number(value, S.contacts) : Risk[checkTab](value);
    if (!r) { out.innerHTML = `<p class="flash error" role="status">⚠️ ${esc(t("invalid"))}</p>`; return; }
    showResult(r, checkTab, true);
  }

  // The light only ever goes up: checklist answers can raise it to red, never lower it.
  function showResult(r, kind, first) {
    const out = $("#checkResult");
    const head = t(r.key, { name: r.name }), tip = t(r.key + "Tip"), word = t("light_" + r.risk);
    const category = kind === "number" ? "call" : kind;
    const signs = (r.signs || []).map((s) => `<li>${esc(t("sign_" + s))}</li>`).join("");
    const raise = () => { if (r.risk !== "red") showResult({ ...r, risk: "red", key: "raised" }, kind); };
    out.innerHTML = `<div class="result ${r.risk}" role="status">
      <span class="light ${r.risk}">${LIGHT[r.risk]} ${esc(word)}</span>
      <div class="row"><b style="flex:1">${esc(head)}</b>${sayBtn(word + ". " + head + " " + tip)}</div>
      <p>${esc(tip)}</p>
      ${signs ? `<div class="signs"><b>${esc(t("signsFound"))}</b><ul>${signs}</ul></div>` : ""}
      ${kind === "number" && !S.contacts.length && r.risk !== "green" ? `<p class="note">👥 ${esc(t("noContacts"))} <button class="link-btn" data-go="people">${esc(t("addPerson"))}</button></p>` : ""}
      <p class="sub" style="margin:8px 0">📱 ${esc(t("onDevice"))}</p>
      ${S.guidance === "extra" ? `<p class="note">Take your time. You can hang up, contact the organisation using an official number, or ask someone you trust.</p>` : ""}
      <div class="stack">
        ${r.risk === "green" ? "" : `<button class="btn" id="askHelp">${icon("users")} ${esc(t("askHelp"))}</button>`}
        <button class="btn ghost" id="checklist">❓ ${esc(t("checklist"))}</button>
        ${kind === "number" ? "" : `<button class="btn ghost" id="official">🏛️ ${esc(t("official"))}</button>`}
        ${r.risk === "green" ? "" : `<button class="btn ghost" id="practise">🎓 ${esc(t("pr_fromCheck"))}</button>`}
        <button class="btn ghost" id="saveCheck">${icon("plus")} ${esc(t("saveCheck"))}</button>
      </div></div>`;
    const ask = $("#askHelp", out);
    ask && ask.addEventListener("click", () => startHelp(category));
    $("#checklist", out).addEventListener("click", () => checklist(category, 1, raise));
    const off = $("#official", out);
    off && off.addEventListener("click", officialWay);
    const pr = $("#practise", out);
    pr && pr.addEventListener("click", () => startPractice(CHECK_TOPIC[kind]));
    $("#saveCheck", out).addEventListener("click", async (e) => {
      if (!account.user) return toast(t("signInFirst"));
      const b = e.currentTarget;
      b.disabled = true;
      try { await post("/api/checks", { kind, masked: r.masked, risk: r.risk }); toast(t("saved")); }
      catch { b.disabled = false; toast(t("failed")); }
    });
    if (S.autoRead) speak(`${word}. ${head} ${tip}`);
    if (!first) out.scrollIntoView({ block: "nearest" });
  }

  // UC-03 A4: three ways to check with the real company yourself.
  function officialWay() {
    const steps = ["off1", "off2", "off3"].map((k) => t(k));
    openSheet(`<div class="title-row"><h2 style="flex:1">🏛️ ${esc(t("official"))}</h2>${sayBtn(t("official") + ". " + steps.join(" "))}</div>
      <ol class="steps">${steps.map((s, i) => `<li><span aria-hidden="true">${["📱", "⌨️", "📞"][i]}</span>${esc(s)}</li>`).join("")}</ol>
      <button class="btn" data-close>${esc(t("done"))}</button>`);
  }

  // Safety checklist: one yes/no question at a time. A "yes" stops straight away.
  function checklist(category, n = 1, raise) {
    const checklistLimit = (S.simpleView || account.user?.support_level === "simple") ? 2 : 3;
    const end = n === 0 || n > checklistLimit;
    const text = n === 0 ? t("cl_red") : end ? t("cl_amber") : t("cl" + n);
    openSheet(`<div class="title-row"><h2 style="flex:1">${end ? (n === 0 ? "🛑" : "⏸️") : n + " / " + checklistLimit} ${esc(text)}</h2>${sayBtn(text)}</div>
      <div class="stack" style="margin-top:14px">${end
        ? `<button class="btn" id="clHelp">${esc(t("askHelp"))}</button><button class="btn ghost" data-close>${esc(t("done"))}</button>`
        : `<button class="btn ghost" id="clYes">${esc(t("yes"))}</button><button class="btn ghost" id="clNo">${esc(t("no"))}</button><button class="btn ghost" id="clUnsure">I am not sure</button>`}</div>`, (sheet) => {
      if (end) return $("#clHelp", sheet).addEventListener("click", () => { closeSheet(); startHelp(category); });
      $("#clYes", sheet).addEventListener("click", () => { raise && raise(); checklist(category, 0, raise); });
      $("#clNo", sheet).addEventListener("click", () => checklist(category, n + 1, raise));
      $("#clUnsure", sheet).addEventListener("click", () => { closeSheet(); startHelp(category); });
    });
  }

  // Press-and-hold 3 s: prevents accidental alerts but stays a single gesture.
  function setupHold(btn) {
    const HOLD = 3000;
    let start = 0, raf = 0, fired = false;
    const status = $("#holdStatus");
    const tick = () => {
      const p = Math.min((performance.now() - start) / HOLD, 1);
      btn.style.setProperty("--p", p);
      if (p >= 1) { fired = true; stop(false); navigator.vibrate && navigator.vibrate([200, 100, 200]); startHelp("call"); return; }
      raf = requestAnimationFrame(tick);
    };
    const begin = (e) => {
      if (start) return;
      e.preventDefault();
      fired = false; start = performance.now();
      btn.classList.add("holding");
      status.textContent = t("holding");
      navigator.vibrate && navigator.vibrate(40);
      raf = requestAnimationFrame(tick);
    };
    const stop = (early = true) => {
      if (!start) return;
      const held = performance.now() - start;
      cancelAnimationFrame(raf); start = 0;
      btn.classList.remove("holding");
      btn.style.setProperty("--p", 0);
      status.textContent = "";
      if (early && !fired && held > 150) toast(t("holdCancel"));
    };
    btn.addEventListener("pointerdown", begin);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, () => stop()));
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    btn.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) begin(e); });
    btn.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") stop(); });
  }

  // ---------- Ask for help: preview, choose who, confirm, then send ----------
  const SPOTS = [[20, 22], [80, 20], [9, 60], [91, 62], [32, 90], [70, 90]];

  const NO_REPLY = 10 * 60 * 1000;
  function startHelp(category) { help = { category, picked: null, phase: "preview" }; go("alert"); }

  // Signed in with sharing on: tell supporters in the app. Otherwise: text safe people saved on this phone.
  function helpOptions() {
    if (account.user && account.user.sharing !== "on") return { mode: "off", people: [] };
    const sup = account.supporters.filter((s) => s.can.includes(help.category));
    if (sup.length) return { mode: "app", people: sup.slice(0, SPOTS.length).map((s) => ({ id: s.id, name: s.label })) };
    return { mode: "sms", people: S.contacts.slice(0, SPOTS.length).map((c, id) => ({ id, name: c.name, phone: c.phone })) };
  }

  function viewAlert(el) {
    if (!help) help = { category: "call", picked: null, phase: "preview" };
    const { mode, people } = help.options || helpOptions();
    if (!help.picked) help.picked = new Set(people.length === 1 ? [people[0].id] : []);
    const name = (account.user && account.user.name) || S.name || t("friend");
    const preview = help.phase === "preview";
    const shared = mode === "sms" ? t("smsBody") : t("share_" + help.category, { name });
    const status = { sending: t("sending"), failed: t("sendFail"), sms: t("smsOpened") }[help.phase]
      || (help.phase === "sent" ? (help.status === "sent" ? t(Date.now() - help.sentAt >= NO_REPLY ? "noReply" : help.seen ? "st_seen" : "st_sent") : t("st_" + help.status)) : "");
    const sub = !preview ? status : people.length ? t("chooseWho") : t(mode === "off" ? "sharingOff" : "nobody");
    el.innerHTML = `
      <div class="alert">
        <div class="top">
          <button class="icon-btn back" id="alertBack" aria-label="${esc(t("back"))}">${icon("back")}</button>
          ${sayBtn(t("rule") + " " + sub)}
        </div>
        <h1>${esc(t("alertTitle"))}</h1>
        <p role="status"><b>${esc(sub)}</b></p>
        ${people.length ? `<div class="radar">
          <span class="ring" style="width:100%;height:100%"></span>
          <span class="ring" style="width:68%;height:68%"></span>
          <span class="ring" style="width:40%;height:40%"></span>
          ${help.phase === "sending" ? `<span class="pulse"></span>` : ""}
          <span class="center">${icon("radio")}</span>
          ${people.map((c, i) => `
            <button class="person ${help.picked.has(c.id) ? "sent" : ""}" style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%" data-pick="${c.id}" aria-pressed="${help.picked.has(c.id)}" ${preview ? "" : "disabled"}>
              ${avatar(c.name)}<span>${help.picked.has(c.id) ? "✅ " : ""}${esc(c.name)}</span>
            </button>`).join("")}
        </div>` : ""}
        <div class="actions">
          ${preview && people.length ? `<div class="share-box"><b>👀 ${esc(t("shareTitle"))}</b><p>“${esc(shared)}”</p><p>🔒 ${esc(t("shareNot"))}</p></div>
          <button class="btn white" id="sendHelp" ${help.picked.size ? "" : "disabled"}>${icon("send")} ${esc(t(mode === "sms" ? "confirmSms" : "confirmSend"))}</button>` : ""}
          <button class="btn coral" data-line="1799" data-label="line_1799">${icon("shield")} ${esc(t("call1799"))}</button>
          <button class="btn outline-white" id="imOk">${icon("check")} ${esc(t("imOk"))}</button>
        </div>
      </div>`;

    el.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => {
      const id = +b.dataset.pick;
      help.picked.has(id) ? help.picked.delete(id) : help.picked.add(id);
      render();
    }));
    $("#alertBack", el).addEventListener("click", () => { const quiet = help.phase === "preview"; go("home"); if (quiet) toast(t("notSent")); });
    const send = $("#sendHelp", el);
    send && send.addEventListener("click", () => sendHelp(mode, people));
    $("#imOk", el).addEventListener("click", async () => {
      if (help.id) {
        try { await post(`/api/alerts/${help.id}/ok`, {}); } catch { return toast(t("failed")); }
      }
      go("home");
      toast(t("wellDone"), true);
    });
    return preview ? `${t("rule")} ${sub}` : status;
  }

  async function sendHelp(mode, people) {
    const mine = help, chosen = people.filter((p) => mine.picked.has(p.id));
    mine.options = { mode, people };
    const show = (phase) => { mine.phase = phase; if (help === mine && route === "alert") render(); };
    if (mode === "sms") {
      show("sms");
      location.href = `sms:${chosen.map((c) => dialable(c.phone)).join(",")}?body=${encodeURIComponent(t("smsBody"))}`;
      return;
    }
    show("sending");
    try {
      const r = await post("/api/alerts", { category: mine.category, request: "call_me", supporters: chosen.map((c) => c.id) });
      Object.assign(mine, { id: r.id, status: "sent", seen: false, sentAt: Date.now() });
      show("sent");
      // UC-02 E3: if nobody picks it up, point to the hotline.
      setTimeout(() => { if (help === mine && route === "alert" && mine.status === "sent" && !$("#modal-root").innerHTML) render(); }, NO_REPLY);
      pollHelp(mine);
    } catch { show("failed"); }
  }

  // Only runs while the user is on the alert screen.
  function pollHelp(mine) {
    setTimeout(async () => {
      if (help !== mine || route !== "alert") return;
      try {
        const r = await (await fetch("/api/alerts/" + mine.id)).json();
        if (r.status && (r.status !== mine.status || r.seen !== mine.seen)) {
          Object.assign(mine, r);
          if (help === mine && route === "alert" && !$("#modal-root").innerHTML) render();
        }
      } catch { /* try again */ }
      pollHelp(mine);
    }, 5000);
  }

  // ---------- People: safe contacts ----------
  const RELS = ["family", "friend", "teacher", "carer", "minds"];

  function viewPeople(el) {
    const list = S.contacts.length
      ? S.contacts.map((c, i) => `
          <div class="card person-card">
            ${avatar(c.name)}
            <div class="who">
              <div class="nm">${esc(c.name)}</div>
              <div class="meta">${esc(c.phone)} · <span class="chip">${esc(t("rel_" + c.rel))}</span></div>
            </div>
            <button class="icon-btn call-mini" data-callperson="${i}" aria-label="${esc(t("callBtn"))} ${esc(c.name)}">${icon("phone")}</button>
            <button class="icon-btn del-mini" data-del="${i}" aria-label="${esc(t("remove"))} ${esc(c.name)}">${icon("x")}</button>
          </div>`).join("")
      : `<div class="empty"><span class="emoji">👥</span>${esc(t("noPeople"))}</div>`;

    el.innerHTML = `
      <div class="title-row"><h1>${esc(t("people_title"))}</h1>${sayBtn(t("people_title") + ". " + t("people_sub"))}</div>
      <p class="sub">${esc(t("people_sub"))}</p>
      <div class="stack">${list}</div>
      <div class="stack" style="margin-top:14px">
        <button class="btn" id="addBtn">${icon("plus")} ${esc(t("addPerson"))}</button>
        <button class="btn ghost" id="syncBtn">${icon("sync")} ${esc(t("syncPhone"))}</button>
      </div>`;

    $("#addBtn", el).addEventListener("click", openAddPerson);
    $("#syncBtn", el).addEventListener("click", syncContacts);
    return `${t("people_title")}. ${t("people_sub")}`;
  }

  function openAddPerson() {
    openSheet(`
      <div class="title-row"><h2 style="flex:1">${esc(t("addPerson"))}</h2>${sayBtn(t("addPerson"))}</div>
      <form id="addForm" class="stack" style="margin-top:12px">
        <label class="field">${esc(t("name"))}<input name="name" autocomplete="name" required /></label>
        <label class="field">${esc(t("phone"))}<input name="phone" type="tel" inputmode="tel" required /></label>
        <label class="field">${esc(t("relation"))}
          <select name="rel">${RELS.map((r) => `<option value="${r}">${esc(t("rel_" + r))}</option>`).join("")}</select>
        </label>
        <button class="btn" type="submit">${icon("check")} ${esc(t("save"))}</button>
        <button class="btn ghost" type="button" data-close>${esc(t("cancel"))}</button>
      </form>`, (sheet) => {
      const f = $("#addForm", sheet);
      f.name.focus();
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = f.name.value.trim(), phone = f.phone.value.trim();
        if (!name || !digits(phone)) return toast(t("needNamePhone"));
        S.contacts.push({ name, phone, rel: f.rel.value });
        save(); closeSheet(); render(); toast(t("wellDone"), true);
      });
    });
  }

  // Contact Picker API (Chrome on Android). In the APK build this becomes a native contacts plugin.
  async function syncContacts() {
    if (!("contacts" in navigator && "select" in navigator.contacts)) return toast(t("syncUnsupported"));
    try {
      const picked = await navigator.contacts.select(["name", "tel"], { multiple: true });
      let n = 0;
      for (const p of picked) {
        const phone = (p.tel || [])[0];
        const name = (p.name || [])[0] || phone;
        if (phone && !S.contacts.some((c) => sameNumber(c.phone, phone))) { S.contacts.push({ name, phone, rel: "family" }); n++; }
      }
      save(); render(); toast(t("syncDone", { n }));
    } catch { /* user cancelled */ }
  }

  // ---------- Scam helper chat ----------
  // Draft: guided picture-flow + keyword matching. Swap `reply()` for an LLM call via a backend later,
  // keeping the same easy-read, scam-only rules in the system prompt.
  const FLOWS = {
    start: { say: "chat_hello", opts: TOPICS.map(([k, e]) => [`${e} ${"qc_" + k + "_t"}`, k]) },
    money: { say: "bot_money", opts: [["opt_people", "go:alert", 1], ["opt_call1799", "call:1799"]] },
    otp: { say: "bot_otp", opts: [["opt_gave", "gave"], ["opt_call1799", "call:1799"]] },
    gave: { say: "bot_gave", opts: [["opt_call1799", "call:1799", 1], ["opt_people", "go:alert"]] },
    police: { say: "bot_police", opts: [["opt_check", "go:check"], ["opt_report", "call:1800 255 0000"]] },
    prize: { say: "bot_prize", opts: [["opt_practice", "go:practice"], ["opt_again", "start"]] },
    friend: { say: "bot_friend", opts: [["opt_check", "go:check"], ["opt_people", "go:people"]] },
    link: { say: "bot_link", opts: [["opt_learn", "go:learn"], ["opt_call1799", "call:1799"]] },
    unknown: { say: "bot_unknown", opts: null },
  };
  const KEYWORDS = {
    otp: /otp|password|pin|code|singpass|密码|验证码|kata laluan|kod|கடவுச்சொல்|குறியீடு/i,
    money: /money|pay|transfer|bank account|\$|cash|钱|转账|付|wang|bayar|pindah|பணம்|செலுத்து/i,
    police: /police|bank|government|court|officer|ica|mom|cpf|iras|警察|银行|政府|法院|polis|bank|kerajaan|mahkamah|காவல்|வங்கி|அரசு/i,
    prize: /prize|won|win|lucky|gift|lottery|奖|中奖|礼物|hadiah|menang|பரிசு|வென்ற/i,
    friend: /guess|friend|new phone|new number|猜|朋友|新手机|teka|kawan|telefon baru|நண்பர்|புதிய/i,
    link: /link|click|download|app|apk|parcel|链接|点击|下载|包裹|pautan|klik|muat turun|bungkusan|இணைப்பு|கிளிக்|பதிவிறக்க/i,
  };

  function botSay(flowKey) {
    const f = FLOWS[flowKey];
    chatLog.push({ who: "bot", key: f.say, opts: f.opts || FLOWS.start.opts });
  }

  function chatTopic(k) {
    chatLog.forEach((m) => (m.opts = null));
    if (TOPICS.some(([tk]) => tk === k)) chatLog.push({ who: "me", key: "qc_" + k + "_d" });
    botSay(k);
  }

  function chatOption(val, labelKey) {
    if (val.startsWith("call:")) { const n = val.slice(5); return confirmCall(n, n); }
    if (val === "go:check") {
      checkTab = "number";
      go("home");
      setTimeout(() => { $("#screen").scrollTo({ top: $("#checkCard").offsetTop - 12, behavior: "smooth" }); $("#checkNum").focus({ preventScroll: true }); }, 50);
      return;
    }
    if (val === "go:practice") { quiz = { i: 0, score: 0, answer: null }; return go("learn"); }
    if (val === "go:alert") return startHelp("call");
    if (val.startsWith("go:")) return go(val.slice(3));
    if (TOPICS.some(([k]) => k === val)) { chatTopic(val); return render(); }
    chatLog.forEach((m) => (m.opts = null));
    if (val !== "start" && labelKey) chatLog.push({ who: "me", key: labelKey });
    botSay(val);
    render();
  }

  function reply(text) {
    const k = Object.keys(KEYWORDS).find((k) => KEYWORDS[k].test(text)) || "unknown";
    chatLog.forEach((m) => (m.opts = null));
    chatLog.push({ who: "me", text });
    botSay(k);
  }

  function viewChat(el) {
    if (!chatLog.length) botSay("start");
    const last = chatLog[chatLog.length - 1];
    const msgText = (m) => (m.text != null ? m.text : t(m.key));
    const optLabel = (k) => k.replace(/qc_\w+_t/, (m) => t(m)).replace(/^opt_\w+$/, (m) => t(m));
    el.innerHTML = `
      <div class="chat">
        <div class="chat-head row">
          <span class="bot-face" aria-hidden="true">${CAT}</span>
          <h1 style="font-size:1.35em;flex:1">${esc(t("chat_title"))}</h1>
        </div>
        <div class="msgs" id="msgs">
          ${chatLog.map((m) => `<div class="msg ${m.who}">${m.who === "bot" ? sayBtn(msgText(m)) : ""}<span class="txt">${esc(msgText(m))}</span></div>`).join("")}
        </div>
        ${last && last.opts ? `<div class="opts">${last.opts.map(([k, v, danger]) =>
          `<button class="opt ${danger ? "danger" : ""}" data-opt="${v}" data-label="${esc(k)}">${esc(optLabel(k))}</button>`).join("")}</div>` : ""}
        <p class="chat-tip">🔒 ${esc(t("noSensitive"))}</p>
        <form class="chat-input" id="chatForm">
          <input id="chatIn" placeholder="${esc(t("chat_placeholder"))}" aria-label="${esc(t("chat_placeholder"))}" autocomplete="off" />
          <button class="icon-btn" style="background:var(--blue);color:#fff;width:52px;height:52px" aria-label="${esc(t("send"))}">${icon("send")}</button>
        </form>
      </div>`;
    const msgs = $("#msgs", el);
    msgs.scrollTop = msgs.scrollHeight;
    $("#chatForm", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("#chatIn").value.trim();
      if (!v) return;
      const safe = Risk.redact(v); // private numbers are never kept or shown
      if (safe !== v) toast("🔒 " + t("hidden"));
      reply(safe); render(); $("#chatIn").focus();
    });
    return last && last.who === "bot" ? t(last.key) : null;
  }

  // ---------- Learn: scam signs, A-C-T, practice quiz ----------
  const SIGNS = [["money", "💸"], ["otp", "🔑"], ["gov", "👮"], ["prize", "🎁"], ["rush", "⏰"], ["secret", "🤫"]];
  const QUIZ = [["q1", "scam", "👮"], ["q2", "safe", "👩"], ["q3", "scam", "🎁"], ["q4", "scam", "🙊"], ["q5", "safe", "👩‍🏫"], ["q6", "scam", "📦"]];

  function viewLearn(el) {
    if (practice) return viewPractice(el);
    if (quiz) return viewQuiz(el);
    el.innerHTML = `
      <div class="title-row"><h1>${esc(t("learn_title"))}</h1>${sayBtn(t("learn_title"))}</div>
      <div class="section-h" style="margin-top:8px"><h2>${esc(t("learn_sub"))}</h2>
        ${sayBtn(t("learn_sub") + " " + SIGNS.map(([k]) => t("sign_" + k)).join(". "))}</div>
      <div class="sign-grid">
        ${SIGNS.map(([k, e]) => `<div class="sign"><span class="emoji" aria-hidden="true">${e}</span><span>${esc(t("sign_" + k))}</span></div>`).join("")}
      </div>

      <div class="section-h"><h2>${esc(t("act_title"))}</h2>${sayBtn(t("act_title") + ". " + t("act_a") + " " + t("act_c") + " " + t("act_t"))}</div>
      <div class="stack">
        ${["a", "c", "t"].map((k) => `
          <div class="act">
            <span class="letter">${k.toUpperCase()}</span>
            <div><b>${esc(t("act_" + k + "_w"))}</b><span>${esc(t("act_" + k))}</span></div>
          </div>`).join("")}
      </div>

      <div class="section-h"><h2>🎓 ${esc(t("pr_title"))}</h2>${sayBtn(t("pr_title") + ". " + t("pr_sub"))}</div>
      <p class="sub">${esc(t("pr_sub"))}</p>
      <div class="topic-grid">
        ${PRACTICE.map(([k, e]) => `<button class="topic" data-practice="${k}"><span class="emoji" aria-hidden="true">${e}</span><span>${esc(t("pt_" + k))}</span><span class="stars">${stars((S.practice || {})[k] || 0)}</span></button>`).join("")}
        <button class="topic stars-tile" id="myStars"><span class="emoji" aria-hidden="true">⭐</span><span>${esc(t("pr_stars"))}</span></button>
      </div>

      <div class="card practice-card">
        <span class="emoji" aria-hidden="true">🎯</span>
        <div class="title-row" style="justify-content:center"><h2>${esc(t("practice"))}</h2>${sayBtn(t("practice_sub"))}</div>
        <p class="sub" style="text-align:center">${esc(t("practice_sub"))}</p>
        <button class="btn coral" id="startQuiz">${esc(t("practiceStart"))} ${icon("arrow")}</button>
      </div>`;
    $("#startQuiz", el).addEventListener("click", () => { quiz = { i: 0, score: 0, answer: null }; render(); });
    el.querySelectorAll("[data-practice]").forEach((b) => b.addEventListener("click", () => startPractice(b.dataset.practice)));
    $("#myStars", el).addEventListener("click", () => { practice = { view: "stars" }; render(); });
    return t("learn_title");
  }

  function viewQuiz(el) {
    const all = [...QUIZ, ...account.lessons.map((l) => [null, l.answer, "💡", l])];
    const total = all.length;
    if (quiz.i >= total) {
      const msg = t("score", { n: quiz.score, total });
      el.innerHTML = `
        <div class="quiz-end">
          <span class="emoji" aria-hidden="true">${quiz.score === total ? "🏆" : "⭐"}</span>
          <div class="title-row" style="justify-content:center"><h1>${esc(msg)}</h1>${sayBtn(msg)}</div>
          <p class="rule" style="justify-content:center"><b>${esc(t("rule"))}</b></p>
          <div class="stack" style="width:100%">
            <button class="btn" id="again">${esc(t("tryAgain"))}</button>
            <button class="btn ghost" id="doneQuiz">${esc(t("done"))}</button>
          </div>
        </div>`;
      $("#again", el).addEventListener("click", () => { quiz = { i: 0, score: 0, answer: null }; render(); });
      $("#doneQuiz", el).addEventListener("click", () => { quiz = null; render(); });
      return msg;
    }
    const [qk, correct, e, lesson] = all[quiz.i];
    const question = lesson ? lesson.scenario : t(qk), why = lesson ? lesson.why : t(qk + "_why");
    const a = quiz.answer;
    const right = a === correct;
    el.innerHTML = `
      <div class="row" style="margin-bottom:10px">
        <button class="icon-btn" id="quitQuiz" aria-label="${esc(t("back"))}">${icon("back")}</button>
        <span class="spacer"></span>
        <span class="chip">${esc(t("q_of", { n: quiz.i + 1, total }))}</span>
      </div>
      <div class="dots" style="margin:4px 0 16px">${all.map((_, i) => `<span class="${i === quiz.i ? "on" : ""}"></span>`).join("")}</div>
      <div class="quiz-q">
        <span class="emoji" aria-hidden="true">${e}</span>
        <p>${esc(question)}</p>
        ${sayBtn(question)}
      </div>
      ${a ? `
        <div class="result ${right ? "ok" : "warn"}" style="margin-top:16px">
          <div class="row"><span class="big" aria-hidden="true">${right ? "🎉" : "🤔"}</span><b style="flex:1">${esc(right ? t("right") : t("wrong"))}</b>${sayBtn((right ? t("right") : t("wrong")) + " " + why)}</div>
          <p>${esc(why)}</p>
        </div>
        <button class="btn" id="nextQ" style="margin-top:16px">${esc(t("next"))} ${icon("arrow")}</button>` : `
        <div class="answer-row">
          <button class="answer scam" data-answer="scam"><span aria-hidden="true">🚫</span>${esc(t("isScam"))}</button>
          <button class="answer safe" data-answer="safe"><span aria-hidden="true">✅</span>${esc(t("isSafe"))}</button>
        </div>`}`;
    $("#quitQuiz", el).addEventListener("click", () => { quiz = null; render(); });
    el.querySelectorAll("[data-answer]").forEach((b) => b.addEventListener("click", () => {
      quiz.answer = b.dataset.answer;
      if (quiz.answer === correct) { quiz.score++; navigator.vibrate && navigator.vibrate(60); }
      render();
      if (S.autoRead) speak(`${quiz.answer === correct ? t("right") : t("wrong")} ${why}`);
    }));
    const nx = $("#nextQ", el);
    nx && nx.addEventListener("click", () => { quiz.i++; quiz.answer = null; render(); });
    return a ? null : question;
  }

  // ---------- Scam Practice Mode (UC-04 / UC-05) ----------
  // Pretend scenarios only: fictional senders, .example sites, fictional number ranges.
  // Nothing here sends, calls or saves to the server. Stars stay on this phone.
  const PRACTICE = [["gaming", "🎮", "message"], ["job", "💼", "message"], ["bank", "🏦", "call"], ["love", "💌", "message"], ["gov", "👮", "call"]];
  const CHECK_TOPIC = { number: "gov", message: "bank", link: "gaming" };
  const stars = (n) => "<i>⭐</i>".repeat(n) + "<i>☆</i>".repeat(3 - n);

  function startPractice(topic) { practice = { view: "play", topic, phase: "ask", risky: false }; route === "learn" ? render() : go("learn"); }

  function viewPractice(el) {
    const done = S.practice || {};
    if (practice.view === "stars") {
      const known = PRACTICE.filter(([k]) => done[k]);
      el.innerHTML = `
        <div class="row" style="margin-bottom:10px">
          <button class="icon-btn" id="prBack" aria-label="${esc(t("back"))}">${icon("back")}</button>
          <div class="title-row" style="flex:1"><h1>${esc(t("pr_stars"))}</h1>${sayBtn(t("pr_stars"))}</div>
        </div>
        <div class="stack">${PRACTICE.map(([k, e]) => `
          <div class="card row"><span class="emoji-sm" aria-hidden="true">${e}</span><b style="flex:1">${esc(t("pt_" + k))}</b><span class="stars" aria-label="${done[k] || 0} / 3">${stars(done[k] || 0)}</span></div>`).join("")}
        </div>
        <div class="section-h"><h2>${esc(t("pr_tricks"))}</h2>${sayBtn(t("pr_tricks") + ". " + known.map(([k]) => t("ps_" + k + "_tip")).join(" "))}</div>
        ${known.length ? `<div class="stack">${known.map(([k]) => `<div class="trick">💡 <span>${esc(t("ps_" + k + "_tip"))}</span>${sayBtn(t("ps_" + k + "_tip"))}</div>`).join("")}</div>`
          : `<div class="empty"><span class="emoji">⭐</span>${esc(t("pr_none"))}</div>`}
        <p class="sub" style="margin:14px 0">📱 ${esc(t("pr_onDevice"))}</p>
        ${known.length ? `<button class="btn ghost" id="prReset">${esc(t("pr_reset"))}</button>` : ""}`;
      $("#prBack", el).addEventListener("click", () => { practice = null; render(); });
      const reset = $("#prReset", el);
      reset && reset.addEventListener("click", () => openSheet(`
        <div class="title-row"><h2 style="flex:1">${esc(t("pr_resetQ"))}</h2>${sayBtn(t("pr_resetQ"))}</div>
        <div class="stack" style="margin-top:14px"><button class="btn danger" id="prResetYes">${esc(t("yes"))}</button><button class="btn ghost" data-close>${esc(t("no"))}</button></div>`,
        (sheet) => $("#prResetYes", sheet).addEventListener("click", () => { S.practice = {}; save(); closeSheet(); render(); })));
      return t("pr_stars");
    }

    const [k, e, kind] = PRACTICE.find(([key]) => key === practice.topic) || PRACTICE[0];
    const from = t("ps_" + k + "_from"), says = t("ps_" + k + "_say"), why = t("ps_" + k + "_why"), tip = t("ps_" + k + "_tip");
    const simple = document.documentElement.hasAttribute("data-simple");
    // Errorless learning: after a risky pick, only safe choices are offered.
    const choices = practice.risky || simple ? ["stop", "help"] : ["do", "stop", "help"];
    const p = practice;
    let body = "", read = "";
    if (p.phase === "done") {
      const head = p.choice === "help" ? t("pr_helpGood") : t("pr_great");
      body = `
        <div class="result green" role="status">
          <span class="light green">✅ ${esc(head)}</span>
          <p><b>${esc(t("pr_clue"))}:</b> ${esc(why)}</p>
          <div class="trick">💡 <span><b>${esc(t("pr_remember"))}:</b> ${esc(tip)}</span>${sayBtn(tip)}</div>
          <p class="stars big-stars" aria-label="${p.stars} / 3">${stars(p.stars)}</p>
          <p style="text-align:center"><b>${esc(t("pr_doneMsg"))}</b></p>
        </div>
        <div class="stack" style="margin-top:14px">
          <button class="btn" id="prAnother">${esc(t("pr_another"))}</button>
          <button class="btn ghost" data-go="home">${esc(t("nav_home"))}</button>
        </div>`;
      read = `${head} ${why} ${t("pr_remember")}: ${tip}`;
    } else {
      body = `
        ${p.risky ? `<div class="result amber" role="status"><b>🤔 ${esc(t("pr_pause"))}</b><p><b>${esc(t("pr_clue"))}:</b> ${esc(why)}</p></div>` : ""}
        <div class="title-row" style="margin:14px 0 8px"><h2 style="flex:1">${esc(t("pr_ask"))}</h2>${sayBtn(t("pr_ask"))}</div>
        <div class="stack">${choices.map((c) => `
          <button class="btn ${c === "do" ? "ghost" : c === "help" ? "coral" : ""}" data-pchoice="${c}">${{ do: "📲", stop: "✋", help: "🙋" }[c]} ${esc(t("ch_" + c))}</button>`).join("")}
        </div>`;
      read = p.risky ? `${t("pr_pause")} ${why}` : `${from}. ${says} ${t("pr_ask")}`;
    }
    el.innerHTML = `
      <div class="row" style="margin-bottom:8px">
        <button class="icon-btn" id="prBack" aria-label="${esc(t("back"))}">${icon("back")}</button>
        <span class="spacer"></span><span class="chip">${e} ${esc(t("pt_" + k))}</span>
      </div>
      <div class="pr-banner" role="note">🎓 ${esc(t("pr_banner"))}</div>
      <div class="fake ${kind}">
        ${kind === "call" ? `<div class="fake-top">📞 ${esc(t("pr_incoming"))}</div>` : `<div class="fake-top">💬 ${esc(t("tab_message"))}</div>`}
        <div class="fake-from">${esc(from)}</div>
        <div class="fake-say">${esc(says)}</div>
        ${sayBtn(from + ". " + says)}
      </div>
      ${body}`;
    $("#prBack", el).addEventListener("click", () => { practice = null; render(); });
    el.querySelectorAll("[data-pchoice]").forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.pchoice;
      if (c === "do") { p.risky = true; return render(); }
      // Three stars for a safe first choice, two if it took a second look. Never fewer.
      Object.assign(p, { phase: "done", choice: c, stars: p.risky ? 2 : 3 });
      S.practice = { ...(S.practice || {}), [k]: Math.max((S.practice || {})[k] || 0, p.stars) };
      save();
      navigator.vibrate && navigator.vibrate(60);
      render();
    }));
    const another = $("#prAnother", el);
    another && another.addEventListener("click", () => { practice = null; render(); });
    return read;
  }


  // ---------- Settings and Accessibility (UC-01) ----------
  const settingsValues = (p) => [
    ["Text size", ["Small", "Medium", "Large"][(+p.size || 1)-1] || "Small"],
    ["Simple View", p.simpleView ? "On" : "Off"],
    ["Read-aloud", p.autoRead ? "On" : "Off"],
    ["Language", LANGS[p.lang]?.label || "English"],
    ["Guidance", p.guidance === "extra" ? "Extra Guidance" : "Standard"],
  ];
  const settingsSummary = (p) =>
    settingsValues(p).map(([k,v])=>'<span class="settings-chip"><b>'+esc(k)+':</b> '+esc(v)+'</span>').join("");
  const exampleWarnings = {
    en: ["Stop. This may be a scam. Ask a safe person.", "Stop. This may be a scam. Do not send money. Hang up and ask someone you trust."],
    zh: ["停一停。这可能是诈骗。请向信任的人求助。", "停一停。这可能是诈骗。不要转账。挂断电话，并向信任的人求助。"],
    ms: ["Berhenti. Ini mungkin penipuan. Minta bantuan orang yang anda percayai.", "Berhenti. Ini mungkin penipuan. Jangan hantar wang. Tamatkan panggilan dan minta bantuan orang yang anda percayai."],
    ta: ["நிறுத்துங்கள். இது மோசடியாக இருக்கலாம். நம்பகமான ஒருவரிடம் உதவி கேளுங்கள்.", "நிறுத்துங்கள். இது மோசடியாக இருக்கலாம். பணம் அனுப்பாதீர்கள். அழைப்பை முடித்து, நம்பகமான ஒருவரிடம் உதவி கேளுங்கள்."],
  };
  const a11yLabel = {
    en: { title:"Accessibility & Support", sample:"Example warning", choose:"Change how SafeBuddy helps you." },
    zh: { title:"无障碍与辅助设置", sample:"警告示例", choose:"选择适合您的辅助设置。" },
    ms: { title:"Kebolehcapaian & Sokongan", sample:"Contoh amaran", choose:"Pilih cara SafeBuddy membantu anda." },
    ta: { title:"அணுகல்தன்மை மற்றும் உதவி", sample:"எச்சரிக்கை எடுத்துக்காட்டு", choose:"SafeBuddy உங்களுக்கு எப்படி உதவ வேண்டும் என்பதைத் தேர்ந்தெடுக்கவும்." },
  };

  function viewMe(el) {
    el.innerHTML = `
      <div class="title-row"><h1>${esc(t("me_title"))}</h1>${sayBtn(t("me_title"))}</div>
      <div class="stack" style="margin-top:16px">
        <div class="card settings-feature">
          <h2>Accessibility &amp; Support</h2>
          <p>Make SafeBuddy easier to read, understand and use.</p>
          <div class="settings-summary">${settingsSummary(S)}</div>
          <button class="btn" type="button" data-go="accessibility">Open Accessibility &amp; Support</button>
        </div>
        <div class="card"><label class="field">${esc(t("yourName"))}<input id="nameIn" value="${esc(S.name)}" autocomplete="given-name" /></label></div>
        <div class="card stack"><h2>Privacy &amp; Check History</h2>
          ${account.user ? '<a class="btn ghost" href="/checks">My Checks</a><a class="btn ghost" href="/supporters">Safe People &amp; Sharing</a>' : '<p class="sub">Sign in if you want to save and review your own checks.</p>'}
        </div>
        <div class="card stack"><h2>${esc(t("account"))}</h2>
          ${account.admin ? '<a class="btn" href="/admin">Admin</a>' : account.user
            ? [["checks", "m_checks"], ["supporters", "m_supporters"], ["alerts", "m_alerts"], ["profile", "m_profile"]].map(([u, k]) => `<a class="btn ghost" href="/${u}">${esc(t(k))}</a>`).join("")
            : `<a class="btn" href="/login">${esc(t("signIn"))}</a>`}
        </div>
        <button class="btn ghost" id="tutorial">${esc(t("tutorial"))}</button>
      </div>
      <p class="credit">Translation drafts in 中文 / Melayu / தமிழ் require native-speaker review.</p>`;
    $("#nameIn", el).addEventListener("change", (e) => { const prev=S.name; S.name=e.target.value.trim(); if(!save()){S.name=prev; toast("Could not save your name. Try again.");} });
    $("#tutorial", el).addEventListener("click", () => { obStep = 1; go("onboarding"); });
    return t("me_title");
  }

  // Draft controls never change the live interface until Save Settings is tapped.
  function viewAccessibility(el) {
    if (!accessibilityDraft) {
      accessibilityDraft = { size:S.size, lang:S.lang, autoRead:S.autoRead, simpleView:!!S.simpleView, guidance:S.guidance||"standard" };
    }
    const a=accessibilityDraft, dict=a11yLabel[a.lang]||a11yLabel.en;
    const sample=(exampleWarnings[a.lang]||exampleWarnings.en)[a.guidance==="extra"?1:0];
    const select=(label,attribute,value,selected)=>
      `<button type="button" ${attribute}="${esc(String(value))}" aria-pressed="${!!selected}">${esc(label)}</button>`;
    const previewScale=[0,1,1.15,1.3][+a.size]||1;
    const resetBlock=accessibilityResetPrompt ? `
      <div class="card stack" role="group" aria-label="Reset settings confirmation">
        <h2>Reset to Default?</h2><p>Your saved settings will return to the defaults. Nothing changes unless you confirm.</p>
        <button class="btn" type="button" data-a11y-action="reset-yes">Yes, reset</button>
        <button class="btn ghost" type="button" data-a11y-action="reset-no">No, keep settings</button>
      </div>`: "";
    el.innerHTML=`
      <div class="title-row"><h1>${esc(dict.title)}</h1>${sayBtn(dict.title)}</div>
      <p class="sub">${esc(dict.choose)} Preview first, then tap Save. Your choices stay on this device.</p>
      ${accessibilityNotice ? `<div class="flash ok" role="status">${esc(accessibilityNotice)}</div>` : ""}
      <div class="card settings-feature">
        <h2>Current saved settings</h2>
        <div class="settings-summary" id="savedSettingsSummary">${settingsSummary(S)}</div>
      </div>
      <div class="stack">
        <div class="card"><h2>Text size</h2><p class="sub">Make the words easier to read.</p>
          <div class="seg cols-3">
            ${select("Small","data-a11y-size",1,+a.size===1)}
            ${select("Medium","data-a11y-size",2,+a.size===2)}
            ${select("Large","data-a11y-size",3,+a.size===3)}
          </div></div>
        <div class="card"><h2>Simple View</h2><p class="sub">Larger buttons, fewer choices, and shorter instructions. Essential safety warnings remain.</p>
          <div class="seg cols-2">
            ${select("Off","data-a11y-simple",false,!a.simpleView)}
            ${select("On","data-a11y-simple",true,!!a.simpleView)}
          </div></div>
        <div class="card"><h2>Read-aloud assistance</h2><p class="sub">Choose whether supported screens are read aloud automatically.</p>
          <div class="seg cols-2">
            ${select("Off","data-a11y-read",false,!a.autoRead)}
            ${select("On","data-a11y-read",true,!!a.autoRead)}
          </div></div>
        <div class="card"><h2>Preferred language</h2>
          <div class="seg cols-2">
            ${Object.entries(LANGS).map(([code,info])=>select(info.label,"data-a11y-lang",code,a.lang===code)).join("")}
          </div></div>
        <div class="card"><h2>Guidance level</h2><p class="sub">Extra Guidance adds reminders when a check finds a risk.</p>
          <div class="seg cols-2">
            ${select("Standard","data-a11y-guidance","standard",a.guidance==="standard")}
            ${select("Extra Guidance","data-a11y-guidance","extra",a.guidance==="extra")}
          </div></div>
        <div class="card"><h2>Preview your changes</h2>
          <div class="settings-summary">${settingsSummary(a)}</div>
          <div class="a11y-preview ${a.simpleView?"a11y-simple":""}" lang="${esc(a.lang)}" style="font-size:${previewScale}em">
            <b>${esc(dict.sample)}</b>
            <p>${esc(sample)}</p>
            ${a.simpleView?'<span class="chip">Simple View ON</span>':""}
          </div>
          <button class="btn ghost" type="button" data-a11y-action="preview-read">🔊 Hear this sample</button>
          <p class="sub">Preview only. The rest of SafeBuddy will not change until you save.</p>
        </div>
        ${resetBlock}
        <button class="btn" type="button" data-a11y-action="save">Save Settings</button>
        <button class="btn ghost" type="button" data-a11y-action="reset">Reset to Default</button>
        <button class="btn ghost" type="button" data-a11y-action="cancel">Cancel — Keep Saved Settings</button>
      </div>`;
    return null;
  }

  // ---------- First-run guide ----------
  const SLIDES = [
    ["ob1_t", "ob1", "🛡️", ""],
    ["ob2_t", "ob2", "📱", "y"],
    ["ob3_t", "ob3", "✋", "c"],
    ["ob4_t", "ob4", "🎯", ""],
  ];

  function viewOnboarding(el) {
    const total = SLIDES.length + 2; // language + slides + name
    const dots = `<div class="dots">${Array.from({ length: total }, (_, i) => `<span class="${i === obStep ? "on" : ""}"></span>`).join("")}</div>`;

    if (obStep === 0) {
      el.innerHTML = `
        <div class="ob">
          <div class="art" style="flex:none;margin:16px 0"><div class="bubble" style="width:150px;height:150px;font-size:4em">🌏</div></div>
          <div class="title-row" style="justify-content:center"><h1>${esc(t("ob_lang"))}</h1>${sayBtn(t("ob_lang"))}</div>
          <div class="lang-list">
            ${Object.entries(LANGS).map(([k, v]) => `
              <button class="lang-btn" data-oblang="${k}" aria-pressed="${S.lang === k}">${esc(v.label)}
                <span class="tick">${S.lang === k ? icon("check") : ""}</span></button>`).join("")}
          </div>
          <div class="spacer"></div>
          ${dots}
          <button class="btn" data-ob="next">${esc(t("next"))} ${icon("arrow")}</button>
        </div>`;
      return t("ob_lang");
    }

    if (obStep <= SLIDES.length) {
      const [tk, bk, e, tone] = SLIDES[obStep - 1];
      el.innerHTML = `
        <div class="ob">
          <button class="skip" data-ob="finish">${esc(t("skip"))}</button>
          <div class="art"><div class="bubble ${tone}">${e}</div></div>
          <div class="title-row" style="justify-content:center"><h1>${esc(t(tk))}</h1>${sayBtn(t(tk) + ". " + t(bk))}</div>
          <p>${esc(t(bk))}</p>
          ${dots}
          <div class="nav">
            <button class="btn ghost" data-ob="back">${esc(t("back"))}</button>
            <button class="btn" data-ob="next">${esc(t("next"))} ${icon("arrow")}</button>
          </div>
        </div>`;
      return `${t(tk)}. ${t(bk)}`;
    }

    el.innerHTML = `
      <div class="ob">
        <div class="art"><div class="bubble y">🙂</div></div>
        <div class="title-row" style="justify-content:center"><h1>${esc(t("ob_name"))}</h1>${sayBtn(t("ob_name"))}</div>
        <label class="field" style="margin-top:16px"><input id="obName" value="${esc(S.name)}" autocomplete="given-name" aria-label="${esc(t("name"))}" style="text-align:center;font-size:1.2em" /></label>
        ${dots}
        <div class="nav">
          <button class="btn ghost" data-ob="back">${esc(t("back"))}</button>
          <button class="btn coral" data-ob="finish">${esc(t("start"))} ${icon("check")}</button>
        </div>
      </div>`;
    return t("ob_name");
  }

  // ---------- Global events ----------
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, [data-go]");
    if (!el) return;
    const d = el.dataset;

    if (d.a11ySize) { accessibilityNotice=""; accessibilityDraft.size = Number(d.a11ySize); return render(); }
    if (d.a11ySimple) { accessibilityNotice=""; accessibilityDraft.simpleView = d.a11ySimple === "true"; return render(); }
    if (d.a11yRead) { accessibilityNotice=""; accessibilityDraft.autoRead = d.a11yRead === "true"; return render(); }
    if (d.a11yLang) { accessibilityNotice=""; accessibilityDraft.lang = d.a11yLang; return render(); }
    if (d.a11yGuidance) { accessibilityNotice=""; accessibilityDraft.guidance = d.a11yGuidance; return render(); }

    if (d.a11yAction === "preview-read") {
      if (!accessibilityDraft) return;
      const sample=(exampleWarnings[accessibilityDraft.lang]||exampleWarnings.en)[accessibilityDraft.guidance==="extra"?1:0];
      return speak(sample, null, accessibilityDraft.lang);
    }
    if (d.a11yAction === "save") {
      if (!accessibilityDraft) return;
      const previous={...S};
      Object.assign(S, accessibilityDraft);
      if (!save()) { S=previous; toast("Settings could not be saved. Try again."); return; }
      accessibilityResetPrompt=false;
      accessibilityNotice="Your settings have been saved.";
      accessibilityDraft={size:S.size,lang:S.lang,autoRead:S.autoRead,simpleView:!!S.simpleView,guidance:S.guidance||"standard"};
      render();
      return;
    }
    if (d.a11yAction === "reset") { accessibilityResetPrompt=true; return render(); }
    if (d.a11yAction === "reset-no") { accessibilityResetPrompt=false; return render(); }
    if (d.a11yAction === "reset-yes") {
      const previous={...S};
      Object.assign(S, {size:1,lang:"en",autoRead:false,simpleView:false,guidance:"standard"});
      if (!save()) { S=previous; toast("Could not reset settings. Try again."); return; }
      accessibilityDraft={size:S.size,lang:S.lang,autoRead:S.autoRead,simpleView:!!S.simpleView,guidance:S.guidance};
      accessibilityResetPrompt=false;
      accessibilityNotice="Default settings restored.";
      render();
      return;
    }
    if (d.a11yAction === "cancel") { go("me"); return; }
    if (d.say != null) return speak(d.say, el);
    if (d.viewSet) { S.view = d.viewSet; save(); viewSwitch(); return render(); }
    if ("close" in d && el.closest(".sheet")) { closeSheet(); if (d.hear) speak(d.hear, null, d.hearLang || S.lang); return; }
    if (d.go === "alert") return startHelp("call");
    if (d.go) return go(d.go);
    if (d.checktab) { checkTab = d.checktab; const top = $("#screen").scrollTop; render(); $("#screen").scrollTop = top; return; }
    if (d.topic) { chatTopic(d.topic); return go("chat"); }
    if (d.opt) return chatOption(d.opt, d.label);
    if (d.line) return confirmCall(d.label ? t(d.label) : d.line, d.line);
    if (d.callperson != null) { const c = S.contacts[+d.callperson]; return c && confirmCall(c.name, c.phone); }
    if (d.del != null) { S.contacts.splice(+d.del, 1); save(); return render(); }
    if (d.lang) { S.lang = d.lang; save(); return render(); }
    if (d.size) { S.size = +d.size; save(); return render(); }
    if (d.oblang) { S.lang = d.oblang; save(); return render(); }
    if (d.ob) {
      const nameIn = $("#obName");
      if (nameIn) { S.name = nameIn.value.trim(); save(); }
      if (d.ob === "next") obStep++;
      if (d.ob === "back") obStep = Math.max(0, obStep - 1);
      if (d.ob === "finish") { S.onboarded = true; save(); obStep = 0; return go("home"); }
      return render();
    }
  });

  // Admin only: switch between the phone and website layouts.
  function viewSwitch() {
    let bar = $("#viewSwitch");
    document.documentElement.toggleAttribute("data-admin", !!account.admin);
    if (!account.admin) { bar && bar.remove(); return; }
    if (!bar) { bar = document.createElement("div"); bar.id = "viewSwitch"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "View"); document.body.append(bar); }
    const now = S.view || (wide.matches ? "web" : "phone");
    bar.innerHTML = [["phone", "📱 Phone"], ["web", "🖥️ Website"]].map(([v, l]) => `<button data-view-set="${v}" aria-pressed="${now === v}">${l}</button>`).join("") + `<a href="/admin">Admin</a>`;
  }

  setLangCookie();
  render();
  loadAccount();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
})();

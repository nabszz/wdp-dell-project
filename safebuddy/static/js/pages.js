/* Small helpers for the Jinja pages: text size, read-aloud, live search, live alerts. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem("safebuddy:v1:" + (document.documentElement.dataset.uid || "guest"))) || {}; } catch { /* use defaults */ }
  document.documentElement.dataset.size = prefs.size || 1;
  // Same phone / website layout as the app.
  const wide = matchMedia("(min-width: 900px)");
  const view = () => { document.documentElement.dataset.view = prefs.view || (wide.matches ? "web" : "phone"); };
  view(); wide.addEventListener("change", view);
  const text = (k) => (STRINGS[document.documentElement.lang] || STRINGS.en)[k];

  // Read aloud. The first tap shows the "others may hear" cue; the second tap reads.
  const btn = $("[data-read]");
  btn && btn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    let cued = false;
    try { cued = sessionStorage.getItem("cue"); sessionStorage.setItem("cue", "1"); } catch { cued = true; }
    if (!cued) {
      const p = document.createElement("p");
      p.className = "flash"; p.setAttribute("role", "status"); p.textContent = "🎧 " + text("privacyCue");
      btn.closest(".title-row").after(p);
      return;
    }
    const words = [...document.querySelectorAll("h1, .sub, .flash, .card p, .card b, legend, label")].map((e) => e.innerText).join(". ");
    const u = new SpeechSynthesisUtterance(words);
    u.lang = LANGS[document.documentElement.lang].voice; u.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });

  // Search and filter while typing, without losing the cursor.
  const form = $("[data-live]");
  if (form) {
    let timer;
    const update = async () => {
      const url = "?" + new URLSearchParams(new FormData(form));
      try {
        const html = await (await fetch(url)).text();
        const next = new DOMParser().parseFromString(html, "text/html").querySelector("[data-live] + .stack");
        if (next) { document.querySelector("[data-live] + .stack").replaceWith(next); history.replaceState(null, "", url); }
      } catch { form.submit(); }
    };
    form.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 300); });
  }

  // Supporter portal: show a notice when an alert is added or changed.
  const live = $("#live");
  if (live) {
    let first = null;
    const poll = async () => {
      try {
        const r = await fetch(live.dataset.updates);
        if (!r.ok || r.redirected) return;
        const now = await r.text();
        if (first === null) first = now; else if (now !== first) live.hidden = false;
      } catch { /* offline: try again next time */ }
    };
    poll(); setInterval(poll, 5000);
  }
})();

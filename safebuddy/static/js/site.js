/* Website motion and Alex's story: reveal on scroll, count-up numbers, growing chart bars, header shadow.
 * Content is fully visible without this file. Nothing moves if the person asked for reduced motion. */
(() => {
  "use strict";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  // Alex's story: one scene at a time. Works with reduced motion too (only the movement stops).
  const story = document.querySelector("[data-story]");
  if (story) {
    const scenes = [...story.querySelectorAll("[data-scene]")];
    const prev = story.querySelector("[data-prev]");
    const next = story.querySelector("[data-next]");
    const listen = story.querySelector("[data-listen]");
    const dots = story.querySelector(".dots");
    const voice = "speechSynthesis" in window;
    let at = 0, solved = false;
    dots.innerHTML = scenes.map(() => "<span></span>").join("");
    if (!voice) listen.hidden = true;

    const say = (text) => {
      if (!voice) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-SG"; u.rate = 0.85;
      speechSynthesis.speak(u);
    };
    const words = (el) => [...el.querySelectorAll(".words h3, .words > p:not(.count):not(.feedback), .choice, .feedback")]
      .map((n) => n.textContent.trim()).filter(Boolean).join(". ");

    const show = (i, focus) => {
      const back = i < at;
      at = Math.max(0, Math.min(i, scenes.length - 1));
      scenes.forEach((sc, n) => {
        sc.classList.toggle("on", n === at);
        sc.classList.toggle("back", n === at && back);
        sc.setAttribute("aria-hidden", n === at ? "false" : "true");
      });
      [...dots.children].forEach((d, n) => { d.className = n === at ? "now" : n < at ? "done" : ""; });
      const choice = scenes[at].hasAttribute("data-choice");
      const last = at === scenes.length - 1;
      prev.disabled = at === 0;
      next.disabled = choice && !solved;
      next.classList.toggle("ready", choice && solved);
      next.textContent = last ? "↺ Read again" : "Next →";
      if (voice) speechSynthesis.cancel();
      if (focus) scenes[at].focus({ preventScroll: true });
    };

    story.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-pick]");
      if (pick) {
        const box = pick.closest(".words");
        const fb = box.querySelector(".feedback");
        box.querySelectorAll(".choice").forEach((c) => c.classList.remove("right", "wrong"));
        void pick.offsetWidth; // let the little animation play again
        if (pick.dataset.pick === "good") {
          solved = true;
          pick.classList.add("right");
          fb.className = "feedback good";
          fb.textContent = "Yes! Hang up. Well done. Tap Next.";
          next.disabled = false;
          next.classList.add("ready");
        } else {
          pick.classList.add("wrong");
          fb.className = "feedback bad";
          fb.textContent = "Not safe. The bank never asks for your OTP. Try again.";
        }
        return;
      }
      if (e.target.closest("[data-prev]")) show(at - 1, true);
      else if (e.target.closest("[data-next]")) {
        if (at === scenes.length - 1) { // start over, so the question can be tried again
          solved = false;
          story.querySelectorAll(".choice").forEach((c) => c.classList.remove("right", "wrong"));
          story.querySelectorAll(".feedback").forEach((f) => { f.className = "feedback"; f.textContent = ""; });
          show(0, true);
        } else show(at + 1, true);
      }
      else if (e.target.closest("[data-listen]")) say(words(scenes[at]));
    });
    story.addEventListener("keydown", (e) => {
      if (e.target.closest(".choice, .nav-btn") && (e.key === "Enter" || e.key === " ")) return;
      if (e.key === "ArrowRight" && !next.disabled && at < scenes.length - 1) show(at + 1, true);
      if (e.key === "ArrowLeft" && at > 0) show(at - 1, true);
    });
    scenes.forEach((sc) => sc.setAttribute("tabindex", "-1"));
    story.classList.add("live");
    show(0, false);
  }

  // Website helper (bottom right): pick a question, get a short, easy answer. No typing needed.
  const QA = {
    start: ["Hi! I am Cat Ranger. I help you spot scams. Pick a question.", ["what", "otp", "police", "prize", "private", "helper", "begin"]],
    what: ["SafeBuddy is a phone app. When a call feels wrong, it helps you stop, check the number and ask someone you trust.", ["how", "begin"]],
    how: ["1. Hold the big button if a call feels wrong. 2. Check the number. You see a green, yellow or red light. 3. Your safe person gets a short message.", ["private", "begin"]],
    otp: ["Never tell anyone your OTP. Banks and police never ask for it. Hang up. Ask a safe person.", ["gave", "police"], true],
    gave: ["It is okay. It is not your fault. Call your bank now. Then call the ScamShield helpline 1799.", [], true],
    police: ["Real police and banks do not ask for money or your OTP on the phone. Hang up. Call the official number yourself.", ["otp"]],
    prize: ["Did you join a contest? If not, it is a scam. Never pay money to get a prize.", ["otp"]],
    private: ["Checks stay on your phone. Your helper only sees a short message, like: Alex needs help with a call. You can pause sharing at any time.", ["helper"]],
    helper: ["Make an account and pick: Help someone stay safe. The person you help gives you an invite code.", ["begin"]],
    begin: ["Tap Try SafeBuddy to open the app. Make an account, or use the demo account.", [], false, true],
  };
  const LABEL = { what: "What is SafeBuddy?", how: "How does it work?", otp: "Someone asked for my OTP", gave: "I already told them",
    police: "The caller says they are police or a bank", prize: "They say I won a prize", private: "Is my information private?",
    helper: "I want to help someone", begin: "How do I start?", start: "↩ Other questions" };
  const CAT = '<img src="/static/icons/cat-ranger.svg" alt="" class="cat" />';
  const fab = document.createElement("button");
  fab.className = "bot-fab"; fab.type = "button";
  fab.setAttribute("aria-label", "Cat Ranger, scam helper"); fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "botPanel");
  fab.innerHTML = CAT;
  const panel = document.createElement("section");
  panel.id = "botPanel"; panel.className = "bot-panel"; panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Cat Ranger, scam helper");
  panel.innerHTML = '<div class="bot-head"><span class="bot-face" aria-hidden="true">' + CAT + '</span><b>Cat Ranger</b><button type="button" class="bot-x" aria-label="Close">✕</button></div>' +
    '<div class="bot-msgs" aria-live="polite"></div><div class="bot-qs" role="group" aria-label="Questions"></div>' +
    '<p class="bot-tip">🔒 Never type your OTP or passwords anywhere.</p>';
  document.body.append(panel, fab);
  const msgs = panel.querySelector(".bot-msgs"), qs = panel.querySelector(".bot-qs");
  const add = (who, text) => {
    const m = document.createElement("div");
    m.className = "bot-msg " + who;
    m.textContent = text;
    if (who === "bot" && "speechSynthesis" in window) {
      const s = document.createElement("button");
      s.type = "button"; s.className = "bot-say"; s.setAttribute("aria-label", "Listen"); s.textContent = "🔊";
      s.addEventListener("click", () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-SG"; u.rate = .85; speechSynthesis.speak(u); });
      m.prepend(s);
    }
    msgs.append(m);
    msgs.scrollTop = msgs.scrollHeight;
  };
  const answer = (key) => {
    const [text, next, call, link] = QA[key];
    qs.innerHTML = "";
    const show = () => {
      add("bot", text);
      if (call) qs.insertAdjacentHTML("beforeend", '<a class="bot-q call" href="tel:1799">📞 Call ScamShield 1799</a>');
      if (link) qs.insertAdjacentHTML("beforeend", '<a class="bot-q go" href="/app">Try SafeBuddy →</a>');
      [...next, ...(key === "start" ? [] : ["start"])].forEach((k) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "bot-q"; b.dataset.q = k; b.textContent = LABEL[k];
        qs.append(b);
      });
    };
    if (calm) return show();
    const dots = document.createElement("div");
    dots.className = "bot-msg bot typing"; dots.innerHTML = "<i></i><i></i><i></i>";
    msgs.append(dots); msgs.scrollTop = msgs.scrollHeight;
    setTimeout(() => { dots.remove(); show(); }, 650);
  };
  const toggle = (open) => {
    panel.hidden = !open;
    fab.setAttribute("aria-expanded", String(open));
    fab.innerHTML = open ? '<span aria-hidden="true">✕</span>' : CAT;
    if (open && !msgs.children.length) answer("start");
    (open ? panel.querySelector(".bot-x") : fab).focus();
  };
  fab.addEventListener("click", () => toggle(panel.hidden));
  panel.querySelector(".bot-x").addEventListener("click", () => toggle(false));
  qs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    if (b.dataset.q !== "start") add("me", b.textContent);
    answer(b.dataset.q);
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) toggle(false); });

  if (calm || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("motion");

  // Things that slide in, with a small stagger inside each group.
  const groups = [".hero > div", "section > h2", "section > .lead", ".cards", ".stats", ".charts", ".ticks", ".team", ".cta-band .cta", ".f-cols"];
  document.querySelectorAll(groups.join(",")).forEach((el) => {
    el.classList.add("reveal");
    [...el.children].forEach((c, i) => c.style.setProperty("--i", i));
  });

  // Count a number up from 0, keeping its prefix, commas, decimals and suffix.
  const countUp = (el) => {
    const m = el.textContent.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const commas = num.includes(",");
    const start = performance.now(), dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const v = target * (1 - Math.pow(1 - p, 3));
      let s = v.toFixed(decimals);
      if (commas) s = Number(s).toLocaleString("en-SG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      el.textContent = pre + s + post;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll(".stat b").forEach(countUp);
      seen.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal, .chart").forEach((el) => seen.observe(el));
  document.querySelectorAll(".chart .bar").forEach((b, i) => b.style.setProperty("--i", i % 6));
})();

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

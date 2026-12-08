/* On-device safety checks. Nothing in this file talks to the network. */
(function (root) {
  "use strict";
  const digits = (n) => String(n).replace(/\D/g, "");
  // Keep a leading "+" when dialling: without it, +65 and overseas numbers reach the wrong place.
  const dialable = (n) => { const s = String(n).replace(/[^\d+]/g, ""); return (s.startsWith("+") ? "+" : "") + digits(s); };
  // Full international form, so a number only matches when the country matches too.
  // "9123 4567", "65 9123 4567" and "+65 9123 4567" all become "+6591234567".
  const normalize = (n) => {
    const s = dialable(n);
    if (s.startsWith("+")) return s;
    if (s.startsWith("00")) return "+" + s.slice(2);
    if (/^\d{8}$/.test(s)) return "+65" + s;
    if (/^65\d{8}$/.test(s)) return "+" + s;
    return s;
  };
  const sameNumber = (a, b) => digits(a) !== "" && normalize(a) === normalize(b);
  // In Singapore, telcos add a "+" to calls from overseas (IMDA rule). "+" but not "+65" = overseas.
  const isOverseas = (n) => { const s = normalize(n); return s.startsWith("+") && !s.startsWith("+65"); };

  function number(value, contacts) {
    if (!/^[\d\s()+.-]{3,30}$/.test(value.trim()) || digits(value).length < 3) return null;
    const masked = "••••" + digits(value).slice(-2);
    const hit = contacts.find((c) => sameNumber(c.phone, value));
    if (hit) return { risk: "green", key: "known", name: hit.name, masked };
    return isOverseas(value) ? { risk: "red", key: "overseas", masked } : { risk: "amber", key: "unknown", masked };
  }

  // Links are never "green": a check on the phone cannot prove a site is real.
  const BRANDS = /dbs|posb|ocbc|uob|singpass|iras|cpf|singpost|paynow/;
  const OFFICIAL = /(^|\.)(gov\.sg|dbs\.com\.sg|dbs\.com|posb\.com\.sg|ocbc\.com|uob\.com\.sg|singpost\.com)$/;
  function link(value) {
    const s = value.trim();
    if (!s || /\s/.test(s)) return null;
    let u;
    try { u = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) && !/^[^/]+\.[^/]+:\d/.test(s) ? s : "https://" + s); } catch { return null; }
    if (!/^https?:$/.test(u.protocol)) return { risk: "red", key: "link_red", masked: "••••" };
    const host = u.hostname.replace(/\.$/, "");
    if (!host.includes(".")) return null;
    const bad = u.protocol === "http:" || u.username || /^[\d.]+$/.test(host) || host.includes("xn--") ||
      /\.apk$/i.test(u.pathname) || /\.(top|xyz|icu|click|vip|cc)$/.test(host) || (BRANDS.test(host) && !OFFICIAL.test(host));
    return { risk: bad ? "red" : "amber", key: bad ? "link_red" : "link_amber", masked: host };
  }

  const SCAM_WORDS = /otp|password|\bpin\b|singpass|transfer|\bpay\b|money|prize|winner|\bwon\b|urgent|immediately|click|https?:|www\.|密码|验证码|转账|付款|中奖|马上|点击|kata laluan|bayar|wang|hadiah|segera|klik|கடவுச்சொல்|பணம்|பரிசு|உடனே|கிளிக்/i;
  // Which warning signs a message shows, so the result can name them in plain words.
  const SIGNS = {
    money: /transfer|\bpay\b|money|\$\d|转账|付款|钱|bayar|wang|பணம்/i,
    otp: /otp|password|\bpin\b|singpass|密码|验证码|kata laluan|கடவுச்சொல்/i,
    rush: /urgent|immediately|right now|today only|马上|立即|segera|உடனே/i,
    prize: /prize|winner|\bwon\b|中奖|hadiah|பரிசு/i,
    link: /https?:|www\.|click|点击|klik|கிளிக்/i,
  };
  function message(value) {
    if (!value.trim()) return null;
    const signs = Object.keys(SIGNS).filter((k) => SIGNS[k].test(value));
    const bad = signs.length > 0 || SCAM_WORDS.test(value);
    return { risk: bad ? "red" : "amber", key: bad ? "msg_red" : "msg_amber", masked: "••••", signs };
  }

  // Hide NRIC and long numbers before a chat message is kept or shown.
  const redact = (s) => s.replace(/[STFGM]\d{7}[A-Z]/gi, "••••").replace(/\d(?:[\s-]?\d){5,}/g, "••••");

  const api = { digits, dialable, normalize, sameNumber, isOverseas, number, link, message, redact };
  if (typeof module !== "undefined") module.exports = api; else root.Risk = api;
})(this);

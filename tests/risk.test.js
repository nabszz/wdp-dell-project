// Run: node --test tests/risk.test.js
const test = require("node:test");
const assert = require("node:assert");
const Risk = require("../safebuddy/static/js/risk.js");

const people = [{ name: "Mum", phone: "8000 0001" }, { name: "Aunt", phone: "+44 20 7946 0000" }];
const num = (n) => { const r = Risk.number(n, people); return r && r.risk; };

test("known numbers match in full", () => {
  for (const n of ["80000001", "+65 8000 0001", "6580000001", "0065 8000 0001", "+44 20 7946 0000"]) assert.equal(num(n), "green", n);
});
test("overseas number with the same ending is not Mum", () => {
  for (const n of ["+44 8000 0001", "(+44) 8000 0001", "0044 80000001"]) assert.equal(num(n), "red", n);
});
test("unknown and invalid numbers", () => {
  assert.equal(num("9999 1234"), "amber");
  for (const n of ["", "abc", "+", "12", "call me 91234567"]) assert.equal(num(n), null, n);
});
test("masked values never hold the full content", () => {
  assert.equal(Risk.number("9999 1234", []).masked, "••••34");
  assert.equal(Risk.message("my otp is 123456").masked, "••••");
  assert.equal(Risk.link("https://user:pw@example.com/a?token=1").masked, "example.com");
});
test("links are never green", () => {
  for (const l of ["https://www.dbs.com.sg", "example.com", "www.singpass.gov.sg/x"]) assert.equal(Risk.link(l).risk, "amber", l);
  for (const l of ["http://example.com", "dbs-login.com", "https://dbs.com.sg.evil.com", "https://1.2.3.4/a", "https://x.com/a.apk",
    "https://dbs.com@evil.com", "parcel.top", "javascript:alert(1)", "https://notdbs.com.sg"]) assert.equal(Risk.link(l).risk, "red", l);
  for (const l of ["", "hello", "two words.com"]) assert.equal(Risk.link(l), null, l);
});
test("messages", () => {
  for (const m of ["Tell me the OTP", "You won $1000", "Click https://a.com", "请告诉我验证码", "Beri kata laluan", "பணம் அனுப்பு"]) assert.equal(Risk.message(m).risk, "red", m);
  assert.equal(Risk.message("See you at 5").risk, "amber");
  assert.equal(Risk.message("  "), null);
  assert.deepEqual(Risk.message("URGENT: pay $50 and tell me your OTP").signs, ["money", "otp", "rush"]);
  assert.deepEqual(Risk.message("See you at 5").signs, []);
});
test("private numbers are hidden in chat", () => {
  assert.equal(Risk.redact("my NRIC is S1234567D"), "my NRIC is ••••");
  assert.equal(Risk.redact("otp 123 456 ok"), "otp •••• ok");
  assert.equal(Risk.redact("they want $500"), "they want $500");
});

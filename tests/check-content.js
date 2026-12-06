/* Content checks: run with  node tests/check-content.js
   Fails loudly if any quote on the site no longer matches its source. */
"use strict";
global.window = {};
const files = ["config", "references", "content", "content-ar", "references-ar", "glossary-data", "myths-data", "revision-data"];
files.forEach((f) => require("../js/" + f + ".js"));
const W = global.window, R = W.REFERENCES, N = (s) => String(s).normalize("NFC");
let fails = 0;
const fail = (m) => { fails++; console.log("FAIL  " + m); };

// 1. homepage key quotes are word for word from the reference
W.TOPICS.forEach((t) => {
  if (!t.keyQuote) return fail(t.id + ": no keyQuote");
  if (!N(R[t.keyQuote.ref].translation).includes(N(t.keyQuote.text))) fail(t.id + ": keyQuote not found in " + t.keyQuote.ref);
  if (t.keyQuote.ar && !N(R[t.keyQuote.ref].arabic).includes(N(t.keyQuote.ar))) fail(t.id + ": Arabic keyQuote not found in " + t.keyQuote.ref);
});
// 2. revision sheet excerpts are word for word
Object.entries(W.REVISION).forEach(([id, rv]) => {
  rv.verses.forEach((v) => {
    const r = R[v.ref]; if (!r) return fail(id + ": unknown ref " + v.ref);
    if (v.en && !N(r.translation).includes(N(v.en))) fail(id + ": English excerpt not in " + v.ref);
    if (v.ar && !N(r.arabic).includes(N(v.ar))) fail(id + ": Arabic excerpt not in " + v.ref);
  });
  rv.words.forEach((w) => { if (typeof w === "string" && !W.GLOSSARY_TERMS.some((g) => g.id === w)) fail(id + ": unknown glossary id " + w); });
  if (rv.ideas.length !== 5) fail(id + ": needs 5 ideas");
  rv.ideas.forEach((p, i) => { if (!p[0] || !p[1]) fail(id + ": idea " + (i + 1) + " missing a language"); });
});
// 3. every topic ref exists; hadith matn is inside the full text
W.TOPICS.forEach((t) => t.refs.forEach((r) => { if (!R[r]) fail(t.id + ": unknown ref " + r); }));
Object.entries(R).forEach(([k, r]) => { if (r.matn && !N(r.arabic).includes(N(r.matn))) fail(k + ": matn not inside arabic"); });
// 4. one translation everywhere: quoted verse words in quizzes and scripts match the reference text
const quotes = [
  ["atm", "Allah has permitted trade and has forbidden interest", "baqarah275"],
  ["sky", "And We made the sky a protected ceiling", "anbiya32"],
  ["clock", "each, in an orbit, is swimming", "yasin40"],
  ["clock", "a shining light", "yunus5"], ["clock", "a derived light", "yunus5"],
  ["clock", "by precise calculation", "rahman5"], ["clock", "like the old date stalk", "yasin39"],
  ["market", "only [in lawful] business by mutual consent", "nisa29"],
  ["waqf", "until you spend [in the way of Allah] from that which you love", "imran92"],
  ["ocean", "one fresh and sweet and one salty and bitter, and He placed between them a barrier", "furqan53"],
  ["ocean", "covered by waves, upon which are waves, over which are clouds - darknesses, some of them upon others", "nur40"]
];
quotes.forEach(([t, q, r]) => { if (!N(R[r].translation).includes(N(q))) fail(t + ": quoted '" + q + "' is not in " + r); });
// 5. same number of Myth or Fact cards in every exhibit
const counts = Object.values(W.MYTHS).map((a) => a.length);
if (new Set(counts).size !== 1) fail("Myth or Fact card counts differ: " + counts.join(","));
// 6. school name spelling
if (W.APP_CONFIG.schoolName !== "GEMS Westminster School Sharjah") fail("school name: " + W.APP_CONFIG.schoolName);

console.log(fails ? `\n${fails} problem(s)` : "All content checks passed");
process.exit(fails ? 1 : 0);

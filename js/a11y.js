/* =====================================================================
   a11y.js  —  screen-reader names for buttons that start with an emoji
   ---------------------------------------------------------------------
   Many buttons read "🧭 Explore", "🛂 0/6"… A screen reader would say the
   emoji's name first ("compass, Explore"). This gives each such button
   a clean name (aria-label) without the emoji, kept up to date when the
   text changes (for example after switching to Arabic). Buttons that are
   only a symbol (✕) are named "Close".
   ===================================================================== */
(function () {
  "use strict";
  const LEAD = /^[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F1E6}-\u{1F1FF}️‍←→↑↓▶◀⏸↺⌂☰✦✓✕·\s]+/u;
  const TAIL = /[\s▶◀←→]+$/u;
  const SEL = "button, a[href], [role='button']";
  const isAr = () => document.documentElement.lang === "ar";

  function name(el) {
    if (el.hasAttribute("data-a11y-own")) return;          // the button sets its own label
    const text = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) return;
    let clean = text.replace(LEAD, "").replace(TAIL, "").trim();
    if (!clean && el.title) clean = el.title;                   // symbol-only buttons (⏮ ⏸ 🔊) use their tooltip
    if (!clean && /^[✕×]$/.test(text)) clean = isAr() ? "إغلاق" : "Close";
    if (!clean) return;
    if (clean !== text) { if (el.getAttribute("aria-label") !== clean) el.setAttribute("aria-label", clean); }
    else if (el.dataset.a11yNamed) el.removeAttribute("aria-label");
    el.dataset.a11yNamed = "1";
  }
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(SEL)) name(root);
    root.querySelectorAll && root.querySelectorAll(SEL).forEach(name);
  }

  let queued = new Set(), timer = null;
  function flush() {
    queued.forEach((n) => { if (n && n.isConnected) { scan(n); const b = n.closest && n.closest(SEL); if (b) name(b); } });
    queued = new Set();
  }
  function boot() {
    scan(document.body);
    new MutationObserver((muts) => {
      muts.forEach((m) => {
        if (m.type === "characterData") queued.add(m.target.parentElement);
        else m.addedNodes.forEach((n) => queued.add(n.nodeType === 3 ? n.parentElement : n));
      });
      clearTimeout(timer); timer = setTimeout(flush, 30);   // after the Arabic translator has run
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

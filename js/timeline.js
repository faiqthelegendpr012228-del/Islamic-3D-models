/* =====================================================================
   timeline.js  —  "Then & now" for the three Scientific Miracles exhibits
   ---------------------------------------------------------------------
   Each exhibit: the verse (revealed 610–632 CE) beside the history of
   how people understood the same topic: what was already known before
   Islam, how classical scholars read the verse, and what later science
   measured. It shows plain years, with no "N years later" counters: it
   is history to think about, not a proof.
   ===================================================================== */
(function () {
  "use strict";
  const isAr = () => window.I18N && I18N.lang === "ar";
  const L = (en, ar) => (isAr() ? ar : en);

  const DATA = {
    sky: {
      verses: ["anbiya32", "tariq11"],
      events: [
        { year: 1370, label: "1300s", classical: true,
          en: "Classical reading: Ibn Kathir (died 1373) explains 'protected' as the sky held high and kept from falling, and guarded, linking it to 37:6–7. Today's link to the atmosphere is a modern reflection added to this, not a replacement for it.",
          ar: "التفسير المأثور: يفسّر ابن كثير (ت ١٣٧٣م) «محفوظا» بأن السماء مرفوعة محفوظة من السقوط ومحروسة، ويربطها بالصافات ٦–٧. وربطها اليوم بالغلاف الجوي تأمل معاصر يضاف إلى ذلك ولا يحلّ محله." },
        { year: 1798, en: "Two German students, Brandes and Benzenberg, measure how high meteors burn up: tens of kilometres up, inside the atmosphere.",
          ar: "طالبان ألمانيان، براندس وبنتسنبرغ، يقيسان ارتفاع احتراق الشهب: عشرات الكيلومترات داخل الغلاف الجوي." },
        { year: 1913, en: "French physicists Charles Fabry and Henri Buisson discover the ozone layer, which blocks the Sun's most harmful UV rays.",
          ar: "الفيزيائيان الفرنسيان شارل فابري وهنري بويسون يكتشفان طبقة الأوزون التي تحجب أخطر الأشعة فوق البنفسجية." },
        { year: 1958, en: "The satellite Explorer 1 finds the Van Allen belts: Earth's magnetic field traps charged particles from space.",
          ar: "القمر الصناعي إكسبلورر 1 يكتشف حزامَي فان ألن: المجال المغناطيسي للأرض يحبس الجسيمات المشحونة القادمة من الفضاء." }
      ]
    },
    clock: {
      verses: ["yasin38", "yasin40", "yunus5"],
      events: [
        { year: -450, before: true,
          en: "Already known before Islam: Greek thinkers such as Anaxagoras taught that the Moon shines with reflected sunlight.",
          ar: "معروف قبل الإسلام: علّم مفكرون يونانيون مثل أناكساغوراس أن القمر يضيء بضوء الشمس المنعكس." },
        { year: 1609, en: "Johannes Kepler shows that planets travel in fixed oval orbits, each on its own path.",
          ar: "يوهانس كبلر يبيّن أن الكواكب تسير في مدارات بيضاوية ثابتة، لكلٍّ منها مساره." },
        { year: 150, before: true, en: "Already believed before Islam: in Ptolemy's astronomy (about 150 CE) the Sun moves along its own path every day and every year, but around the Earth. Early readers of 36:38 pictured the Sun's running in this way too.",
          ar: "معروف قبل الإسلام: في فلك بطليموس (نحو ١٥٠م) تجري الشمس في مسارها كل يوم وكل سنة، ولكن حول الأرض. وهكذا تصوّر القرّاء الأوائل جريان الشمس في يس ٣٨." },
        { year: 1783, en: "William Herschel shows that the Sun is also moving through space, carrying the planets with it: a different kind of motion from the one people pictured before.",
          ar: "وليام هيرشل يبيّن أن الشمس نفسها تتحرك في الفضاء حاملةً الكواكب معها." },
        { year: 1927, en: "Jan Oort shows the Sun orbits the centre of our galaxy, the Milky Way: one orbit takes about 230 million years.",
          ar: "يان أورت يبيّن أن الشمس تدور حول مركز مجرتنا درب التبانة، وتستغرق الدورة نحو 230 مليون سنة." }
      ]
    },
    ocean: {
      verses: ["nur40", "rahman19", "rahman20"],
      events: [
        { year: -500, label: "Before Islam", before: true,
          en: "Already known before Islam: pearl and sponge divers knew from experience that light fades quickly as you go deeper, and sailors at river mouths saw fresh water flowing over salt water.",
          ar: "معروف قبل الإسلام: عرف غوّاصو اللؤلؤ والإسفنج بالتجربة أن الضوء يخفت سريعا كلما نزلوا، ورأى البحارة عند مصبات الأنهار الماء العذب يجري فوق المالح." },
        { year: 1872, en: "HMS Challenger begins the first worldwide survey of the deep ocean, measuring temperature and saltiness at depth (1872–1876).",
          ar: "السفينة إتش إم إس تشالنجر تبدأ أول مسح عالمي لأعماق المحيط، وتقيس الحرارة والملوحة في الأعماق (1872–1876)." },
        { year: 1904, en: "Vagn Walfrid Ekman explains internal waves: hidden waves deep below the surface waves, where water layers meet.",
          ar: "فاغن فالفريد إكمان يفسّر الأمواج الداخلية: أمواج خفية تحت أمواج السطح حيث تلتقي طبقات الماء." },
        { year: 1934, en: "William Beebe and Otis Barton dive 923 m in the bathysphere and describe the total darkness of the deep sea.",
          ar: "وليام بيب وأوتيس بارتون يغوصان 923 مترًا في كرة الأعماق ويصفان الظلام التام في أعماق البحر." }
      ]
    }
  };

  function refLine(k) {
    const r = window.REFERENCES && REFERENCES[k];
    if (!r) return "";
    const ra = window.REFERENCES_AR && REFERENCES_AR[k];
    return `<div class="tl-verse"><div class="arabic">${r.arabic || ""}</div>
      ${isAr() ? "" : `<div class="tl-tr">“${r.translation}”</div>`}
      <div class="label-sm">${isAr() && ra && ra.ref ? ra.ref : r.ref}</div></div>`;
  }

  function topicTitle(id) {
    if (isAr() && window.TOPICS_AR && TOPICS_AR[id] && TOPICS_AR[id].title) return TOPICS_AR[id].title;
    const t = (window.TOPICS || []).find((x) => x.id === id);
    return t ? t.title : id;
  }
  function icon(id) { const t = (window.TOPICS || []).find((x) => x.id === id); return t ? t.icon : ""; }

  function render(body, id) {
    const d = DATA[id];
    body.querySelectorAll("[data-tl]").forEach((b) => b.classList.toggle("on", b.dataset.tl === id));
    const yr = (e) => e.label === "Before Islam" ? L("Before Islam", "قبل الإسلام")
      : e.label ? L(e.label, e.label === "1300s" ? "القرن ١٤م" : e.label)
      : e.year < 0 ? L(`about ${-e.year} BCE`, `نحو ${-e.year} ق.م`)
      : e.year < 610 ? L(`about ${e.year} CE`, `نحو ${e.year}م`) : e.year;
    body.querySelector(".tl-body").innerHTML = `
      <div class="tl-line">
        ${d.events.filter((e) => e.before).map((e) => `
          <div class="tl-item before"><div class="tl-year">${yr(e)}</div><div class="tl-text">${L(e.en, e.ar)}</div></div>`).join("")}
        <div class="tl-item then"><div class="tl-year">610–632 ${L("CE", "م")}</div>
          <div class="tl-text"><b>${L("The Qur'an is revealed", "نزول القرآن الكريم")}</b>${d.verses.map(refLine).join("")}</div></div>
        ${d.events.filter((e) => !e.before).sort((a, b) => a.year - b.year).map((e) => `
          <div class="tl-item ${e.classical ? "classical" : "now"}"><div class="tl-year">${yr(e)}</div>
            <div class="tl-text">${L(e.en, e.ar)}</div></div>`).join("")}
      </div>
      <p class="tl-note">${L(
        "How to read this: the Qur'an is a book of guidance, not a science textbook. Some of these things were already known before Islam, and the classical scholars' reading comes first. Many Muslims today also reflect on how the verses fit what science later measured, while scholars discuss how far such links should be taken. Think about it, check the sources, and decide for yourself.",
        "كيف تقرأ هذا: القرآن كتاب هداية وليس كتاب علوم. بعض هذه الأمور كان معروفا قبل الإسلام، والتفسير المأثور مقدَّم. ويتأمل كثير من المسلمين اليوم في انسجام الآيات مع ما قاسه العلم لاحقا، ويناقش العلماء إلى أي حدّ تُحمل هذه الروابط. فكّر، وراجع المصادر، وكوّن رأيك بنفسك.")}</p>`;
  }

  function open(id) {
    id = DATA[id] ? id : "sky";
    let m = document.getElementById("timeline-modal");
    if (!m) {
      m = document.createElement("section");
      m.id = "timeline-modal"; m.className = "modal no-tr"; m.setAttribute("role", "dialog");
      m.innerHTML = `<div class="modal-body tl">
        <button class="x-close" aria-label="Close">✕</button>
        <h2>🕰 ${L("Then & now", "بين الأمس واليوم")}</h2>
        <p class="j-intro">${L("Each verse beside the history of how people understood the same thing: before Islam, the classical scholars, and later science.", "كل آية بجانب تاريخ فهم الناس للأمر نفسه: قبل الإسلام، وعند المفسرين، وفي العلم لاحقا.")}</p>
        <div class="seg tl-tabs">${Object.keys(DATA).map((k) => `<button data-tl="${k}">${icon(k)} ${topicTitle(k)}</button>`).join("")}</div>
        <div class="tl-body"></div></div>`;
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target === m || e.target.classList.contains("x-close")) m.classList.remove("open"); });
      m.querySelectorAll("[data-tl]").forEach((b) => b.onclick = () => render(m, b.dataset.tl));
    }
    render(m, id);
    m.classList.add("open");
  }

  window.TIMELINE = { open, DATA, has: (id) => !!DATA[id] };
})();

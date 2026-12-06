/* =====================================================================
   revision-data.js  —  what goes on each printable revision sheet
   ---------------------------------------------------------------------
   • verses: the key verses and hadith. "en" and "ar" are copied word for
     word from references.js (checked by tests/check-content.js); a cut
     is marked with "…" on the sheet.
   • ideas: the five facts a student should remember, each complete.
   • words: glossary ids (glossary-data.js) or a science term written here.
   ===================================================================== */
window.REVISION = {
  clock: {
    verses: [
      { ref: "yunus5", en: "It is He who made the sun a shining light and the moon a derived light and determined for it phases", ar: "هُوَ ٱلَّذِى جَعَلَ ٱلشَّمْسَ ضِيَآءً وَٱلْقَمَرَ نُورًا وَقَدَّرَهُۥ مَنَازِلَ لِتَعْلَمُوا۟ عَدَدَ ٱلسِّنِينَ وَٱلْحِسَابَ" },
      { ref: "yasin40" },
      { ref: "baqarah189", en: "They ask you, [O Muhammad], about the crescent moons. Say, \"They are measurements of time for the people and for hajj [pilgrimage].\"", ar: "يَسْـَٔلُونَكَ عَنِ ٱلْأَهِلَّةِ ۖ قُلْ هِىَ مَوَٰقِيتُ لِلنَّاسِ وَٱلْحَجِّ" }
    ],
    ideas: [
      ["The Sun makes its own light by nuclear fusion. The Moon has no light of its own: it reflects sunlight (10:5: \"a shining light\" and \"a derived light\").",
       "تصنع الشمس ضوءها بالاندماج النووي، أما القمر فلا ضوء له، وإنما يعكس ضوء الشمس (يونس ٥: «ضياء» و«نورا»)."],
      ["From one new moon to the next takes about 29.5 days, so a Hijri month has 29 or 30 days.",
       "من هلال إلى هلال نحو ٢٩٫٥ يوما، ولذلك يكون الشهر الهجري ٢٩ أو ٣٠ يوما."],
      ["A Hijri month begins when the new crescent (hilal) is seen after sunset. Twelve lunar months make about 354 days, so Ramadan comes about 11 days earlier each year.",
       "يبدأ الشهر الهجري برؤية الهلال بعد الغروب. واثنا عشر شهرا قمريا نحو ٣٥٤ يوما، فيأتي رمضان كل عام أبكر بنحو ١١ يوما."],
      ["Prayer times follow the Sun: Fajr at dawn, Dhuhr just after noon, Asr when shadows grow long, Maghrib just after sunset, Isha when twilight has gone.",
       "أوقات الصلاة تتبع الشمس: الفجر عند طلوع الفجر، والظهر بعد الزوال، والعصر حين تطول الظلال، والمغرب بعد الغروب، والعشاء حين يغيب الشفق."],
      ["The Moon orbits the Earth, the Earth orbits the Sun, and the Sun orbits the centre of our galaxy, about once every 230 million years.",
       "يدور القمر حول الأرض، والأرض حول الشمس، والشمس حول مركز مجرتنا مرة كل نحو ٢٣٠ مليون سنة."]
    ],
    words: ["hijri", "hilal", "fajr", "maghrib"]
  },

  sky: {
    verses: [{ ref: "anbiya32" }, { ref: "tariq11" }],
    ideas: [
      ["The atmosphere has five layers: troposphere, stratosphere, mesosphere, thermosphere and exosphere.",
       "للغلاف الجوي خمس طبقات: التروبوسفير، والستراتوسفير، والميزوسفير، والثيرموسفير، والإكسوسفير."],
      ["The troposphere (from the ground to about 12 km) holds about 75–80% of the air and almost all of our weather.",
       "التروبوسفير (من سطح الأرض إلى نحو ١٢ كم) فيه نحو ٧٥–٨٠٪ من الهواء وتقريبا كل الطقس."],
      ["The ozone layer in the stratosphere (mostly 15–35 km up) absorbs all UV-C and most UV-B. Most UV-A still reaches us, so sun protection still matters.",
       "طبقة الأوزون في الستراتوسفير (معظمها على ارتفاع ١٥–٣٥ كم) تمتص كل الأشعة من نوع سي ومعظم نوع بي، ويصل إلينا معظم نوع أ، ولذلك نحتاج إلى الوقاية من الشمس."],
      ["Most meteors burn up about 75–120 km up, mainly in the mesosphere: they squeeze the air in front of them so hard that it heats up and they glow.",
       "تحترق معظم الشهب على ارتفاع نحو ٧٥–١٢٠ كم، وغالبا في الميزوسفير: تضغط الهواء أمامها بقوة فيسخن وتتوهج."],
      ["Classical scholars read 21:32 as the sky held high and guarded. Linking it to the atmosphere is a modern reflection: the Qur'an is a book of guidance, not a science textbook.",
       "فسّر العلماء الأنبياء ٣٢ بأن السماء مرفوعة محفوظة. وربطها بالغلاف الجوي تأمل معاصر، فالقرآن كتاب هداية وليس كتاب علوم."]
    ],
    words: ["ayah",
      { term: "Ozone layer", ar: "طبقة الأوزون", en: "A layer of the stratosphere, mostly 15–35 km up, that absorbs all UV-C and most UV-B from the Sun.", arDef: "طبقة في الستراتوسفير، معظمها على ارتفاع ١٥–٣٥ كم، تمتص كل الأشعة فوق البنفسجية من نوع سي ومعظم نوع بي." },
      { term: "Mesosphere", ar: "الميزوسفير", en: "The layer about 50–85 km up where most meteors burn up. The coldest layer: about −90 °C at the top.", arDef: "الطبقة على ارتفاع نحو ٥٠–٨٥ كم، تحترق فيها معظم الشهب، وهي أبرد الطبقات: نحو ٩٠ درجة تحت الصفر في أعلاها." },
      { term: "Ultraviolet (UV)", ar: "الأشعة فوق البنفسجية", en: "Invisible light from the Sun, in three types: UV-A, UV-B and UV-C. UV-B and UV-C can harm skin, eyes and DNA.", arDef: "ضوء غير مرئي من الشمس بثلاثة أنواع: أ وبي وسي، ويمكن أن يضر النوعان بي وسي بالجلد والعين والحمض النووي." }]
  },

  atm: {
    verses: [
      { ref: "baqarah275", en: "But Allah has permitted trade and has forbidden interest.", ar: "وَأَحَلَّ ٱللَّهُ ٱلْبَيْعَ وَحَرَّمَ ٱلرِّبَوٰا۟" },
      { ref: "tawbah60" }
    ],
    ideas: [
      ["Zakat, a pillar of Islam, is 2.5% of savings kept at or above the nisab (the value of about 85 g of gold or 595 g of silver) for one lunar year.",
       "الزكاة ركن من أركان الإسلام: ٢٫٥٪ من المدخرات التي تبلغ النصاب (قيمة نحو ٨٥ غ من الذهب أو ٥٩٥ غ من الفضة) ويحول عليها الحول."],
      ["Zakat goes only to the eight groups in 9:60, such as the poor, the needy, debtors and stranded travellers.",
       "تُصرف الزكاة للأصناف الثمانية في التوبة ٦٠ فقط، ومنهم الفقراء والمساكين والغارمون وابن السبيل."],
      ["Riba is a guaranteed extra charged on a loan just for time. 2:275 permits trade and forbids it; Sahih Muslim 1598 blames everyone involved.",
       "الربا كل زيادة مضمونة على القرض مقابل الأجل. البقرة ٢٧٥ تحل البيع وتحرم الربا، وفي صحيح مسلم ١٥٩٨ يُلعن كل من شارك فيه."],
      ["In Murabaha the bank really buys the item, then sells it to you at a fixed price that never grows if you pay late.",
       "في المرابحة يشتري البنك السلعة فعلا ثم يبيعها لك بسعر ثابت لا يزيد إذا تأخرت في السداد."],
      ["Sadaqah is voluntary charity of any amount; 2:261 likens it to one seed that grows 700 grains.",
       "الصدقة تطوع بأي مبلغ، وتشبّهها البقرة ٢٦١ بحبة أنبتت سبع سنابل في كل سنبلة مئة حبة: سبعمئة ضعف."]
    ],
    words: ["zakat", "nisab", "riba", "murabaha"]
  },

  market: {
    verses: [
      { ref: "nisa29", en: "O you who have believed, do not consume one another's wealth unjustly but only [in lawful] business by mutual consent.", ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَـٰطِلِ إِلَّآ أَن تَكُونَ تِجَـٰرَةً عَن تَرَاضٍ مِّنكُمْ" },
      { ref: "maidah90" }
    ],
    ideas: [
      ["Screen the business first: no alcohol, gambling (5:90), pork (2:173) or interest-based lending (2:275).",
       "قبل الاستثمار افحص النشاط: لا خمر ولا ميسر (المائدة ٩٠) ولا خنزير (البقرة ١٧٣) ولا إقراض بفائدة (البقرة ٢٧٥)."],
      ["Mudarabah: the investor gives the money, the entrepreneur gives the work and skill, and profit is shared by a ratio agreed at the start.",
       "المضاربة: يقدّم صاحب المال المال، ويقدّم المضارب العمل والخبرة، ويُقسم الربح بنسبة يُتفق عليها من البداية."],
      ["In Mudarabah an honest loss of money falls on the investor; the entrepreneur loses their time and effort.",
       "في المضاربة تقع الخسارة المالية بلا تقصير على صاحب المال، ويخسر المضارب وقته وجهده، إلا إذا قصّر أو خان."],
      ["Musharakah: both partners invest money; profit is split by agreement, losses by each partner's share of the money.",
       "المشاركة: يستثمر الشريكان المال، ويُقسم الربح بالاتفاق، أما الخسارة فدائما بحسب حصة كل شريك من رأس المال."],
      ["An interest lender is paid even in a bad year, so the borrower carries all the risk. Islam asks for shared risk and mutual consent (4:29).",
       "المقرض بالفائدة يأخذ عائدا ثابتا حتى في السنة السيئة، فتقع المخاطرة كلها على المقترض، والإسلام يطلب المشاركة في المخاطرة والتجارة عن تراض (النساء ٢٩)."]
    ],
    words: ["mudarabah", "musharakah", "maysir", "halal"]
  },

  waqf: {
    verses: [
      { ref: "muslim1631" },
      { ref: "bukhari2737", en: "The Prophet (ﷺ) said, \"If you like you can give the land as endowment and give its fruits in charity.\"", ar: "إِنْ شِئْتَ حَبَسْتَ أَصْلَهَا، وَتَصَدَّقْتَ بِهَا" },
      { ref: "imran92" }
    ],
    ideas: [
      ["A waqf is an asset given for the sake of Allah: the asset is kept forever and only its benefit is given away.",
       "الوقف أصل يُحبس لوجه الله: يبقى الأصل إلى الأبد، ولا يُعطى إلا نفعه من ماء أو ثمر أو أجرة أو تعليم."],
      ["A waqf can never be sold, given as a gift or inherited, as with Umar's land at Khaybar (Sahih al-Bukhari 2737).",
       "لا يُباع الوقف ولا يُوهب ولا يُورث، وهذا شرط عمر في أرضه بخيبر (صحيح البخاري ٢٧٣٧)."],
      ["A trustee (mutawalli) looks after the waqf and repairs it from its own income.",
       "يتولى الناظر (المتولي) رعاية الوقف، ويصلحه من دخله."],
      ["The giver's reward continues after death as sadaqah jariyah, one of the three deeds in Sahih Muslim 1631.",
       "يستمر أجر الواقف بعد موته صدقةً جارية، وهي من الأعمال الثلاثة في صحيح مسلم ١٦٣١."],
      ["Fatima al-Fihri founded al-Qarawiyyin in Fez in 859 CE with her inheritance; it is still teaching today.",
       "أسست فاطمة الفهرية جامعة القرويين في فاس سنة ٨٥٩م من ميراثها، وما زالت تعلّم الطلاب حتى اليوم."]
    ],
    words: ["waqf", "waqif", "mutawalli", "sadaqah_jariyah"]
  },

  ocean: {
    verses: [
      { ref: "nur40", en: "Or [they are] like darknesses within an unfathomable sea which is covered by waves, upon which are waves, over which are clouds - darknesses, some of them upon others. When one puts out his hand [therein], he can hardly see it.", ar: "أَوْ كَظُلُمَـٰتٍ فِى بَحْرٍ لُّجِّىٍّ يَغْشَىٰهُ مَوْجٌ مِّن فَوْقِهِۦ مَوْجٌ مِّن فَوْقِهِۦ سَحَابٌ ۚ ظُلُمَـٰتٌۢ بَعْضُهَا فَوْقَ بَعْضٍ إِذَآ أَخْرَجَ يَدَهُۥ لَمْ يَكَدْ يَرَىٰهَا" },
      { ref: "furqan53" }
    ],
    ideas: [
      ["Water absorbs sunlight colour by colour: red is mostly gone by about 10 m, then orange and yellow, while blue travels deepest.",
       "يمتص الماء ضوء الشمس لونا بعد لون: يختفي معظم الأحمر عند نحو ١٠ م، ثم البرتقالي والأصفر، ويصل الأزرق إلى أعمق مسافة."],
      ["Below about 200 m almost no sunlight is left, and below about 1,000 m it is completely dark.",
       "تحت نحو ٢٠٠ م لا يكاد يبقى ضوء، وتحت نحو ١٠٠٠ م يكون الظلام تاما."],
      ["Internal waves form deep underwater where layers of different density meet (the pycnocline), below the waves on the surface.",
       "تتكوّن الأمواج الداخلية في العمق حيث تلتقي طبقات مختلفة الكثافة، تحت أمواج السطح."],
      ["Where a river meets the sea, the saltiness changes sharply (a halocline) and the two waters mix only gradually.",
       "حيث يلتقي النهر بالبحر تتغير الملوحة فجأة، ولا يختلط الماءان إلا تدريجيا."],
      ["24:40 is a parable: the layered darkness of a deep sea is compared to a life without Allah's guidance.",
       "النور ٤٠ مَثَل: تُشبَّه الظلمات المتراكبة في البحر العميق بحياة بلا هداية من الله."]
    ],
    words: ["barzakh",
      { term: "Halocline", ar: "الحدّ الملحي", en: "A sharp change in saltiness between two layers of water, for example where a river meets the sea.", arDef: "تغيّر مفاجئ في الملوحة بين طبقتين من الماء، كما عند التقاء النهر بالبحر." },
      { term: "Pycnocline", ar: "حدّ الكثافة", en: "The boundary between water layers of different density, where internal waves form.", arDef: "الحد بين طبقات الماء المختلفة الكثافة، وعنده تتكوّن الأمواج الداخلية." },
      { term: "Bioluminescence", ar: "الضيائية الحيوية", en: "Light made by living things, such as lanternfish and anglerfish in the deep sea.", arDef: "ضوء تصنعه الكائنات الحية، مثل سمك الفانوس وأبو الشص في أعماق البحر." }]
  }
};

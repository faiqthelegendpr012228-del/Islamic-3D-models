/* =====================================================================
   references.js  —  ALL Qur'an verses and Hadith used in the project
   ---------------------------------------------------------------------
   Every Islamic reference shown anywhere on the site is kept in this one
   file, so it can be checked in one place.

   - Qur'an: Arabic (Uthmani script) and English (Sahih International),
     both copied from quran.com. The presentation scripts, quizzes,
     recorded narration and revision sheets all quote this same
     translation, so the wording always matches.
   - Hadith: Arabic and English as published on sunnah.com. "matn" is the
     Prophet's words, shown first; "arabic" is the full text with its
     chain of narrators (isnad).
   - Each entry has a "link" to check it at the source.
   - tests/check-content.js checks every quote on the site against this file.
   ===================================================================== */

window.REFERENCES = {

  /* ---------------- FINANCE: Riba (interest) & trade ---------------- */
  baqarah275: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:275",
    translation: "Those who consume interest cannot stand [on the Day of Resurrection] except as one stands who is being beaten by Satan into insanity. That is because they say, \"Trade is [just] like interest.\" But Allah has permitted trade and has forbidden interest. So whoever has received an admonition from his Lord and desists may have what is past, and his affair rests with Allah. But whoever returns [to dealing in interest or usury] - those are the companions of the Fire; they will abide eternally therein.",
    arabic: "ٱلَّذِينَ يَأْكُلُونَ ٱلرِّبَوٰا۟ لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ ٱلَّذِى يَتَخَبَّطُهُ ٱلشَّيْطَـٰنُ مِنَ ٱلْمَسِّ ۚ ذَٰلِكَ بِأَنَّهُمْ قَالُوٓا۟ إِنَّمَا ٱلْبَيْعُ مِثْلُ ٱلرِّبَوٰا۟ ۗ وَأَحَلَّ ٱللَّهُ ٱلْبَيْعَ وَحَرَّمَ ٱلرِّبَوٰا۟ ۚ فَمَن جَآءَهُۥ مَوْعِظَةٌ مِّن رَّبِّهِۦ فَٱنتَهَىٰ فَلَهُۥ مَا سَلَفَ وَأَمْرُهُۥٓ إِلَى ٱللَّهِ ۖ وَمَنْ عَادَ فَأُو۟لَـٰٓئِكَ أَصْحَـٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَـٰلِدُونَ",
    link: "https://quran.com/2/275",
    lesson: "Trade (buying and selling) is permitted; riba (interest) is forbidden."
  },
  baqarah276: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:276",
    translation: "Allah destroys interest and gives increase for charities. And Allah does not like every sinning disbeliever.",
    arabic: "يَمْحَقُ ٱللَّهُ ٱلرِّبَوٰا۟ وَيُرْبِى ٱلصَّدَقَـٰتِ ۗ وَٱللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ",
    link: "https://quran.com/2/276",
    lesson: "Interest removes blessing; charity brings increase."
  },
  baqarah277: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:277",
    translation: "Indeed, those who believe and do righteous deeds and establish prayer and give zakah will have their reward with their Lord, and there will be no fear concerning them, nor will they grieve.",
    arabic: "إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ وَأَقَامُوا۟ ٱلصَّلَوٰةَ وَءَاتَوُا۟ ٱلزَّكَوٰةَ لَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
    link: "https://quran.com/2/277",
    lesson: "Giving zakah is listed together with faith and prayer."
  },
  baqarah278: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:278",
    translation: "O you who have believed, fear Allah and give up what remains [due to you] of interest, if you should be believers.",
    arabic: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَذَرُوا۟ مَا بَقِىَ مِنَ ٱلرِّبَوٰٓا۟ إِن كُنتُم مُّؤْمِنِينَ",
    link: "https://quran.com/2/278",
    lesson: "Believers must give up any interest still owed to them."
  },
  baqarah279: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:279",
    translation: "And if you do not, then be informed of a war [against you] from Allah and His Messenger. But if you repent, you may have your principal - [thus] you do no wrong, nor are you wronged.",
    arabic: "فَإِن لَّمْ تَفْعَلُوا۟ فَأْذَنُوا۟ بِحَرْبٍ مِّنَ ٱللَّهِ وَرَسُولِهِۦ ۖ وَإِن تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَٰلِكُمْ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
    link: "https://quran.com/2/279",
    lesson: "You may take back your original money (principal) only — no one is wronged."
  },
  tawbah60: {
    type: "quran",
    ref: "Surah At-Tawbah 9:60",
    translation: "Zakah expenditures are only for the poor and for the needy and for those employed for it and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler - an obligation [imposed] by Allah. And Allah is Knowing and Wise.",
    arabic: "۞ إِنَّمَا ٱلصَّدَقَـٰتُ لِلْفُقَرَآءِ وَٱلْمَسَـٰكِينِ وَٱلْعَـٰمِلِينَ عَلَيْهَا وَٱلْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِى ٱلرِّقَابِ وَٱلْغَـٰرِمِينَ وَفِى سَبِيلِ ٱللَّهِ وَٱبْنِ ٱلسَّبِيلِ ۖ فَرِيضَةً مِّنَ ٱللَّهِ ۗ وَٱللَّهُ عَلِيمٌ حَكِيمٌ",
    link: "https://quran.com/9/60",
    lesson: "The eight categories of people who may receive zakah."
  },
  baqarah261: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:261",
    translation: "The example of those who spend their wealth in the way of Allah is like a seed [of grain] which grows seven spikes; in each spike is a hundred grains. And Allah multiplies [His reward] for whom He wills. And Allah is all-Encompassing and Knowing.",
    arabic: "مَّثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمْ فِى سَبِيلِ ٱللَّهِ كَمَثَلِ حَبَّةٍ أَنۢبَتَتْ سَبْعَ سَنَابِلَ فِى كُلِّ سُنۢبُلَةٍ مِّا۟ئَةُ حَبَّةٍ ۗ وَٱللَّهُ يُضَـٰعِفُ لِمَن يَشَآءُ ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ",
    link: "https://quran.com/2/261",
    lesson: "Charity is like one seed growing into 700 grains."
  },
  muslim1598: {
    type: "hadith",
    ref: "Sahih Muslim 1598",
    translation: "Jabir said that Allah's Messenger (ﷺ) cursed the accepter of interest and its payer, and one who records it, and the two witnesses, and he said: They are all equal.",
    arabic: "حَدَّثَنَا مُحَمَّدُ بْنُ الصَّبَّاحِ، وَزُهَيْرُ بْنُ حَرْبٍ، وَعُثْمَانُ بْنُ أَبِي شَيْبَةَ، قَالُوا حَدَّثَنَا هُشَيْمٌ، أَخْبَرَنَا أَبُو الزُّبَيْرِ، عَنْ جَابِرٍ، قَالَ لَعَنَ رَسُولُ اللَّهِ صلى الله عليه وسلم آكِلَ الرِّبَا وَمُوكِلَهُ وَكَاتِبَهُ وَشَاهِدَيْهِ وَقَالَ هُمْ سَوَاءٌ .",
    // the Prophet's words (matn), shown first; "arabic" above also has the chain of narrators (isnad)
    matn: "لَعَنَ رَسُولُ اللَّهِ صلى الله عليه وسلم آكِلَ الرِّبَا وَمُوكِلَهُ وَكَاتِبَهُ وَشَاهِدَيْهِ وَقَالَ هُمْ سَوَاءٌ",
    grade: "Sahih (in Sahih Muslim)",
    link: "https://sunnah.com/muslim:1598",
    lesson: "Everyone involved in an interest deal shares the sin — taker, payer, writer and witnesses."
  },
  nisa29: {
    type: "quran",
    ref: "Surah An-Nisa 4:29",
    translation: "O you who have believed, do not consume one another's wealth unjustly but only [in lawful] business by mutual consent. And do not kill yourselves [or one another]. Indeed, Allah is to you ever Merciful.",
    arabic: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَـٰطِلِ إِلَّآ أَن تَكُونَ تِجَـٰرَةً عَن تَرَاضٍ مِّنكُمْ ۚ وَلَا تَقْتُلُوٓا۟ أَنفُسَكُمْ ۚ إِنَّ ٱللَّهَ كَانَ بِكُمْ رَحِيمًا",
    link: "https://quran.com/4/29",
    lesson: "Business must be fair and by mutual consent of both sides."
  },
  maidah90: {
    type: "quran",
    ref: "Surah Al-Ma'idah 5:90",
    translation: "O you who have believed, indeed, intoxicants, gambling, [sacrificing on] stone altars [to other than Allah], and divining arrows are but defilement from the work of Satan, so avoid it that you may be successful.",
    arabic: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِنَّمَا ٱلْخَمْرُ وَٱلْمَيْسِرُ وَٱلْأَنصَابُ وَٱلْأَزْلَـٰمُ رِجْسٌ مِّنْ عَمَلِ ٱلشَّيْطَـٰنِ فَٱجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ",
    link: "https://quran.com/5/90",
    lesson: "Alcohol and gambling are forbidden — so businesses based on them fail halal screening."
  },
  baqarah173: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:173",
    translation: "He has only forbidden to you dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah. But whoever is forced [by necessity], neither desiring [it] nor transgressing [its limit], there is no sin upon him. Indeed, Allah is Forgiving and Merciful.",
    arabic: "إِنَّمَا حَرَّمَ عَلَيْكُمُ ٱلْمَيْتَةَ وَٱلدَّمَ وَلَحْمَ ٱلْخِنزِيرِ وَمَآ أُهِلَّ بِهِۦ لِغَيْرِ ٱللَّهِ ۖ فَمَنِ ٱضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَآ إِثْمَ عَلَيْهِ ۚ إِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ",
    link: "https://quran.com/2/173",
    lesson: "Pork is forbidden — so a pork-based business fails halal screening."
  },

  /* ---------------- WAQF: ongoing charity ---------------- */
  muslim1631: {
    type: "hadith",
    ref: "Sahih Muslim 1631",
    translation: "Abu Huraira (Allah be pleased with him) reported Allah's Messenger (ﷺ) as saying: When a man dies, his acts come to an end, but three, recurring charity, or knowledge (by which people) benefit, or a pious child, who prays for him (for the deceased).",
    arabic: "حَدَّثَنَا يَحْيَى بْنُ أَيُّوبَ، وَقُتَيْبَةُ، - يَعْنِي ابْنَ سَعِيدٍ - وَابْنُ حُجْرٍ قَالُوا حَدَّثَنَا إِسْمَاعِيلُ، - هُوَ ابْنُ جَعْفَرٍ - عَنِ الْعَلاَءِ، عَنْ أَبِيهِ، عَنْ أَبِي هُرَيْرَةَ، أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ \" إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ إِلاَّ مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ \" .",
    // the Prophet's words (matn), shown first; "arabic" above also has the chain of narrators (isnad)
    matn: "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ إِلاَّ مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    grade: "Sahih (in Sahih Muslim)",
    link: "https://sunnah.com/muslim:1631",
    lesson: "Sadaqah jariyah (ongoing charity) keeps earning reward even after death."
  },
  bukhari2737: {
    type: "hadith",
    ref: "Sahih al-Bukhari 2737",
    translation: "Narrated Ibn `Umar: `Umar bin Khattab got some land in Khaibar and he went to the Prophet (ﷺ) to consult him about it saying, \"O Allah's Messenger (ﷺ) I got some land in Khaibar better than which I have never had, what do you suggest that I do with it?\" The Prophet (ﷺ) said, \"If you like you can give the land as endowment and give its fruits in charity.\" So `Umar gave it in charity as an endowment on the condition that would not be sold nor given to anybody as a present and not to be inherited, but its yield would be given in charity to the poor people, to the Kith and kin, for freeing slaves, for Allah's Cause, to the travelers and guests; and that there would be no harm if the guardian of the endowment ate from it according to his need with good intention, and fed others without storing it for the future.",
    arabic: "حَدَّثَنَا قُتَيْبَةُ بْنُ سَعِيدٍ، حَدَّثَنَا مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الأَنْصَارِيُّ، حَدَّثَنَا ابْنُ عَوْنٍ، قَالَ أَنْبَأَنِي نَافِعٌ، عَنِ ابْنِ عُمَرَ ـ رضى الله عنهما ـ أَنَّ عُمَرَ بْنَ الْخَطَّابِ، أَصَابَ أَرْضًا بِخَيْبَرَ، فَأَتَى النَّبِيَّ صلى الله عليه وسلم يَسْتَأْمِرُهُ فِيهَا، فَقَالَ يَا رَسُولَ اللَّهِ، إِنِّي أَصَبْتُ أَرْضًا بِخَيْبَرَ، لَمْ أُصِبْ مَالاً قَطُّ أَنْفَسَ عِنْدِي مِنْهُ، فَمَا تَأْمُرُ بِهِ قَالَ \" إِنْ شِئْتَ حَبَسْتَ أَصْلَهَا، وَتَصَدَّقْتَ بِهَا \". قَالَ فَتَصَدَّقَ بِهَا عُمَرُ أَنَّهُ لاَ يُبَاعُ وَلاَ يُوهَبُ وَلاَ يُورَثُ، وَتَصَدَّقَ بِهَا فِي الْفُقَرَاءِ وَفِي الْقُرْبَى، وَفِي الرِّقَابِ، وَفِي سَبِيلِ اللَّهِ، وَابْنِ السَّبِيلِ، وَالضَّيْفِ، لاَ جُنَاحَ عَلَى مَنْ وَلِيَهَا أَنْ يَأْكُلَ مِنْهَا بِالْمَعْرُوفِ، وَيُطْعِمَ غَيْرَ مُتَمَوِّلٍ. قَالَ فَحَدَّثْتُ بِهِ ابْنَ سِيرِينَ فَقَالَ غَيْرَ مُتَأَثِّلٍ مَالاً",
    // the Prophet's words (matn), shown first; "arabic" above also has the chain of narrators (isnad)
    matn: "أَنَّ عُمَرَ بْنَ الْخَطَّابِ، أَصَابَ أَرْضًا بِخَيْبَرَ، فَأَتَى النَّبِيَّ صلى الله عليه وسلم يَسْتَأْمِرُهُ فِيهَا، فَقَالَ يَا رَسُولَ اللَّهِ، إِنِّي أَصَبْتُ أَرْضًا بِخَيْبَرَ، لَمْ أُصِبْ مَالاً قَطُّ أَنْفَسَ عِنْدِي مِنْهُ، فَمَا تَأْمُرُ بِهِ قَالَ \" إِنْ شِئْتَ حَبَسْتَ أَصْلَهَا، وَتَصَدَّقْتَ بِهَا \". قَالَ فَتَصَدَّقَ بِهَا عُمَرُ أَنَّهُ لاَ يُبَاعُ وَلاَ يُوهَبُ وَلاَ يُورَثُ، وَتَصَدَّقَ بِهَا فِي الْفُقَرَاءِ وَفِي الْقُرْبَى، وَفِي الرِّقَابِ، وَفِي سَبِيلِ اللَّهِ، وَابْنِ السَّبِيلِ، وَالضَّيْفِ، لاَ جُنَاحَ عَلَى مَنْ وَلِيَهَا أَنْ يَأْكُلَ مِنْهَا بِالْمَعْرُوفِ، وَيُطْعِمَ غَيْرَ مُتَمَوِّلٍ",
    grade: "Sahih (in Sahih al-Bukhari)",
    link: "https://sunnah.com/bukhari:2737",
    lesson: "The first waqf model: keep the asset, give away its benefit. Never sold, gifted or inherited."
  },
  tirmidhi3699: {
    type: "hadith",
    ref: "Jami` at-Tirmidhi 3699",
    translation: "Narrated Abu 'Abdur-Rahman As-Sulami: \"When 'Uthman was besieged, he looked out over them from atop his house and said: … 'I remind you by Allah. Do you know that no one drank from the well of Rumah but have to pay for it, then I bought it and made it for the rich, the poor, and the wayfarer?' They said: 'O Allah! Yes!'\"",
    arabic: "حَدَّثَنَا عَبْدُ اللَّهِ بْنُ عَبْدِ الرَّحْمَنِ، قَالَ أَخْبَرَنَا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ الرَّقِّيُّ، قَالَ حَدَّثَنَا عُبَيْدُ اللَّهِ بْنُ عَمْرٍو، عَنْ زَيْدٍ، هُوَ ابْنُ أَبِي أُنَيْسَةَ عَنْ أَبِي إِسْحَاقَ، عَنْ أَبِي عَبْدِ الرَّحْمَنِ السُّلَمِيِّ، قَالَ لَمَّا حُصِرَ عُثْمَانُ أَشْرَفَ عَلَيْهِمْ فَوْقَ دَارِهِ ثُمَّ قَالَ أُذَكِّرُكُمْ بِاللَّهِ هَلْ تَعْلَمُونَ أَنَّ حِرَاءَ حِينَ انْتَفَضَ قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم \" اثْبُتْ حِرَاءُ فَلَيْسَ عَلَيْكَ إِلاَّ نَبِيٌّ أَوْ صِدِّيقٌ أَوْ شَهِيدٌ \" . قَالُوا نَعَمْ . قَالَ أُذَكِّرُكُمْ بِاللَّهِ هَلْ تَعْلَمُونَ أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم قَالَ فِي جَيْشِ الْعُسْرَةِ \" مَنْ يُنْفِقُ نَفَقَةً مُتَقَبَّلَةً \" . وَالنَّاسُ مُجْهَدُونَ مُعْسِرُونَ فَجَهَّزْتُ ذَلِكَ الْجَيْشَ قَالُوا نَعَمْ . ثُمَّ قَالَ أُذَكِّرُكُمْ بِاللَّهِ هَلْ تَعْلَمُونَ أَنَّ بِئْرَ رُومَةَ لَمْ يَكُنْ يَشْرَبُ مِنْهَا أَحَدٌ إِلاَّ بِثَمَنٍ فَابْتَعْتُهَا فَجَعَلْتُهَا لِلْغَنِيِّ وَالْفَقِيرِ وَابْنِ السَّبِيلِ قَالُوا اللَّهُمَّ نَعَمْ وَأَشْيَاءُ عَدَّدَهَا . هَذَا حَدِيثٌ حَسَنٌ صَحِيحٌ غَرِيبٌ مِنْ هَذَا الْوَجْهِ مِنْ حَدِيثِ أَبِي عَبْدِ الرَّحْمَنِ السُّلَمِيِّ عَنْ عُثْمَانَ .",
    // Uthman's words about the well of Rumah, shown first; "arabic" above is the full report
    matn: "أُذَكِّرُكُمْ بِاللَّهِ هَلْ تَعْلَمُونَ أَنَّ بِئْرَ رُومَةَ لَمْ يَكُنْ يَشْرَبُ مِنْهَا أَحَدٌ إِلاَّ بِثَمَنٍ فَابْتَعْتُهَا فَجَعَلْتُهَا لِلْغَنِيِّ وَالْفَقِيرِ وَابْنِ السَّبِيلِ",
    grade: "Hasan Sahih (at-Tirmidhi); Sahih (Darussalam)",
    link: "https://sunnah.com/tirmidhi:3699",
    lesson: "Uthman bought the well of Rumah and made its water free for everyone: an early water waqf."
  },
  imran92: {
    type: "quran",
    ref: "Surah Aal-Imran 3:92",
    translation: "Never will you attain the good [reward] until you spend [in the way of Allah] from that which you love. And whatever you spend - indeed, Allah is Knowing of it.",
    arabic: "لَن تَنَالُوا۟ ٱلْبِرَّ حَتَّىٰ تُنفِقُوا۟ مِمَّا تُحِبُّونَ ۚ وَمَا تُنفِقُوا۟ مِن شَىْءٍ فَإِنَّ ٱللَّهَ بِهِۦ عَلِيمٌ",
    link: "https://quran.com/3/92",
    lesson: "True righteousness means giving from what you love most."
  },

  /* ---------------- SKY SHIELD: the protected ceiling ---------------- */
  anbiya32: {
    type: "quran",
    ref: "Surah Al-Anbiya 21:32",
    translation: "And We made the sky a protected ceiling, but they, from its signs, are turning away.",
    arabic: "وَجَعَلْنَا ٱلسَّمَآءَ سَقْفًا مَّحْفُوظًا ۖ وَهُمْ عَنْ ءَايَـٰتِهَا مُعْرِضُونَ",
    link: "https://quran.com/21/32",
    lesson: "The sky is described as a protected ceiling — a sign to reflect on."
  },
  tariq11: {
    type: "quran",
    ref: "Surah At-Tariq 86:11",
    translation: "By the sky which sends back",
    arabic: "وَٱلسَّمَآءِ ذَاتِ ٱلرَّجْعِ",
    link: "https://quran.com/86/11",
    lesson: "Allah swears by the sky that 'returns' — classical scholars explained this as returning rain again and again."
  },
  baqarah22: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:22",
    translation: "[He] who made for you the earth a bed [spread out] and the sky a ceiling and sent down from the sky, rain and brought forth thereby fruits as provision for you. So do not attribute to Allah equals while you know [that there is nothing similar to Him].",
    arabic: "ٱلَّذِى جَعَلَ لَكُمُ ٱلْأَرْضَ فِرَٰشًا وَٱلسَّمَآءَ بِنَآءً وَأَنزَلَ مِنَ ٱلسَّمَآءِ مَآءً فَأَخْرَجَ بِهِۦ مِنَ ٱلثَّمَرَٰتِ رِزْقًا لَّكُمْ ۖ فَلَا تَجْعَلُوا۟ لِلَّهِ أَندَادًا وَأَنتُمْ تَعْلَمُونَ",
    link: "https://quran.com/2/22",
    lesson: "The earth as a resting place and the sky as a ceiling are blessings for us."
  },

  /* ---------------- COSMIC CLOCK: sun, moon & time ---------------- */
  yasin38: {
    type: "quran",
    ref: "Surah Ya-Sin 36:38",
    translation: "And the sun runs [on course] toward its stopping point. That is the determination of the Exalted in Might, the Knowing.",
    arabic: "وَٱلشَّمْسُ تَجْرِى لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ ٱلْعَزِيزِ ٱلْعَلِيمِ",
    link: "https://quran.com/36/38",
    lesson: "The sun itself is moving on a set course."
  },
  yasin39: {
    type: "quran",
    ref: "Surah Ya-Sin 36:39",
    translation: "And the moon - We have determined for it phases, until it returns [appearing] like the old date stalk.",
    arabic: "وَٱلْقَمَرَ قَدَّرْنَـٰهُ مَنَازِلَ حَتَّىٰ عَادَ كَٱلْعُرْجُونِ ٱلْقَدِيمِ",
    link: "https://quran.com/36/39",
    lesson: "The moon has phases, ending as a thin curved crescent like an old date stalk."
  },
  yasin40: {
    type: "quran",
    ref: "Surah Ya-Sin 36:40",
    translation: "It is not allowable [i.e., possible] for the sun to reach the moon, nor does the night overtake the day, but each, in an orbit, is swimming.",
    arabic: "لَا ٱلشَّمْسُ يَنۢبَغِى لَهَآ أَن تُدْرِكَ ٱلْقَمَرَ وَلَا ٱلَّيْلُ سَابِقُ ٱلنَّهَارِ ۚ وَكُلٌّ فِى فَلَكٍ يَسْبَحُونَ",
    link: "https://quran.com/36/40",
    lesson: "Each body moves in its own orbit."
  },
  yunus5: {
    type: "quran",
    ref: "Surah Yunus 10:5",
    translation: "It is He who made the sun a shining light and the moon a derived light and determined for it phases - that you may know the number of years and account [of time]. Allah has not created this except in truth. He details the signs for a people who know.",
    arabic: "هُوَ ٱلَّذِى جَعَلَ ٱلشَّمْسَ ضِيَآءً وَٱلْقَمَرَ نُورًا وَقَدَّرَهُۥ مَنَازِلَ لِتَعْلَمُوا۟ عَدَدَ ٱلسِّنِينَ وَٱلْحِسَابَ ۚ مَا خَلَقَ ٱللَّهُ ذَٰلِكَ إِلَّا بِٱلْحَقِّ ۚ يُفَصِّلُ ٱلْـَٔايَـٰتِ لِقَوْمٍ يَعْلَمُونَ",
    link: "https://quran.com/10/5",
    lesson: "Sun = shining light; moon = derived (reflected) light; phases help us count time."
  },
  rahman5: {
    type: "quran",
    ref: "Surah Ar-Rahman 55:5",
    translation: "The sun and the moon [move] by precise calculation,",
    arabic: "ٱلشَّمْسُ وَٱلْقَمَرُ بِحُسْبَانٍ",
    link: "https://quran.com/55/5",
    lesson: "Their movements are exact — which is why we can calculate prayer times and calendars."
  },
  nisa103: {
    type: "quran",
    ref: "Surah An-Nisa 4:103",
    translation: "And when you have completed the prayer, remember Allah standing, sitting, or [lying] on your sides. But when you become secure, re-establish [regular] prayer. Indeed, prayer has been decreed upon the believers a decree of specified times.",
    arabic: "فَإِذَا قَضَيْتُمُ ٱلصَّلَوٰةَ فَٱذْكُرُوا۟ ٱللَّهَ قِيَـٰمًا وَقُعُودًا وَعَلَىٰ جُنُوبِكُمْ ۚ فَإِذَا ٱطْمَأْنَنتُمْ فَأَقِيمُوا۟ ٱلصَّلَوٰةَ ۚ إِنَّ ٱلصَّلَوٰةَ كَانَتْ عَلَى ٱلْمُؤْمِنِينَ كِتَـٰبًا مَّوْقُوتًا",
    link: "https://quran.com/4/103",
    lesson: "Prayers have fixed times — linked to the sun's position."
  },
  baqarah189: {
    type: "quran",
    ref: "Surah Al-Baqarah 2:189",
    translation: "They ask you, [O Muhammad], about the crescent moons. Say, \"They are measurements of time for the people and for hajj [pilgrimage].\" And it is not righteousness to enter houses from the back, but righteousness is [in] one who fears Allah. And enter houses from their doors. And fear Allah that you may succeed.",
    arabic: "۞ يَسْـَٔلُونَكَ عَنِ ٱلْأَهِلَّةِ ۖ قُلْ هِىَ مَوَٰقِيتُ لِلنَّاسِ وَٱلْحَجِّ ۗ وَلَيْسَ ٱلْبِرُّ بِأَن تَأْتُوا۟ ٱلْبُيُوتَ مِن ظُهُورِهَا وَلَـٰكِنَّ ٱلْبِرَّ مَنِ ٱتَّقَىٰ ۗ وَأْتُوا۟ ٱلْبُيُوتَ مِنْ أَبْوَٰبِهَا ۚ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
    link: "https://quran.com/2/189",
    lesson: "New moons mark the months — the basis of the Hijri calendar."
  },

  /* ---------------- OCEAN: darkness & the two seas ---------------- */
  nur40: {
    type: "quran",
    ref: "Surah An-Nur 24:40",
    translation: "Or [they are] like darknesses within an unfathomable sea which is covered by waves, upon which are waves, over which are clouds - darknesses, some of them upon others. When one puts out his hand [therein], he can hardly see it. And he to whom Allah has not granted light - for him there is no light.",
    arabic: "أَوْ كَظُلُمَـٰتٍ فِى بَحْرٍ لُّجِّىٍّ يَغْشَىٰهُ مَوْجٌ مِّن فَوْقِهِۦ مَوْجٌ مِّن فَوْقِهِۦ سَحَابٌ ۚ ظُلُمَـٰتٌۢ بَعْضُهَا فَوْقَ بَعْضٍ إِذَآ أَخْرَجَ يَدَهُۥ لَمْ يَكَدْ يَرَىٰهَا ۗ وَمَن لَّمْ يَجْعَلِ ٱللَّهُ لَهُۥ نُورًا فَمَا لَهُۥ مِن نُّورٍ",
    link: "https://quran.com/24/40",
    lesson: "Layers of darkness in a deep sea, waves upon waves — a parable for life without guidance."
  },
  rahman19: {
    type: "quran",
    ref: "Surah Ar-Rahman 55:19",
    translation: "He released the two seas, meeting [one another];",
    arabic: "مَرَجَ ٱلْبَحْرَيْنِ يَلْتَقِيَانِ",
    link: "https://quran.com/55/19",
    lesson: "Two bodies of water meet."
  },
  rahman20: {
    type: "quran",
    ref: "Surah Ar-Rahman 55:20",
    translation: "Between them is a barrier so neither of them transgresses.",
    arabic: "بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ",
    link: "https://quran.com/55/20",
    lesson: "A barrier keeps each one's character."
  },
  furqan53: {
    type: "quran",
    ref: "Surah Al-Furqan 25:53",
    translation: "And it is He who has released [simultaneously] the two seas [i.e., bodies of water], one fresh and sweet and one salty and bitter, and He placed between them a barrier and prohibiting partition.",
    arabic: "۞ وَهُوَ ٱلَّذِى مَرَجَ ٱلْبَحْرَيْنِ هَـٰذَا عَذْبٌ فُرَاتٌ وَهَـٰذَا مِلْحٌ أُجَاجٌ وَجَعَلَ بَيْنَهُمَا بَرْزَخًا وَحِجْرًا مَّحْجُورًا",
    link: "https://quran.com/25/53",
    lesson: "Fresh and salty water meet with a barrier between them."
  }
};

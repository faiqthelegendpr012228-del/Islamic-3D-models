/* =====================================================================
   config.js  —  project details shared by every page
   ---------------------------------------------------------------------
   The school, class, presenter and prices used across the site
   (start screen, presentation mode, credits, info card, zakat tools).
   ===================================================================== */

window.APP_CONFIG = {
  // Name of the school / class shown on the start and credits screens
  schoolName: "GEMS Westminster School Sharjah",
  className: "Y12-BD",
  teacherName: "Ms. Mukhsana",

  // Presentation Mode shows who is speaking at each step.
  members: [
    { name: "Muhammad Faiq Naveed", role: "Research, Qur'an and hadith references, 3D models and interactions, science facts, quizzes and presentation" }
  ],

  // Currency symbol used in the finance topics (ATM, Waqf, Market).
  currency: "AED ",

  // Gold and silver prices (AED per gram) used by the zakat calculators.
  // The calculators show the date below next to every nisab, and
  // visitors can type today's price themselves.
  goldPricePerGram: 496.75,      // 24 carat
  silverPricePerGram: 7.14,
  pricesDate: "2026-11-26",      // the day these prices were checked

  // Nisab for the ATM exhibit's quick calculator = 85 g of 24 carat gold.
  // 85 g × 496.75 AED = 42,223.75 AED
  defaultNisab: 42223.75,

  // Optional recorded videos per exhibit (a YouTube link or a file in
  // videos/). An exhibit without one plays the narrated 3D tour.
  videos: {
  }
};

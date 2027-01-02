/**
 * The verse on the home page (Dua Kumayl, verse 2) with everything duas.pro offers for a verse: audio
 * and every language. Kept here, so the home page shows it without waiting for the API.
 */
export const HERO_VERSE = {
  arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِرَحْمَتِكَ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ",
  // Ali Fani; start of this verse and of the next one
  audio: {
    path: "/storage/v1/object/public/recitations/dua-kumayl_Ali-Fani_64.mp3",
    start: 5.514,
    end: 17.983,
  },
  translations: [
    { code: "de", name: "Deutsch", text: "O Gott, ich bitte Dich bei Deiner Barmherzigkeit, die alles umfasst." },
    { code: "en", name: "English", text: "O God, I ask You by Your mercy, which embraces all things." },
    {
      code: "fa",
      name: "فارسی",
      text: "ای خداوند، تو را با رحمتت که همه چیز را در بر می‌گیرد، درخواست می‌کنم.",
      rtl: true,
    },
    { code: "tr", name: "Türkçe", text: "Ey Allah'ım, Senden merhametinle istiyorum, ki bu her şeyi kapsar." },
    {
      code: "ur",
      name: "اردو",
      text: "اے اللہ! میں تجھ سے تیری اس رحمت کے وسیلے سے سوال کرتا ہوں، جو سب چیزوں کا احاطہ کرتی ہے۔",
      rtl: true,
    },
    { code: "ar-Latn", name: "Umschrift", text: "Allahumma inni as’aluka bi-rahmatika allati wasi‘at kulla shay’" },
  ],
};

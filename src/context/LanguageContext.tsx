import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "ar";

const strings: Record<string, Record<Lang, string>> = {
  universities: { en: "Universities", ar: "الجامعات" },
  schools: { en: "Schools", ar: "المدارس" },
  programs: { en: "Programs", ar: "البرامج" },
  explore: { en: "Explore", ar: "استكشف" },
  perks: { en: "Perks", ar: "المزايا" },
  compare: { en: "Compare", ar: "قارن" },
  saved: { en: "Saved", ar: "المحفوظات" },
  majlis: { en: "Majlis", ar: "المجلس" },
  heroTitle: { en: "Your UAE education journey starts here", ar: "رحلتك التعليمية في الإمارات تبدأ هنا" },
  heroSub: { en: "Discover universities, programs, and perks for students across the UAE and beyond.", ar: "اكتشف الجامعات والبرامج والمزايا للطلاب في الإمارات وخارجها." },
  searchPlaceholder: { en: "Search universities, programs…", ar: "ابحث عن جامعات وبرامج…" },
  viewAll: { en: "View all", ar: "عرض الكل" },
  save: { en: "Save", ar: "حفظ" },
  saved_btn: { en: "Saved", ar: "محفوظ" },
  compare_btn: { en: "Compare", ar: "قارن" },
  addedToCompare: { en: "Added to compare", ar: "أُضيف للمقارنة" },
  allLevels: { en: "All levels", ar: "جميع المستويات" },
  filterBy: { en: "Filter by", ar: "تصفية حسب" },
  results: { en: "results", ar: "نتائج" },
  acceptance: { en: "Acceptance", ar: "القبول" },
  tuition: { en: "Tuition/yr", ar: "الرسوم/سنة" },
  qsRank: { en: "QS Rank", ar: "تصنيف QS" },
  moeEquiv: { en: "MoE Equivalency", ar: "معادلة وزارة التربية" },
  goldenVisa: { en: "Golden Visa Pathway", ar: "مسار التأشيرة الذهبية" },
  studentID: { en: "Student ID", ar: "الهوية الطلابية" },
  flipCard: { en: "Tap to reveal QR", ar: "اضغط لعرض الرمز" },
  tierExplorer: { en: "Explorer", ar: "مستكشف" },
  tierAchiever: { en: "Achiever", ar: "متميز" },
  tierPioneer: { en: "Pioneer", ar: "رائد" },
  tierElite: { en: "Elite", ar: "النخبة" },
};

type LanguageCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  isRTL: boolean;
};

const Ctx = createContext<LanguageCtx>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
  isRTL: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem("massar-lang") as Lang) ?? "en";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("massar-lang", l);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    html.lang = lang;
  }, [lang]);

  const t = (key: string) => strings[key]?.[lang] ?? key;

  return (
    <Ctx.Provider value={{ lang, setLang, t, isRTL: lang === "ar" }}>
      {children}
    </Ctx.Provider>
  );
}

export const useLang = () => useContext(Ctx);

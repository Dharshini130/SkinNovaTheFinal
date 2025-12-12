type Language = "en" | "ta" | "ml" | "te" | "hi" | "bn" | "mr" | "gu";

type TranslationDictionary = {
  [key: string]: {
    [K in Language]: string;
  };
};

export const staticTranslations: TranslationDictionary = {
  // Navigation
  "Home": {
    en: "Home",
    ta: "முகப்பு",
    ml: "ഹോം",
    te: "హోమ్",
    hi: "होम",
    bn: "হোম",
    mr: "होम",
    gu: "હોમ"
  },
  "Image Upload": {
    en: "Image Upload",
    ta: "படம் பதிவேற்றம்",
    ml: "ചിത്രം അപ്‌ലോഡ്",
    te: "చిత్ర అప్‌లోడ్",
    hi: "छवि अपलोड",
    bn: "ছবি আপলোড",
    mr: "प्रतिमा अपलोड",
    gu: "છબી અપલોડ"
  },
  "Symptom Checker": {
    en: "Symptom Checker",
    ta: "அறிகுறி சரிபார்ப்பு",
    ml: "ലക്ഷണം പരിശോധക",
    te: "లక్షణ తనిఖీ",
    hi: "लक्षण जांचक",
    bn: "লক্ষণ পরীক্ষক",
    mr: "लक्षण तपासक",
    gu: "લક્ષણ તપાસક"
  },
  "Results": {
    en: "Results",
    ta: "முடிவுகள்",
    ml: "ഫലങ്ങൾ",
    te: "ఫలితాలు",
    hi: "परिणाम",
    bn: "ফলাফল",
    mr: "परिणाम",
    gu: "પરિણામો"
  },
  "Chatbot": {
    en: "Chatbot",
    ta: "அரட்டை இயங்கி",
    ml: "ചാറ്റ്ബോട്ട്",
    te: "చాట్‌బాట్",
    hi: "चैटबॉट",
    bn: "চ্যাটবট",
    mr: "चॅटबॉट",
    gu: "ચેટબોટ"
  },
  "Doctor Locator": {
    en: "Doctor Locator",
    ta: "மருத்துவர் கண்டுபிடிப்பு",
    ml: "ഡോക്ടർ ലൊക്കേറ്റർ",
    te: "వైద్యుడు లొకేటర్",
    hi: "डॉक्टर लोकेटर",
    bn: "ডাক্তার লোকেটর",
    mr: "डॉक्टर लोकेटर",
    gu: "ડૉક્ટર લોકેટર"
  },
  "History": {
    en: "History",
    ta: "வரலாறு",
    ml: "ചരിത്രം",
    te: "చరిత్ర",
    hi: "इतिहास",
    bn: "ইতিহাস",
    mr: "इतिहास",
    gu: "ઇતિહાસ"
  },
  "Feedback": {
    en: "Feedback",
    ta: "கருத்து",
    ml: "പ്രതികരണം",
    te: "అభిప్రాయం",
    hi: "प्रतिक्रिया",
    bn: "প্রতিক্রিয়া",
    mr: "अभिप्राय",
    gu: "પ્રતિસાદ"
  }
};

export function getStaticTranslation(text: string, language: Language): string | null {
  const translation = staticTranslations[text];
  if (translation && translation[language]) {
    return translation[language];
  }
  return null;
}

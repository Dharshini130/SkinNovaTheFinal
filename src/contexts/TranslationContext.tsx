import { createContext, useContext, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getStaticTranslation } from "@/lib/translations";

type Language = "en" | "ta" | "ml" | "te" | "hi" | "bn" | "mr" | "gu";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: string) => Promise<string>;
  translations: Record<string, string>;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  ta: "தமிழ்",
  ml: "മലയാളം",
  te: "తెలుగు",
  hi: "हिंदी",
  bn: "বাংলা",
  mr: "मराठी",
  gu: "ગુજરાતી",
};

export const LANGUAGES: { code: Language; name: string }[] = [
  { code: "en", name: LANGUAGE_NAMES.en },
  { code: "ta", name: LANGUAGE_NAMES.ta },
  { code: "ml", name: LANGUAGE_NAMES.ml },
  { code: "te", name: LANGUAGE_NAMES.te },
  { code: "hi", name: LANGUAGE_NAMES.hi },
  { code: "bn", name: LANGUAGE_NAMES.bn },
  { code: "mr", name: LANGUAGE_NAMES.mr },
  { code: "gu", name: LANGUAGE_NAMES.gu },
];

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [translations, setTranslations] = useState<Record<string, string>>({});

  const translate = async (text: string): Promise<string> => {
    if (language === "en") return text;

    // First, try static translation
    const staticTranslation = getStaticTranslation(text, language);
    if (staticTranslation) {
      return staticTranslation;
    }

    // Check cache for AI translations
    const cacheKey = `${language}:${text}`;
    if (translations[cacheKey]) {
      return translations[cacheKey];
    }

    // Fallback to AI translation for dynamic content
    try {
      const { data, error } = await supabase.functions.invoke("translate", {
        body: { text, targetLanguage: language },
      });

      if (error) throw error;

      const translated = data.translatedText || text;
      setTranslations((prev) => ({ ...prev, [cacheKey]: translated }));
      return translated;
    } catch (error) {
      console.error("Translation error:", error);
      return text;
    }
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t: translate, translations }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }
  return context;
}

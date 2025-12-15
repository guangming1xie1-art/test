const translations: Record<string, Record<string, string>> = {
  en: {
    greeting: "Ready for your first task",
  },
  zh: {
    greeting: "准备好迎接你的第一个任务了吗",
  },
};

export function getTranslation(lang: string, key: string): string {
  return translations[lang]?.[key] || translations.en[key] || key;
}

export function getSupportedLanguages(): string[] {
  return Object.keys(translations);
}


import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales';

// A simple translation function that can handle nested keys and basic replacement
export const useTranslation = () => {
    const { lang } = useLanguage();
    const currentTranslations = translations[lang];

    const t = (key: string, replacements?: Record<string, string | number>): string => {
        // Navigate through nested keys e.g., "auth.login"
        const value = key.split('.').reduce<any>((acc, cur) => acc?.[cur], currentTranslations);

        if (typeof value !== 'string') {
            console.warn(`Translation key '${key}' not found for language '${lang}'.`);
            return key; // Return the key itself as a fallback
        }

        // Handle replacements like {{placeholder}}
        if (replacements) {
            return Object.entries(replacements).reduce((acc, [placeholder, replacementValue]) => {
                return acc.replace(new RegExp(`{{${placeholder}}}`, 'g'), String(replacementValue));
            }, value);
        }

        return value;
    };
    
    // A function to get non-string values like arrays (for word list)
    const get = <T>(key: string): T | null => {
         const value = key.split('.').reduce<any>((acc, cur) => acc?.[cur], currentTranslations);
         if (value === undefined) {
             console.warn(`Translation key '${key}' not found for language '${lang}'.`);
             return null;
         }
         return value as T;
    }


    return { t, get, lang };
};

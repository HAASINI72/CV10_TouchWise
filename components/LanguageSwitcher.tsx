
import React from 'react';
import { useLanguage, type Language } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

const languages: { code: Language; name: string, nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const { t } = useTranslation();

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(event.target.value as Language);
  };

  return (
    <div>
      <label htmlFor="language-select" className="sr-only">
        {t('language')}
      </label>
      <select
        id="language-select"
        value={lang}
        onChange={handleLanguageChange}
        className="block w-full sm:w-auto pl-3 pr-8 py-2 text-base border-gray-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 rounded-md font-semibold text-sky-800 bg-sky-100 hover:bg-sky-200 transition-colors"
      >
        {languages.map(({ code, name, nativeName }) => (
          <option key={code} value={code}>
            {nativeName} ({name})
          </option>
        ))}
      </select>
    </div>
  );
}

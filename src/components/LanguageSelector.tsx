import type { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSelector = () => {
  const { i18n } = useTranslation('layout');

  const currentLanguage =
    i18n.resolvedLanguage === 'el' || i18n.language?.startsWith('el')
      ? 'el'
      : 'en';

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    void i18n.changeLanguage(event.target.value);
  };

  return (
    <label className="language-selector">
      <span className="sr-only">Language</span>
      <select
        aria-label="Language"
        value={currentLanguage}
        onChange={handleLanguageChange}
      >
        <option value="en">English</option>
        <option value="el">Elvish</option>
      </select>
    </label>
  );
};

export default LanguageSelector;
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const { t } = useTranslation('layout');

  return (
    <header>
      <div className="logo">{t('header.logo')}</div>
      <nav>
        <ul>
          <li>
            <a href="#team">{t('nav.team')}</a>
          </li>
          <li>
            <a href="#join">{t('nav.join')}</a>
          </li>
        </ul>
      </nav>
      <LanguageSelector />
    </header>
  );
};

export default Header;
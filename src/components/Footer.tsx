import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation('layout');

  return <footer>{t('footer')}</footer>;
};

export default Footer;
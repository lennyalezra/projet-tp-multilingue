import { useTranslation } from 'react-i18next';

const JoinSection = () => {
  const { t } = useTranslation('join');

  return (
    <section className="section" id="join">
      <div className="cta">
        <h2>{t('title')}</h2>
        <p>{t('subtitle')}</p>
        <a href="#" className="btn-primary">
          {t('button')}
        </a>
      </div>
    </section>
  );
};

export default JoinSection;
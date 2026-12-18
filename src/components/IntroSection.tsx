import { useTranslation } from 'react-i18next';

type IntroSectionProps = {
  selectedMemberName: string;
};

const IntroSection = ({ selectedMemberName }: IntroSectionProps) => {
  const { t } = useTranslation('introduction');

  return (
    <section className="intro">
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      <div className="intro-actions">
        <a href="#join" className="btn-primary">
          {t('start')}
        </a>
        <a href="#team" className="btn-secondary">
          {t('meet', { member: selectedMemberName })}
        </a>
      </div>
    </section>
  );
};

export default IntroSection;
import { useTranslation } from 'react-i18next';
import MemberCard from './MemberCard';
import type { MemberId } from './MemberCard';

const MEMBERS: MemberId[] = [
  'legolas',
  'aragorn',
  'gandalf',
  'frodo',
  'sam',
  'gimli',
  'merry',
  'boromir',
  'pippin',
];

type TeamSectionProps = {
  onSelectMember: (memberId: MemberId) => void;
};

const TeamSection = ({ onSelectMember }: TeamSectionProps) => {
  const { t } = useTranslation('team');

  return (
    <section className="section" id="team">
      <h2 className="section-title">{t('title')}</h2>
      <div className="team">
        {MEMBERS.map((memberId) => (
          <MemberCard
            key={memberId}
            memberId={memberId}
            onSelect={onSelectMember}
          />
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
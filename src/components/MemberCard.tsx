import { useTranslation } from 'react-i18next';

export type MemberId =
  | 'legolas'
  | 'aragorn'
  | 'gandalf'
  | 'frodo'
  | 'sam'
  | 'gimli'
  | 'merry'
  | 'boromir'
  | 'pippin';

type MemberCardProps = {
  memberId: MemberId;
  onSelect: (memberId: MemberId) => void;
};

const MemberCard = ({ memberId, onSelect }: MemberCardProps) => {
  const { t } = useTranslation('team');

  return (
    <article
      className="member"
      data-hero={memberId}
      onClick={() => onSelect(memberId)}
    >
      <div className="member-description">
        <p className="member-name">{t(`${memberId}.name`)}</p>
        <p className="member-role">{t(`${memberId}.role`)}</p>
      </div>
    </article>
  );
};

export default MemberCard;
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import IntroSection from './components/IntroSection';
import TeamSection from './components/TeamSection';
import JoinSection from './components/JoinSection';
import Footer from './components/Footer';
import type { MemberId } from './components/MemberCard';

function App() {
  const [selectedMemberId, setSelectedMemberId] = useState<MemberId>('aragorn');
  const { t } = useTranslation('team');

  const handleSelectMember = (memberId: MemberId) => {
    setSelectedMemberId(memberId);
  };

  const selectedMemberName = t(`${selectedMemberId}.name`);

  return (
    <div className="page">
      <Header />
      <main>
        <IntroSection selectedMemberName={selectedMemberName} />
        <TeamSection onSelectMember={handleSelectMember} />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
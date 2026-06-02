import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

export default function OnboardingDone() {
  const navigate = useNavigate();
  const { user, assignBuddy } = useUser();
  const { t } = useLang();
  const firstName = user.name.split(' ')[0] || 'Welcome';
  const isMentor = user.studentType === 'domestic';

  useEffect(() => { assignBuddy(); }, []);

  const buddyName = user.buddy?.name || (isMentor ? t.menteeMatched : t.buddyMatched);

  const items = [
    { icon: isMentor ? '🧑‍🏫' : '✅', bg: '#e6faf4', title: isMentor ? t.menteeMatched : t.buddyMatched, sub: `${user.buddy?.name || '—'} · ${user.campus}` },
    { icon: '📋', bg: '#fff0e6', title: t.checklistReady, sub: t.arrivalTasks },
    { icon: '🗺️', bg: '#f2eeff', title: t.campusMapLoaded, sub: user.campus },
  ];

  return (
    <div className="flex flex-col" style={{ flex: 1, background: 'linear-gradient(160deg, #e6faf4 0%, #F0F4FF 100%)', overflow: 'hidden' }}>
      <StatusBar time="9:44" />
      <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5">
        <div style={{ fontSize: '60px' }}>🎉</div>
        <div className="text-center">
          <div style={{ fontSize: '20px', fontWeight: 800, color: C.deepBlue }}>{t.welcomeMsg(firstName)}</div>
          <div style={{ fontSize: '12px', color: C.coolGray, marginTop: '8px', lineHeight: 1.6, maxWidth: '280px' }}>{t.profileReady}</div>
        </div>
        <div className="w-full flex flex-col gap-2">
          {items.map((item) => (
            <div key={item.title} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{item.title}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('/home')} style={{ background: C.mintGreen, color: 'white', border: 'none', borderRadius: '14px', padding: '16px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', width: '100%', marginTop: '8px', fontFamily: 'inherit', boxShadow: '0 4px 20px rgba(34,201,150,0.35)' }}>
          {t.goToDashboard}
        </button>
      </div>
    </div>
  );
}

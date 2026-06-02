import { useNavigate, useLocation } from 'react-router';
import { C } from '../../colors';
import { useLang } from '../../context/LangContext';

export function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useLang();

  const tabs = [
    { label: t.home, icon: '🏠', path: '/home' },
    { label: t.map, icon: '🗺️', path: '/map' },
    { label: t.events, icon: '📅', path: '/events' },
    { label: t.me, icon: '👤', path: '/profile' },
  ];

  return (
    <div
      className="flex-shrink-0 flex justify-around items-center"
      style={{
        background: C.pureWhite,
        borderTop: `1px solid ${C.lightSlate}`,
        paddingTop: '8px',
        paddingBottom: '14px',
      }}
    >
      {tabs.map((tab) => {
        const isActive = pathname === tab.path || pathname.startsWith(tab.path + '/');
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center gap-1 border-none bg-transparent cursor-pointer"
            style={{
              fontSize: '9px',
              fontWeight: 600,
              color: isActive ? C.deepBlue : C.coolGray,
              padding: '0 8px',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '9px',
                background: isActive ? C.deepBlue : C.iceBlue,
                border: `1px solid ${isActive ? C.deepBlue : C.lightSlate}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
              }}
            >
              {tab.icon}
            </div>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

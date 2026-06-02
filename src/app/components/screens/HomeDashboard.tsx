import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';
import { useNotif } from '../../context/NotifContext';

export default function HomeDashboard() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { t } = useLang();
  const { unreadCount } = useNotif();
  const firstName = user.name.split(' ')[0] || 'there';
  const isMentor = user.studentType === 'domestic';

  // ── 4 tiles — no Map (bottom nav), no Events (bottom nav)
  const buddyTile = isMentor
    ? { icon: '🧑‍🏫', name: t.mentees,  sub: t.studentsToGuide, dot: C.softPurple,  path: '/buddy' }
    : { icon: '🤝',   name: t.buddy,    sub: t.newMessage,      dot: C.coralRed,    path: '/buddy' };

  const showBuddyTile = ['international', 'domestic-new', 'exchange', 'domestic'].includes(user.studentType);

  const tiles = [
    { icon: '📅', name: t.schedule,  sub: t.classesToday, dot: C.brightBlue, path: '/schedule' },
    { icon: '✅', name: t.checklist, sub: t.tasksLeft,    dot: C.warmGold,   path: '/checklist' },
    ...(showBuddyTile ? [buddyTile] : []),
    { icon: '📚', name: t.guides ?? 'Guides', sub: t.cityGuide, dot: C.mintGreen, path: '/city' },
  ];

  // ── Quick links — unique destinations not already in bottom nav or tiles
  const quickLinks = [
    { icon: '🎭', label: t.clubs,         path: '/clubs' },
    { icon: '💬', label: t.forum,         path: '/forum' },
    { icon: '🏘️', label: t.cityGuide,     path: '/city' },
    { icon: '📋', label: t.checklist,     path: '/checklist' },
  ];

  return (
    <div className="flex flex-col" style={{ background: C.iceBlue }}>
      <StatusBar time="10:00" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <div>
          <div style={{ fontSize: '10px', color: C.coolGray }}>{t.goodMorning}</div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: C.deepBlue }}>{firstName}</div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* Bell with live unread badge */}
          <button
            onClick={() => navigate('/notifications')}
            style={{ width: '34px', height: '34px', borderRadius: '10px', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', cursor: 'pointer', position: 'relative' }}
          >
            🔔
            {unreadCount > 0 && (
              <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: C.coralRed, color: 'white', borderRadius: '999px', fontSize: '8px', fontWeight: 700, padding: '1px 5px', lineHeight: 1.5, minWidth: '16px', textAlign: 'center' }}>
                {unreadCount}
              </span>
            )}
          </button>
          <div
            onClick={() => navigate('/profile')}
            style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', cursor: 'pointer' }}
          />
        </div>
      </div>

      <div className="px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: 'linear-gradient(135deg, #002F6C, #3B8EF8)', color: 'white', flexShrink: 0 }}>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>{t.welcomeWeek}</div>
          <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.85 }}>{t.pendingTasks}</div>
          <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.15)', borderRadius: '10px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.25)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: '60%', height: '100%', background: 'white', borderRadius: '999px' }} />
            </div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.9)', flexShrink: 0 }}>6 / 10 steps</div>
          </div>
        </div>

        {/* Tiles — unique shortcuts (no map, no events — those are in bottom nav) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {tiles.map((tile) => (
            <button key={tile.path + tile.name} onClick={() => navigate(tile.path)} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '16px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '4px', minHeight: '84px', position: 'relative', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
              <div style={{ fontSize: '22px' }}>{tile.icon}</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, marginTop: '2px' }}>{tile.name}</div>
              <div style={{ fontSize: '10px', color: C.coolGray }}>{tile.sub}</div>
              <div style={{ position: 'absolute', top: '10px', right: '10px', width: '8px', height: '8px', borderRadius: '999px', background: tile.dot }} />
            </button>
          ))}
        </div>

        {/* Tonight's featured event */}
        <button onClick={() => navigate('/events')} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', width: '100%' }}>
          <div style={{ fontSize: '24px' }}>🎉</div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{t.tonightEvent}</div>
            <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '2px' }}>20:00 · Student Lounge · BDE</div>
          </div>
          <div style={{ marginLeft: 'auto', color: C.coolGray, fontSize: '14px' }}>›</div>
        </button>

        {/* Quick links — unique only */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {quickLinks.map((item) => (
            <button key={item.label} onClick={() => navigate(item.path)} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontFamily: 'inherit' }}>
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              <span style={{ fontSize: '11px', fontWeight: 600, color: C.darkNavy }}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

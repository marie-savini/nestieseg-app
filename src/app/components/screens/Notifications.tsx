import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';
import { useNotif } from '../../context/NotifContext';

interface NotifData {
  id: number; icon: string;
  title: { EN: string; FR: string };
  message: { EN: string; FR: string };
  time: { EN: string; FR: string };
  color: string; bg: string; border: string;
}

const notifData: NotifData[] = [
  { id: 1, icon: '🤝', title: { EN: 'Buddy message', FR: 'Message de votre buddy' }, message: { EN: '"How about 2pm today near the main entrance? ☀️"', FR: '"Et si on se retrouvait à 14h à l\'entrée principale ? ☀️"' }, time: { EN: '2 minutes ago', FR: 'Il y a 2 minutes' }, color: C.brightBlue, bg: '#e9f0ff', border: '#c5d4f8' },
  { id: 2, icon: '⏰', title: { EN: 'Deadline reminder', FR: 'Rappel d\'échéance' }, message: { EN: 'Assignment 1 due in 2 days — Corporate Finance', FR: 'Devoir 1 à rendre dans 2 jours — Finance d\'entreprise' }, time: { EN: '30 minutes ago', FR: 'Il y a 30 minutes' }, color: C.warmGold, bg: '#fffae6', border: '#fde58a' },
  { id: 3, icon: '🎉', title: { EN: 'Event reminder', FR: 'Rappel événement' }, message: { EN: 'BDE Welcome Party starts in 8 hours!', FR: 'La soirée de bienvenue du BDE commence dans 8 heures !' }, time: { EN: '1 hour ago', FR: 'Il y a 1 heure' }, color: C.mintGreen, bg: '#f0fff8', border: C.lightSlate },
  { id: 4, icon: '📋', title: { EN: 'Weekly digest ready', FR: 'Récapitulatif hebdomadaire' }, message: { EN: 'Your integration tips for the week are in!', FR: 'Vos conseils d\'intégration de la semaine sont disponibles !' }, time: { EN: 'This morning', FR: 'Ce matin' }, color: C.coolGray, bg: C.pureWhite, border: C.lightSlate },
  { id: 5, icon: '⭐', title: { EN: 'New event recommendation', FR: 'Nouvel événement recommandé' }, message: { EN: 'Based on your interests: BDE Welcome Party tonight', FR: 'Selon vos intérêts : Soirée de bienvenue BDE ce soir' }, time: { EN: 'Yesterday', FR: 'Hier' }, color: C.softPurple, bg: '#f2eeff', border: '#c9b6f0' },
  { id: 6, icon: '📅', title: { EN: 'Schedule updated', FR: 'Emploi du temps mis à jour' }, message: { EN: 'French Workshop moved to Room B-110 this week', FR: 'L\'atelier français déplacé en salle B-110 cette semaine' }, time: { EN: 'Yesterday', FR: 'Hier' }, color: C.brightBlue, bg: C.pureWhite, border: C.lightSlate },
];

export default function Notifications() {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const { unreadCount, markRead, markAllRead, notifStates } = useNotif();

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:48" />

      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.notificationsTitle}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {unreadCount > 0 && (
            <>
              <div style={{ background: '#fff0f0', color: '#e04545', border: '1px solid #ffc7c7', borderRadius: '999px', padding: '4px 12px', fontSize: '11px', fontWeight: 700 }}>
                {unreadCount} {t.new}
              </div>
              <button onClick={markAllRead} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', color: C.brightBlue, fontWeight: 600, fontFamily: 'inherit' }}>
                {t.markAllRead}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {notifData.map((notif) => {
          const isRead = notifStates[notif.id] ?? true;
          return (
            <button
              key={notif.id}
              onClick={() => markRead(notif.id)}
              style={{ background: isRead ? C.pureWhite : notif.bg, border: `1px solid ${isRead ? C.lightSlate : notif.border}`, borderRadius: '14px', padding: '14px', display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit', opacity: isRead ? 0.75 : 1, transition: 'opacity 0.3s, background 0.3s' }}
            >
              <div style={{ fontSize: '20px', marginTop: '1px', flexShrink: 0 }}>{notif.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, lineHeight: 1.3 }}>{notif.title[lang]}</div>
                  {!isRead && <div style={{ width: '8px', height: '8px', borderRadius: '999px', background: notif.color, flexShrink: 0, marginTop: '4px' }} />}
                </div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '3px', lineHeight: 1.5 }}>{notif.message[lang]}</div>
                <div style={{ fontSize: '9px', color: isRead ? C.coolGray : notif.color, marginTop: '5px', fontWeight: 600 }}>{notif.time[lang]}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

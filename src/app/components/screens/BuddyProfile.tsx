import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

const reportReasons = {
  EN: ['Inappropriate messages', 'Harassment or bullying', 'Disrespectful behaviour', 'No response / ghosting', 'Other'],
  FR: ['Messages inappropriés', 'Harcèlement ou intimidation', 'Comportement irrespectueux', 'Aucune réponse', 'Autre'],
};

export default function BuddyProfile() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { lang, t } = useLang();
  const isMentor = user.studentType === 'domestic';
  const buddy = user.buddy;

  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSent, setReportSent] = useState(false);

  if (!buddy) return null;

  const tags = [buddy.origin, buddy.languages, buddy.rating];
  const title = isMentor ? t.myMentees : t.myBuddy;
  const aboutLabel = `${t.aboutBuddy} ${buddy.firstName}`;

  const sendReport = () => {
    if (!reportReason) return;
    setReportSent(true);
    setShowReport(false);
    setReportReason('');
    setTimeout(() => setReportSent(false), 3000);
  };

  const reportLabel = lang === 'FR' ? '⚑ Signaler' : '⚑ Report';
  const reportTitle = lang === 'FR' ? 'Signaler ce contact' : 'Report this contact';
  const reportHint = lang === 'FR' ? 'Pourquoi signalez-vous ce contact ?' : 'Why are you reporting this contact?';
  const sendLabel = lang === 'FR' ? 'Envoyer le signalement' : 'Send report';
  const cancelLabel = lang === 'FR' ? 'Annuler' : 'Cancel';
  const sentMsg = lang === 'FR' ? '✓ Signalement envoyé à l\'administration' : '✓ Report sent to administration';

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden', position: 'relative' }}>
      <StatusBar time="10:15" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{title}</div>
        </div>
        <button
          onClick={() => setShowReport(true)}
          style={{ background: '#fff0f0', border: '1px solid #ffc7c7', borderRadius: '10px', padding: '5px 12px', fontSize: '11px', fontWeight: 700, color: C.coralRed, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          {reportLabel}
        </button>
      </div>

      {/* Report sent toast */}
      {reportSent && (
        <div style={{ margin: '10px 16px 0', background: '#e6faf4', border: '1px solid #a8ead0', borderRadius: '12px', padding: '10px 14px', fontSize: '11px', fontWeight: 700, color: '#0fa575', textAlign: 'center' }}>
          {sentMsg}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Hero card */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: isMentor ? 'linear-gradient(135deg, #22C996, #3B8EF8)' : 'linear-gradient(135deg, #7C5CBF, #c084f5)', color: 'white' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{ width: '68px', height: '68px', borderRadius: '18px', background: buddy.avatarGrad, border: '3px solid rgba(255,255,255,0.3)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>
              {isMentor ? '🎓' : '😊'}
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 800 }}>{buddy.name}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)', marginTop: '3px' }}>{buddy.program}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)' }}>{user.campus}</div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                {tags.map(tag => (
                  <div key={tag} style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '999px', padding: '3px 10px', fontSize: '9px', fontWeight: 600 }}>{tag}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button onClick={() => navigate('/buddy/chat')} style={{ flex: 1, background: C.deepBlue, color: 'white', border: 'none', borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{t.chat}</button>
          <button style={{ flex: 1, background: '#e9f0ff', color: C.deepBlue, border: '1px solid #c5d4f8', borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{t.meetup}</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
          {[
            { value: isMentor ? '1' : '12', label: t.sessions },
            { value: buddy.rating.replace('⭐ ', ''), label: t.rating },
            { value: '3', label: t.upcoming },
          ].map(stat => (
            <div key={stat.label} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '12px', padding: '12px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: C.deepBlue }}>{stat.value}</div>
              <div style={{ fontSize: '9px', color: C.coolGray, marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Upcoming meetups */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, marginBottom: '10px' }}>{t.upcomingMeetups}</div>
          {[
            { icon: '☕', bg: '#e6faf4', title: isMentor ? 'First check-in call' : 'Admin documents help', sub: 'Tomorrow 14:00 · Library', upcoming: true },
            { icon: '🍕', bg: '#fef0e8', title: 'Campus lunch tour', sub: 'Completed ✓', upcoming: false },
            { icon: '🏛️', bg: '#e9f0ff', title: 'City orientation walk', sub: 'Friday 10:00 · Main entrance', upcoming: true },
          ].map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', borderBottom: idx < 2 ? `1px solid ${C.lightSlate}` : 'none' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: item.upcoming ? C.darkNavy : C.coolGray }}>{item.title}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{item.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* About */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, marginBottom: '6px' }}>{aboutLabel}</div>
          <div style={{ fontSize: '11px', color: C.coolGray, lineHeight: 1.6 }}>{buddy.bio}</div>
        </div>
      </div>

      {/* Report modal */}
      {showReport && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }}>
          <div style={{ background: C.pureWhite, borderRadius: '20px 20px 0 0', padding: '20px 16px', width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: C.darkNavy }}>{reportTitle}</div>
            <div style={{ fontSize: '11px', color: C.coolGray }}>{reportHint}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {reportReasons[lang].map(reason => (
                <button key={reason} onClick={() => setReportReason(reason)} style={{ background: reportReason === reason ? '#fff0f0' : C.pureWhite, border: `1.5px solid ${reportReason === reason ? C.coralRed : C.lightSlate}`, borderRadius: '12px', padding: '10px 14px', textAlign: 'left', fontSize: '12px', fontWeight: reportReason === reason ? 700 : 500, color: reportReason === reason ? C.coralRed : C.darkNavy, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {reportReason === reason && '✓ '}{reason}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setShowReport(false); setReportReason(''); }} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>{cancelLabel}</button>
              <button onClick={sendReport} disabled={!reportReason} style={{ flex: 1, background: reportReason ? C.coralRed : C.lightSlate, color: 'white', border: 'none', borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 700, cursor: reportReason ? 'pointer' : 'not-allowed', fontFamily: 'inherit' }}>{sendLabel}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

export default function SettingsProfile() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { lang, setLang, t } = useLang();
  const [pushNotifs, setPushNotifs] = useState(true);
  const [scheduleReminders, setScheduleReminders] = useState(true);
  const [buddyUpdates, setBuddyUpdates] = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      style={{
        width: '40px',
        height: '22px',
        borderRadius: '999px',
        background: value ? C.mintGreen : '#b0bedd',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background 0.2s',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: value ? '3px' : undefined,
          left: value ? undefined : '3px',
          top: '3px',
          width: '16px',
          height: '16px',
          borderRadius: '999px',
          background: 'white',
          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
          transition: 'all 0.2s',
        }}
      />
    </button>
  );

  return (
    <div className="flex flex-col" style={{ background: C.iceBlue }}>
      <StatusBar time="10:50" />

      {/* Top bar */}
      <div
        style={{
          background: C.pureWhite,
          borderBottom: `1px solid ${C.lightSlate}`,
          padding: '10px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.myProfile}</div>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: C.iceBlue,
            border: `1px solid ${C.lightSlate}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          ✏️
        </div>
      </div>

      <div className="px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Profile hero */}
        <div
          style={{
            borderRadius: '18px',
            padding: '18px 16px',
            background: 'linear-gradient(135deg, #002F6C, #7C5CBF)',
            color: 'white',
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '68px',
              height: '68px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #aac8ff, #7c9ff5)',
              border: '3px solid rgba(255,255,255,0.3)',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
            }}
          >
            👤
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 800 }}>{user.name || 'Your Name'}</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)', marginTop: '3px' }}>{user.program || 'IESEG Student'}</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)' }}>📍 {user.campus}</div>
            <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
              {[user.studentType === 'international' ? '✈️ International' : user.studentType === 'exchange' ? '🔄 Exchange' : user.studentType === 'domestic-new' ? '🏠 New student' : '🎓 Student', '⭐ Yr 1'].map((tag) => (
                <div
                  key={tag}
                  style={{
                    background: 'rgba(255,255,255,0.18)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '999px',
                    padding: '3px 10px',
                    fontSize: '9px',
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
          {[
            { value: '6/10', label: t.checklistStat },
            { value: '2',    label: t.eventsReg },
            { value: '1',    label: t.clubJoined },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: C.pureWhite,
                border: `1px solid ${C.lightSlate}`,
                borderRadius: '12px',
                padding: '12px 8px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: 800, color: C.deepBlue }}>{stat.value}</div>
              <div style={{ fontSize: '9px', color: C.coolGray, marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Language preference */}
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: C.coolGray, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', paddingLeft: '2px' }}>
            {t.preferences}
          </div>
          <div className="flex flex-col gap-2">
            {/* Language */}
            <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: C.darkNavy, fontWeight: 600 }}>
              <span>{t.language}</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {(['EN', 'FR'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    style={{ borderRadius: '8px', padding: '4px 12px', fontSize: '10px', fontWeight: 700, border: `1px solid ${lang === l ? C.deepBlue : C.lightSlate}`, background: lang === l ? C.deepBlue : 'transparent', color: lang === l ? 'white' : C.coolGray, cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    {l === 'EN' ? '🇬🇧 EN' : '🇫🇷 FR'}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            {[
              { icon: '🔔', label: t.pushNotifs, value: pushNotifs, onChange: () => setPushNotifs(!pushNotifs) },
              { icon: '📅', label: t.scheduleReminders, value: scheduleReminders, onChange: () => setScheduleReminders(!scheduleReminders) },
              { icon: '🤝', label: t.buddyUpdates, value: buddyUpdates, onChange: () => setBuddyUpdates(!buddyUpdates) },
            ].map((setting) => (
              <div key={setting.label} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: C.darkNavy, fontWeight: 600 }}>
                <span>{setting.icon} {setting.label}</span>
                <Toggle value={setting.value} onChange={setting.onChange} />
              </div>
            ))}

            {/* Nav rows */}
            {[
              { icon: '✏️', label: t.editProfile },
              { icon: '🆘', label: t.emergencyContacts },
              { icon: '🔒', label: t.privacySettings },
              { icon: '❓', label: t.helpSupport },
            ].map((item) => (
              <button key={item.label} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: C.darkNavy, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', width: '100%', textAlign: 'left' }}>
                <span>{item.icon} {item.label}</span>
                <span style={{ color: C.coolGray, fontSize: '16px' }}>›</span>
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => navigate('/')} style={{ background: '#fff0f0', color: C.coralRed, border: '1px solid #ffc7c7', borderRadius: '14px', padding: '13px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', width: '100%', fontFamily: 'inherit', marginBottom: '8px' }}>
          {t.logOut}
        </button>
      </div>
    </div>
  );
}
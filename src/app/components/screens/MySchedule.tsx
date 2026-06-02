import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';

// ── Course pool — randomly assigned each session ──────────────────────────────
const coursePool = [
  { icon: '📚', bg: '#e9f0ff', color: C.brightBlue, name: 'Strategic Management', prof: 'Prof. Martin', rooms: ['A-204', 'A-206'] },
  { icon: '💰', bg: '#e6faf4', color: C.mintGreen, name: 'Corporate Finance', prof: 'Prof. Laurent', rooms: ['B-112', 'B-114'] },
  { icon: '📊', bg: '#e9f0ff', color: C.brightBlue, name: 'Data Analytics', prof: 'Prof. Dupont', rooms: ['C-301', 'C-305'] },
  { icon: '🌍', bg: '#f2eeff', color: C.softPurple, name: 'Global Business', prof: 'Prof. Smith', rooms: ['A-101', 'A-103'] },
  { icon: '🤝', bg: '#e6faf4', color: C.mintGreen, name: 'Negotiation Skills', prof: 'Prof. Blanc', rooms: ['B-205', 'B-207'] },
  { icon: '🎯', bg: '#fff8e0', color: C.warmGold, name: 'Marketing Strategy', prof: 'Prof. Petit', rooms: ['D-110', 'D-112'] },
  { icon: '🏛️', bg: '#e9f0ff', color: C.brightBlue, name: 'Business Law', prof: 'Prof. Moreau', rooms: ['A-301', 'A-303'] },
  { icon: '📈', bg: '#e6faf4', color: C.mintGreen, name: 'Financial Accounting', prof: 'Prof. Bernard', rooms: ['B-101', 'B-103'] },
  { icon: '🧠', bg: '#f2eeff', color: C.softPurple, name: 'Organisational Behaviour', prof: 'Prof. Leroy', rooms: ['C-201', 'C-203'] },
  { icon: '🌐', bg: '#fff8e0', color: C.warmGold, name: 'International Trade', prof: 'Prof. Garcia', rooms: ['D-201', 'D-203'] },
  { icon: '🇫🇷', bg: '#fff8e0', color: C.warmGold, name: 'French Workshop', prof: 'Language Centre', rooms: ['Welcome Center'] },
  { icon: '💡', bg: '#e9f0ff', color: C.brightBlue, name: 'Innovation & Entrepreneurship', prof: 'Prof. Dubois', rooms: ['A-401', 'A-403'] },
];

const times = ['08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:00', '13:30', '14:00', '14:30', '15:00', '16:00', '16:30'];

function pickRandom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

function buildSchedule() {
  const dayKeys = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const result: Record<string, Array<{ icon: string; bg: string; color: string; name: string; detail: string; isPersonal?: boolean }>> = {};
  const shuffled = shuffle(coursePool);
  let courseIdx = 0;
  dayKeys.forEach((day) => {
    const count = day === 'Thu' ? 1 : day === 'Fri' ? 2 : Math.floor(Math.random() * 2) + 2;
    const dayTimes = shuffle(times).slice(0, count).sort();
    result[day] = dayTimes.map((time) => {
      const course = shuffled[courseIdx % shuffled.length];
      courseIdx++;
      const room = pickRandom(course.rooms);
      return { icon: course.icon, bg: course.bg, color: course.color, name: course.name, detail: `${time} · Room ${room} · ${course.prof}` };
    });
  });
  return result;
}

// ── Personal event color ──────────────────────────────────────────────────────
const PERSONAL_COLOR = '#FF6B6B';
const PERSONAL_BG = '#fff0f0';
const PERSONAL_BORDER = '#ffc7c7';

interface ScheduleItem {
  id: string;
  icon: string;
  bg: string;
  color: string;
  name: string;
  detail: string;
  isPersonal?: boolean;
}

export default function MySchedule() {
  const navigate = useNavigate();
  const { lang, t } = useLang();

  const daysEN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const daysFR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
  const dayKeys = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const days = lang === 'FR' ? daysFR : daysEN;

  // Build a random schedule once per session
  const baseSchedule = useMemo(() => buildSchedule(), []);

  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [personalEvents, setPersonalEvents] = useState<Record<string, ScheduleItem[]>>({});
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');

  // Add personal event modal state
  const [addingEvent, setAddingEvent] = useState(false);
  const [newEventName, setNewEventName] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventNote, setNewEventNote] = useState('');

  const currentDayKey = dayKeys[activeDayIdx];
  const baseCls = (baseSchedule[currentDayKey] || []).map((c, i) => ({ ...c, id: `base-${currentDayKey}-${i}` }));
  const personalCls = personalEvents[currentDayKey] || [];
  const allClasses = [...baseCls, ...personalCls].sort((a, b) => a.detail.localeCompare(b.detail));

  const handleSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => setSyncStatus('synced'), 2000);
  };

  const addPersonalEvent = () => {
    if (!newEventName.trim() || !newEventTime.trim()) return;
    const event: ScheduleItem = {
      id: `personal-${Date.now()}`,
      icon: '📌',
      bg: PERSONAL_BG,
      color: PERSONAL_COLOR,
      name: newEventName.trim(),
      detail: `${newEventTime} · ${newEventNote.trim() || (lang === 'FR' ? 'Événement personnel' : 'Personal event')}`,
      isPersonal: true,
    };
    setPersonalEvents((prev) => ({ ...prev, [currentDayKey]: [...(prev[currentDayKey] || []), event] }));
    setNewEventName('');
    setNewEventTime('');
    setNewEventNote('');
    setAddingEvent(false);
  };

  const removePersonalEvent = (id: string) => {
    setPersonalEvents((prev) => ({ ...prev, [currentDayKey]: (prev[currentDayKey] || []).filter((e) => e.id !== id) }));
  };

  const syncLabel = syncStatus === 'syncing'
    ? (lang === 'FR' ? 'Synchronisation…' : 'Syncing…')
    : syncStatus === 'synced'
    ? (lang === 'FR' ? '✓ Synchronisé' : '✓ Synced')
    : (lang === 'FR' ? '🔗 Sync Google Calendar' : '🔗 Sync Google Calendar');

  const addLabel = lang === 'FR' ? '＋ Ajouter un événement' : '＋ Add personal event';
  const namePlaceholder = lang === 'FR' ? 'Nom de l\'événement…' : 'Event name…';
  const timePlaceholder = lang === 'FR' ? 'Heure (ex: 14:00)' : 'Time (e.g. 14:00)';
  const notePlaceholder = lang === 'FR' ? 'Lieu ou note (optionnel)' : 'Location or note (optional)';

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:10" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.mySchedule}</div>
        </div>
        <button
          onClick={() => setAddingEvent(!addingEvent)}
          style={{ width: '32px', height: '32px', borderRadius: '10px', background: addingEvent ? C.deepBlue : C.iceBlue, border: `1px solid ${addingEvent ? C.deepBlue : C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer', color: addingEvent ? 'white' : C.darkNavy }}
        >
          ➕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

        {/* Google Calendar sync banner */}
        <button
          onClick={handleSync}
          disabled={syncStatus === 'syncing'}
          style={{ background: syncStatus === 'synced' ? '#e6faf4' : '#e9f0ff', border: `1px solid ${syncStatus === 'synced' ? '#a8ead0' : '#c5d4f8'}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: syncStatus === 'syncing' ? 'default' : 'pointer', fontFamily: 'inherit', width: '100%', textAlign: 'left' }}
        >
          <div style={{ fontSize: '20px' }}>{syncStatus === 'synced' ? '✅' : syncStatus === 'syncing' ? '⏳' : '📅'}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: syncStatus === 'synced' ? '#0fa575' : C.deepBlue }}>{syncLabel}</div>
            <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>
              {syncStatus === 'synced'
                ? (lang === 'FR' ? 'Votre agenda Google est connecté' : 'Your Google Calendar is connected')
                : (lang === 'FR' ? 'Importez vos événements personnels' : 'Import your personal events')}
            </div>
          </div>
          {syncStatus === 'idle' && <span style={{ color: C.coolGray, fontSize: '14px' }}>›</span>}
        </button>

        {/* Day chips */}
        <div className="flex gap-2">
          {days.map((day, i) => (
            <button key={day} onClick={() => setActiveDayIdx(i)} style={{ flex: 1, padding: '7px 0', borderRadius: '999px', fontSize: '11px', fontWeight: 600, border: `1px solid ${activeDayIdx === i ? C.deepBlue : C.lightSlate}`, background: activeDayIdx === i ? C.deepBlue : C.pureWhite, color: activeDayIdx === i ? 'white' : C.coolGray, cursor: 'pointer', fontFamily: 'inherit' }}>
              {day}
            </button>
          ))}
        </div>

        {/* Add personal event form */}
        {addingEvent && (
          <div style={{ background: C.pureWhite, border: `1px solid ${PERSONAL_BORDER}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: PERSONAL_COLOR }}>
              📌 {addLabel}
            </div>
            <input value={newEventName} onChange={(e) => setNewEventName(e.target.value)} placeholder={namePlaceholder} style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '12px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }} />
            <input value={newEventTime} onChange={(e) => setNewEventTime(e.target.value)} placeholder={timePlaceholder} style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '12px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }} />
            <input value={newEventNote} onChange={(e) => setNewEventNote(e.target.value)} placeholder={notePlaceholder} style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '12px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }} />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setAddingEvent(false)} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>
                {lang === 'FR' ? 'Annuler' : 'Cancel'}
              </button>
              <button onClick={addPersonalEvent} disabled={!newEventName.trim() || !newEventTime.trim()} style={{ flex: 1, background: newEventName.trim() && newEventTime.trim() ? PERSONAL_COLOR : C.lightSlate, color: 'white', border: 'none', borderRadius: '10px', padding: '9px', fontSize: '11px', fontWeight: 700, cursor: newEventName.trim() && newEventTime.trim() ? 'pointer' : 'not-allowed', fontFamily: 'inherit' }}>
                {lang === 'FR' ? 'Ajouter' : 'Add'}
              </button>
            </div>
          </div>
        )}

        {/* Legend */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingLeft: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10px', color: C.coolGray }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: C.brightBlue }} />
            {lang === 'FR' ? 'Cours' : 'Classes'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10px', color: C.coolGray }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: PERSONAL_COLOR }} />
            {lang === 'FR' ? 'Personnel' : 'Personal'}
          </div>
        </div>

        {/* Schedule items */}
        <div className="flex flex-col gap-3">
          {allClasses.length === 0 && (
            <div style={{ textAlign: 'center', padding: '30px 20px', color: C.coolGray }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎉</div>
              <div style={{ fontSize: '12px', fontWeight: 600 }}>{lang === 'FR' ? 'Pas de cours ce jour !' : 'No classes today!'}</div>
            </div>
          )}
          {allClasses.map((cls) => (
            <div key={cls.id} style={{ background: cls.isPersonal ? PERSONAL_BG : C.pureWhite, border: `1px solid ${cls.isPersonal ? PERSONAL_BORDER : C.lightSlate}`, borderLeft: `3px solid ${cls.color}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: cls.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{cls.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: cls.isPersonal ? PERSONAL_COLOR : C.darkNavy }}>{cls.name}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '2px' }}>{cls.detail}</div>
              </div>
              {cls.isPersonal && (
                <button onClick={() => removePersonalEvent(cls.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px', color: C.coolGray, padding: '2px 4px', flexShrink: 0 }}>✕</button>
              )}
            </div>
          ))}
        </div>

        {/* Deadline warning */}
        <div style={{ background: '#fffae6', border: '1px solid #fde58a', borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '16px' }}>⏰</span>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: C.darkNavy }}>{t.deadlineApproaching}</div>
            <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '2px' }}>
              {lang === 'FR' ? 'Devoir 1 · Vendredi · Finance d\'entreprise' : 'Assignment 1 · Friday · Corporate Finance'}
            </div>
          </div>
        </div>

        {/* Credit equivalence */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{t.creditEquivalence}</div>
          <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '4px', lineHeight: 1.6 }}>
            Strategic Mgmt → 4 ECTS · Corp. Finance → 4 ECTS<br />
            Data Analytics → 3 ECTS · Global Business → 3 ECTS
          </div>
        </div>
      </div>
    </div>
  );
}

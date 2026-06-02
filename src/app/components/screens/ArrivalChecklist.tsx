import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';

interface ChecklistItem {
  id: string;
  title: string;
  sub: string;
  priority?: 'high' | 'medium';
  done: boolean;
}

const internationalItems: ChecklistItem[] = [
  { id: '1', title: 'Upload student ID', sub: 'Required for all services', done: true },
  { id: '2', title: 'Activate student card', sub: 'Welcome Desk, Ground floor', done: true },
  { id: '3', title: 'Contact your buddy', sub: 'Say hi and plan your first meetup', priority: 'high', done: false },
  { id: '4', title: 'Open French bank account', sub: 'Due in 2 days · High priority', priority: 'high', done: false },
  { id: '5', title: 'Register health insurance', sub: 'CAF / CPAM online portal', priority: 'medium', done: false },
  { id: '6', title: 'Confirm housing contract', sub: 'Upload signed PDF', done: false },
  { id: '7', title: 'Get transit pass (Navigo)', sub: 'Île-de-France monthly pass', done: false },
  { id: '8', title: 'Register with OFII', sub: 'For non-EU students only', done: false },
  { id: '9', title: 'Set up student email', sub: 'firstname.lastname@ieseg.fr', done: true },
  { id: '10', title: 'Download course materials', sub: 'Via MyIESEG portal', done: true },
  { id: '11', title: 'Attend Welcome Week events', sub: 'See Events calendar', done: false },
];

const exchangeItems: ChecklistItem[] = [
  { id: '1', title: 'Activate student card', sub: 'Welcome Desk, Ground floor', done: true },
  { id: '2', title: 'Contact your buddy', sub: 'Say hi and plan your first meetup', priority: 'high', done: false },
  { id: '3', title: 'Get a French SIM card', sub: 'Free Mobile or Lebara near campus', priority: 'high', done: false },
  { id: '4', title: 'Set up student email', sub: 'firstname.lastname@ieseg.fr', done: true },
  { id: '5', title: 'Register health insurance', sub: 'European Health Insurance Card or local', priority: 'medium', done: false },
  { id: '6', title: 'Confirm housing contract', sub: 'Upload signed PDF', done: false },
  { id: '7', title: 'Get transit pass (Navigo)', sub: 'Île-de-France monthly pass', done: false },
  { id: '8', title: 'Download course materials', sub: 'Via MyIESEG portal', done: false },
  { id: '9', title: 'Validate exchange credit agreement', sub: 'Submit to your home university', priority: 'medium', done: false },
  { id: '10', title: 'Attend Welcome Week events', sub: 'See Events calendar', done: false },
  { id: '11', title: 'Explore the neighbourhood', sub: 'La Défense & Paris city centre', done: false },
];

const domesticNewItems: ChecklistItem[] = [
  { id: '1', title: 'Upload student ID', sub: 'Required for all services', done: true },
  { id: '2', title: 'Activate student card', sub: 'Welcome Desk, Ground floor', done: true },
  { id: '3', title: 'Contact your buddy', sub: 'Say hi and plan your first meetup', priority: 'high', done: false },
  { id: '4', title: 'Set up student email', sub: 'firstname.lastname@ieseg.fr', done: true },
  { id: '5', title: 'Get transit pass (Navigo)', sub: 'Île-de-France monthly pass', done: false },
  { id: '6', title: 'Confirm housing contract', sub: 'Upload signed PDF', priority: 'medium', done: false },
  { id: '7', title: 'Register for health insurance (CVEC)', sub: 'etudiant.gouv.fr', priority: 'high', done: false },
  { id: '8', title: 'Download course materials', sub: 'Via MyIESEG portal', done: true },
  { id: '9', title: 'Join a student club', sub: 'See Clubs directory', done: false },
  { id: '10', title: 'Attend Welcome Week events', sub: 'See Events calendar', done: false },
];

const domesticItems: ChecklistItem[] = [
  { id: '1', title: 'Re-activate student email', sub: 'firstname.lastname@ieseg.fr', priority: 'high', done: false },
  { id: '2', title: 'Activate student card', sub: 'Welcome Desk, Ground floor', done: false },
  { id: '3', title: 'Choose elective classes', sub: 'Deadline: end of first week', priority: 'high', done: false },
  { id: '4', title: 'Update housing information', sub: 'New address if applicable', priority: 'medium', done: false },
  { id: '5', title: 'Renew Navigo pass', sub: 'Île-de-France monthly pass', done: false },
  { id: '6', title: 'Download new course materials', sub: 'Via MyIESEG portal', done: false },
  { id: '7', title: 'Check internship requirements', sub: 'Career Centre, Building A', priority: 'medium', done: false },
  { id: '8', title: 'Register for mentor programme', sub: 'Help a new student settle in', done: false },
  { id: '9', title: 'Update CV on career portal', sub: 'careers.ieseg.fr', done: false },
  { id: '10', title: 'Book academic advisor meeting', sub: 'Plan your semester ahead', done: false },
];

function getChecklistConfig(studentType: string): {
  title: string;
  heroTitle: string;
  heroSub: string;
  gradient: string;
  items: ChecklistItem[];
} {
  switch (studentType) {
    case 'exchange':
      return {
        title: 'Exchange checklist',
        heroTitle: "You're almost settled!",
        heroSub: 'Complete these tasks to make the most of your exchange semester.',
        gradient: 'linear-gradient(135deg, #7C5CBF, #3B8EF8)',
        items: exchangeItems,
      };
    case 'domestic-new':
      return {
        title: 'Arrival checklist',
        heroTitle: "Welcome to IESEG!",
        heroSub: 'Complete these tasks to get fully set up before classes start.',
        gradient: 'linear-gradient(135deg, #FF9A62, #FFB800)',
        items: domesticNewItems,
      };
    case 'domestic':
      return {
        title: 'Back-to-school checklist',
        heroTitle: 'Good to have you back!',
        heroSub: 'A few things to sort out before the new semester kicks off.',
        gradient: 'linear-gradient(135deg, #22C996, #3B8EF8)',
        items: domesticItems,
      };
    default: // international
      return {
        title: 'Arrival checklist',
        heroTitle: "Don't miss a step",
        heroSub: 'Complete these tasks to be fully settled before classes start.',
        gradient: 'linear-gradient(135deg, #FFB800, #FF9A62)',
        items: internationalItems,
      };
  }
}

// ── Association custom checklist ──────────────────────────────────────────────

function AssociationChecklist() {
  const navigate = useNavigate();
  const { user } = useUser();
  const assocName =
    user.association === 'bda' ? 'Bureau des Arts'
    : user.association === 'bde' ? 'Bureau des Élèves'
    : user.association === 'bds' ? 'Bureau des Sports'
    : 'Association';

  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newSub, setNewSub] = useState('');
  const [adding, setAdding] = useState(false);

  const toggle = (id: string) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));

  const addItem = () => {
    if (!newTitle.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), title: newTitle.trim(), sub: newSub.trim() || 'Custom task', done: false },
    ]);
    setNewTitle('');
    setNewSub('');
    setAdding(false);
  };

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((item) => item.id !== id));

  const doneCount = items.filter((i) => i.done).length;
  const progress = items.length > 0 ? (doneCount / items.length) * 100 : 0;

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:20" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>Event checklist</div>
        </div>
        <div style={{ background: '#fffae6', color: '#c27a00', border: '1px solid #fde58a', borderRadius: '999px', padding: '4px 12px', fontSize: '11px', fontWeight: 700 }}>
          {items.length > 0 ? `${doneCount}/${items.length}` : 'Empty'}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: 'linear-gradient(135deg, #FF9A62, #FFB800)', color: 'white' }}>
          <div style={{ fontSize: '22px', marginBottom: '6px' }}>🏛️</div>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>{assocName}</div>
          <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.9, lineHeight: 1.5 }}>
            Build your own checklist for upcoming events and tasks.
          </div>
          {items.length > 0 && (
            <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', padding: '10px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '6px', color: 'white' }}>
                <span>Overall progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.3)', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: 'white', borderRadius: '999px', transition: 'width 0.4s ease' }} />
              </div>
            </div>
          )}
        </div>

        {/* Add task button */}
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            style={{ background: C.deepBlue, color: 'white', border: 'none', borderRadius: '14px', padding: '12px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}
          >
            ＋ Add a task
          </button>
        )}

        {/* Add task form */}
        {adding && (
          <div style={{ background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Task name…"
              style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '12px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }}
            />
            <input
              value={newSub}
              onChange={(e) => setNewSub(e.target.value)}
              placeholder="Details (optional)…"
              style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '11px', color: C.coolGray, outline: 'none', fontFamily: 'inherit' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setAdding(false)} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>Cancel</button>
              <button onClick={addItem} style={{ flex: 1, background: C.deepBlue, color: 'white', border: 'none', borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>Add</button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {items.length === 0 && !adding && (
          <div style={{ textAlign: 'center', padding: '30px 20px', color: C.coolGray }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>📝</div>
            <div style={{ fontSize: '12px', fontWeight: 600 }}>No tasks yet</div>
            <div style={{ fontSize: '11px', marginTop: '4px' }}>Tap "Add a task" to build your event checklist.</div>
          </div>
        )}

        {/* Checklist */}
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <div
              key={item.id}
              style={{ background: item.done ? '#f8fff8' : C.pureWhite, border: `1px solid ${item.done ? '#b8e6c8' : C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              <button
                onClick={() => toggle(item.id)}
                style={{ width: '22px', height: '22px', borderRadius: '7px', border: `2px solid ${item.done ? '#5dcca0' : '#b0bedd'}`, background: item.done ? '#e6faf4' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#0fa575', flexShrink: 0, cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {item.done ? '✓' : ''}
              </button>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: item.done ? C.coolGray : C.darkNavy, textDecoration: item.done ? 'line-through' : 'none' }}>{item.title}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{item.sub}</div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', color: C.coolGray, padding: '2px 4px', flexShrink: 0 }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Standard checklist ────────────────────────────────────────────────────────

export default function ArrivalChecklist() {
  const navigate = useNavigate();
  const { user } = useUser();

  // Association members get their own custom checklist
  if (user.program === 'Member of an association') {
    return <AssociationChecklist />;
  }

  const config = getChecklistConfig(user.studentType);
  const [items, setItems] = useState<ChecklistItem[]>(config.items);

  const toggle = (id: string) =>
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));

  const doneCount = items.filter((i) => i.done).length;
  const progress = (doneCount / items.length) * 100;

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:20" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{config.title}</div>
        </div>
        <div style={{ background: '#fffae6', color: '#c27a00', border: '1px solid #fde58a', borderRadius: '999px', padding: '4px 12px', fontSize: '11px', fontWeight: 700 }}>
          {doneCount}/{items.length}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: config.gradient, color: 'white' }}>
          <div style={{ fontSize: '22px', marginBottom: '6px' }}>📋</div>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>{config.heroTitle}</div>
          <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.9, lineHeight: 1.5 }}>{config.heroSub}</div>
          <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '6px', color: 'white' }}>
              <span>Overall progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.3)', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'white', borderRadius: '999px', transition: 'width 0.4s ease' }} />
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => toggle(item.id)}
              style={{ background: item.done ? '#f8fff8' : C.pureWhite, border: `1px solid ${item.done ? '#b8e6c8' : C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }}
            >
              <div style={{ width: '22px', height: '22px', borderRadius: '7px', border: `2px solid ${item.done ? '#5dcca0' : '#b0bedd'}`, background: item.done ? '#e6faf4' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#0fa575', flexShrink: 0, transition: 'all 0.2s' }}>
                {item.done ? '✓' : ''}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: item.done ? C.coolGray : C.darkNavy, textDecoration: item.done ? 'line-through' : 'none' }}>{item.title}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{item.sub}</div>
              </div>
              {item.priority === 'high' && !item.done && (
                <div style={{ width: '8px', height: '8px', borderRadius: '999px', background: C.coralRed, flexShrink: 0 }} />
              )}
              {item.priority === 'medium' && !item.done && (
                <div style={{ width: '8px', height: '8px', borderRadius: '999px', background: C.warmGold, flexShrink: 0 }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

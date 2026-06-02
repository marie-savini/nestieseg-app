import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';
import { useUser } from '../../context/UserContext';

const eventCategories = {
  EN: ['All', 'Social', 'Sports', 'Arts & Culture', 'Business', 'Humanitarian'],
  FR: ['Tout', 'Social', 'Sports', 'Arts & Culture', 'Business', 'Humanitaire'],
};

// interests that match each event (used for recommendations)
export const events = [
  { id: '1',  icon: '🎉', iconBg: '#e9f0ff',  type: 'Social',          interests: ['social', 'international'],  assoc: 'BDE', featured: true,  day: 14,
    title: { EN: 'BDE Welcome Party',                    FR: 'Soirée de bienvenue du BDE' },
    time:  { EN: 'Today · 20:00',                        FR: "Aujourd'hui · 20:00" },
    location: 'Student Lounge' },

  { id: '2',  icon: '⚽', iconBg: '#e6faf4',  type: 'Sports',          interests: ['sports'],                    assoc: 'BDS', featured: false, day: 15,
    title: { EN: 'Inter-school Football Tournament',     FR: 'Tournoi de football inter-écoles' },
    time:  { EN: 'Saturday · 09:00',                     FR: 'Samedi · 09:00' },
    location: 'Sports Complex' },

  { id: '3',  icon: '🎨', iconBg: '#f2eeff',  type: 'Arts & Culture',  interests: ['art', 'theater'],            assoc: "BDA / L'Atelier", featured: false, day: 16,
    title: { EN: 'BDA Art Exhibition Opening',           FR: "Vernissage de l'exposition BDA" },
    time:  { EN: 'Friday · 18:00',                       FR: 'Vendredi · 18:00' },
    location: 'Arts Building' },

  { id: '4',  icon: '💡', iconBg: '#fff8e0',  type: 'Business',        interests: ['entrepreneurship'],          assoc: 'Impakt Makers', featured: false, day: 17,
    title: { EN: 'Start-up Pitch Night',                 FR: 'Soirée pitch start-ups' },
    time:  { EN: 'Saturday · 17:00',                     FR: 'Samedi · 17:00' },
    location: 'Main Auditorium' },

  { id: '5',  icon: '🎙️', iconBg: '#f2eeff', type: 'Arts & Culture',  interests: ['networking', 'international'], assoc: 'TEDxIÉSEG', featured: false, day: 18,
    title: { EN: 'TEDxIÉSEG 2026',                       FR: 'TEDxIÉSEG 2026' },
    time:  { EN: 'Sunday · 14:00',                       FR: 'Dimanche · 14:00' },
    location: 'Grand Amphithéâtre' },

  { id: '6',  icon: '❤️', iconBg: '#fff0f0',  type: 'Humanitarian',    interests: ['humanitarian', 'social'],    assoc: 'BDH', featured: false, day: 19,
    title: { EN: 'BDH Charity Gala',                     FR: 'Gala caritatif du BDH' },
    time:  { EN: 'Monday · 19:00',                       FR: 'Lundi · 19:00' },
    location: 'Student Lounge' },

  { id: '7',  icon: '📈', iconBg: '#e6faf4',  type: 'Business',        interests: ['finance', 'networking'],     assoc: 'IÉSEG Finance', featured: false, day: 20,
    title: { EN: 'Finance & Investment Workshop',        FR: 'Atelier finance & investissement' },
    time:  { EN: 'Tuesday · 18:00',                      FR: 'Mardi · 18:00' },
    location: 'Building B, Room 201' },

  { id: '8',  icon: '🌍', iconBg: '#fef0e8',  type: 'Social',          interests: ['international', 'social'],   assoc: 'International Club', featured: false, day: 21,
    title: { EN: 'International Culture Night',          FR: 'Soirée cultures du monde' },
    time:  { EN: 'Wednesday · 19:30',                    FR: 'Mercredi · 19:30' },
    location: 'Student Lounge' },

  { id: '9',  icon: '😂', iconBg: '#fff8e0',  type: 'Arts & Culture',  interests: ['comedy', 'social'],          assoc: "Comed'IÉSEG", featured: false, day: 22,
    title: { EN: "Comed'IÉSEG Stand-up Night",           FR: "Soirée stand-up de Comed'IÉSEG" },
    time:  { EN: 'Thursday · 20:00',                     FR: 'Jeudi · 20:00' },
    location: 'Salle des Fêtes' },

  { id: '10', icon: '♻️', iconBg: '#e6faf4',  type: 'Humanitarian',    interests: ['sustainability', 'social'],  assoc: 'Sustainable Dev Club', featured: false, day: 23,
    title: { EN: 'Campus Green Day',                     FR: 'Journée verte du campus' },
    time:  { EN: 'Friday · 12:00',                       FR: 'Vendredi · 12:00' },
    location: 'Campus Garden' },

  { id: '11', icon: '🎭', iconBg: '#f2eeff',  type: 'Arts & Culture',  interests: ['theater', 'art'],            assoc: 'Theater Club', featured: false, day: 24,
    title: { EN: 'Spring Theater Show',                  FR: 'Spectacle de théâtre de printemps' },
    time:  { EN: 'Saturday · 18:30',                     FR: 'Samedi · 18:30' },
    location: 'Arts Building, Studio 1' },

  { id: '12', icon: '🍷', iconBg: '#fff0e6',  type: 'Social',          interests: ['gastronomy', 'social'],      assoc: 'Gastronomy Club', featured: false, day: 25,
    title: { EN: 'French Gastronomy Evening',            FR: 'Soirée gastronomie française' },
    time:  { EN: 'Sunday · 19:00',                       FR: 'Dimanche · 19:00' },
    location: 'Student Restaurant' },
];

const calDays = [
  { day: 12, label: 'L' }, { day: 13, label: 'M' }, { day: 14, label: 'M', active: true },
  { day: 15, label: 'J', event: true }, { day: 16, label: 'V', event: true },
  { day: 17, label: 'S', event: true }, { day: 18, label: 'D' },
];

export default function EventsCalendar() {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const { user } = useUser();
  const cats = eventCategories[lang];
  const [activeCategory, setActiveCategory] = useState(cats[0]);
  const [registered, setRegistered] = useState<Set<string>>(new Set());

  const catMapEN: Record<string, string> = {
    'Tout': 'All', 'Académique': 'Academic', 'Humanitaire': 'Humanitarian', 'Arts & Culture': 'Arts & Culture',
  };
  const activeCatEN = catMapEN[activeCategory] || activeCategory;

  const filtered = activeCatEN === 'All' ? events : events.filter(e => e.type === activeCatEN);

  const isRecommended = (event: typeof events[0]) =>
    user.interests.length > 0 && event.interests.some(i => user.interests.includes(i));

  const toggleRegister = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRegistered(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });
  };

  const recommendedLabel = lang === 'FR' ? '⭐ Recommandé pour vous' : '⭐ Recommended for you';

  return (
    <div className="flex flex-col" style={{ background: C.iceBlue }}>
      <StatusBar time="10:30" />

      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.eventsTitle}</div>
        <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer' }}>➕</div>
      </div>

      <div className="px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto" style={{ flexWrap: 'nowrap', paddingBottom: '2px' }}>
          {cats.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: '6px 13px', borderRadius: '999px', fontSize: '10px', fontWeight: 600, border: `1px solid ${activeCategory === cat ? C.deepBlue : C.lightSlate}`, background: activeCategory === cat ? C.deepBlue : C.pureWhite, color: activeCategory === cat ? 'white' : C.coolGray, cursor: 'pointer', flexShrink: 0, fontFamily: 'inherit' }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Mini calendar */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '16px', padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{lang === 'FR' ? 'Mai 2026' : 'May 2026'}</div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.coolGray, fontSize: '14px' }}>‹</button>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.coolGray, fontSize: '14px' }}>›</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {calDays.map(d => (
              <div key={d.day} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '9px', color: C.coolGray, paddingBottom: '4px', fontWeight: 600 }}>{d.label}</div>
                <div style={{ fontSize: '10px', padding: '6px 2px', borderRadius: '8px', background: d.active ? C.deepBlue : C.pureWhite, color: d.active ? 'white' : C.darkNavy, border: d.active ? 'none' : `1px solid ${C.lightSlate}`, fontWeight: d.active ? 700 : 400, position: 'relative' }}>
                  {d.day}
                  {d.event && <span style={{ position: 'absolute', top: '2px', right: '2px', width: '5px', height: '5px', borderRadius: '999px', background: C.coralRed }} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event list */}
        <div className="flex flex-col gap-2">
          {filtered.map(event => {
            const isReg = registered.has(event.id);
            const rec = isRecommended(event);
            return (
              <div key={event.id} onClick={() => navigate(`/events/${event.id}`)} style={{ background: event.featured ? '#e9f0ff' : C.pureWhite, border: `1px solid ${rec ? C.warmGold : event.featured ? '#c5d4f8' : C.lightSlate}`, borderRadius: '14px', padding: '13px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {rec && (
                  <div style={{ fontSize: '9px', fontWeight: 700, color: '#7a5000', background: '#fffae6', border: '1px solid #fde58a', borderRadius: '999px', padding: '3px 10px', alignSelf: 'flex-start' }}>
                    {recommendedLabel}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: event.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{event.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{event.title[lang]}</div>
                    <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{event.time[lang]} · {event.location}</div>
                    <div style={{ fontSize: '9px', color: C.brightBlue, marginTop: '2px', fontWeight: 600 }}>🏛️ {event.assoc}</div>
                  </div>
                </div>
                {event.featured ? (
                  <button onClick={e => toggleRegister(event.id, e)} style={{ background: isReg ? C.mintGreen : C.deepBlue, color: 'white', border: 'none', borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}>
                    {isReg ? t.registered : t.registerNow}
                  </button>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={e => toggleRegister(event.id, e)} style={{ background: isReg ? '#e6faf4' : '#e9f0ff', color: isReg ? '#0fa575' : C.deepBlue, border: `1px solid ${isReg ? '#a8ead0' : '#c5d4f8'}`, borderRadius: '8px', padding: '5px 12px', fontSize: '10px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                      {isReg ? t.going : t.register}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

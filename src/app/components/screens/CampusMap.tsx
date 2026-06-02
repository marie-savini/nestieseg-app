import { useState } from 'react';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';

const categoriesEN = ['All', 'Classrooms', 'Offices', 'Services', 'Food'];
const categoriesFR = ['Tout', 'Salles', 'Bureaux', 'Services', 'Restauration'];

const rooms = {
  EN: [
    { icon: '🏫', bg: '#e9f0ff', name: 'A-204 · Marketing', sub: '2nd floor · 5 min walk', color: C.brightBlue },
    { icon: '📋', bg: '#fef8e6', name: 'Admissions Office', sub: 'Ground floor · Open', color: C.warmGold },
    { icon: '📚', bg: '#e6faf4', name: 'Library · Level 3', sub: 'Open until 22:00', color: C.mintGreen },
    { icon: '🍽️', bg: '#fff0e6', name: 'Student Restaurant', sub: 'Ground floor · 12–14h', color: C.coralRed },
  ],
  FR: [
    { icon: '🏫', bg: '#e9f0ff', name: 'A-204 · Marketing', sub: '2e étage · 5 min à pied', color: C.brightBlue },
    { icon: '📋', bg: '#fef8e6', name: 'Bureau des admissions', sub: 'Rez-de-chaussée · Ouvert', color: C.warmGold },
    { icon: '📚', bg: '#e6faf4', name: 'Bibliothèque · Niveau 3', sub: 'Ouvert jusqu\'à 22h00', color: C.mintGreen },
    { icon: '🍽️', bg: '#fff0e6', name: 'Restaurant étudiant', sub: 'Rez-de-chaussée · 12h–14h', color: C.coralRed },
  ],
};

const legendLabels = { EN: ['You', 'Admin', 'Library'], FR: ['Vous', 'Admin', 'Biblio'] };

export default function CampusMap() {
  const { lang, t } = useLang();
  const [activeCategory, setActiveCategory] = useState(0);
  const [campus, setCampus] = useState('Paris');
  const categories = lang === 'FR' ? categoriesFR : categoriesEN;
  const currentRooms = rooms[lang];
  const legend = legendLabels[lang];

  return (
    <div className="flex flex-col" style={{ background: C.iceBlue }}>
      <StatusBar time="10:05" />

      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.campusMapTitle}</div>
        <button onClick={() => setCampus(campus === 'Paris' ? 'Lille' : 'Paris')} style={{ background: '#e6faf4', color: '#0fa575', border: '1px solid #a8ead0', borderRadius: '999px', padding: '5px 13px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
          {campus} ▾
        </button>
      </div>

      <div className="px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: C.coolGray }}>
          {t.searchRoom}
        </div>

        {/* SVG Map */}
        <div style={{ background: 'linear-gradient(135deg, #dce8ff 0%, #c9dbff 100%)', borderRadius: '18px', height: '170px', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
          <svg width="100%" height="100%" viewBox="0 0 340 170" style={{ position: 'absolute', inset: 0 }}>
            <rect x="20" y="20" width="200" height="18" rx="4" fill="rgba(255,255,255,0.6)" />
            <rect x="50" y="38" width="18" height="110" rx="4" fill="rgba(255,255,255,0.6)" />
            <rect x="68" y="110" width="168" height="18" rx="4" fill="rgba(255,255,255,0.6)" />
            <rect x="120" y="20" width="18" height="90" rx="4" fill="rgba(255,255,255,0.4)" />
            <rect x="200" y="38" width="18" height="72" rx="4" fill="rgba(255,255,255,0.4)" />
            <rect x="80" y="42" width="34" height="28" rx="6" fill="rgba(0,47,108,0.12)" />
            <rect x="142" y="42" width="52" height="40" rx="6" fill="rgba(0,47,108,0.12)" />
            <rect x="80" y="80" width="34" height="24" rx="6" fill="rgba(0,47,108,0.1)" />
            <rect x="222" y="42" width="60" height="60" rx="6" fill="rgba(0,47,108,0.1)" />
            <circle cx="155" cy="95" r="12" fill="rgba(59,142,248,0.2)" />
            <circle cx="155" cy="95" r="8" fill="rgba(59,142,248,0.3)" />
            <circle cx="155" cy="95" r="7" fill={C.brightBlue} stroke="white" strokeWidth="2" />
            <circle cx="96" cy="55" r="7" fill={C.coralRed} stroke="white" strokeWidth="2" />
            <circle cx="250" cy="68" r="7" fill={C.mintGreen} stroke="white" strokeWidth="2" />
            <circle cx="170" cy="120" r="7" fill={C.warmGold} stroke="white" strokeWidth="2" />
          </svg>
          <div style={{ position: 'absolute', top: '8px', left: '10px', fontSize: '9px', fontWeight: 700, color: '#4a6fa5', opacity: 0.8, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {lang === 'FR' ? 'Plan du campus' : 'Campus Plan'} — {campus}
          </div>
          <div style={{ position: 'absolute', bottom: '8px', right: '10px', display: 'flex', gap: '8px' }}>
            {[C.brightBlue, C.coralRed, C.mintGreen].map((color, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '8px', color: '#4a6fa5', fontWeight: 600 }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '999px', background: color }} />
                {legend[i]}
              </div>
            ))}
          </div>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto" style={{ flexWrap: 'nowrap', paddingBottom: '2px' }}>
          {categories.map((cat, i) => (
            <button key={cat} onClick={() => setActiveCategory(i)} style={{ padding: '6px 13px', borderRadius: '999px', fontSize: '10px', fontWeight: 600, border: `1px solid ${activeCategory === i ? C.deepBlue : C.lightSlate}`, background: activeCategory === i ? C.deepBlue : C.pureWhite, color: activeCategory === i ? 'white' : C.coolGray, cursor: 'pointer', flexShrink: 0, fontFamily: 'inherit' }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Room list */}
        <div className="flex flex-col gap-2">
          {currentRooms.map((room) => (
            <div key={room.name} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: room.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{room.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{room.name}</div>
                <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{room.sub}</div>
              </div>
              <button style={{ background: '#e9f0ff', color: C.deepBlue, border: '1px solid #c5d4f8', borderRadius: '8px', padding: '5px 12px', fontSize: '10px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                {lang === 'FR' ? 'Aller' : 'Go'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

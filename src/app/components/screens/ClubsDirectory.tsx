import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';

const clubs = [
  { id: '1',  icon: '🏛️', bg: '#e9f0ff',  name: 'Student Federation (Fédé)',           type: 'Student Life', desc: 'Oversees student life, coordinates associations, and represents students to the school administration.' },
  { id: '2',  icon: '🎓', bg: '#e6faf4',  name: 'AEIL — Lille Student Association',    type: 'Student Life', desc: 'Manages and supports student associations and events on the Lille campus.' },
  { id: '3',  icon: '🎓', bg: '#e9f0ff',  name: 'AEIP — Paris Student Association',    type: 'Student Life', desc: 'Coordinates student life and association activities on the Paris campus.' },
  { id: '4',  icon: '🌍', bg: '#fef0e8',  name: 'International Club (IC)',             type: 'Culture',      desc: 'Helps international students integrate into campus life and promotes cultural exchange.' },
  { id: '5',  icon: '🎤', bg: '#fff8e0',  name: 'IÉSEG Ambassadors (IA)',              type: 'Student Life', desc: 'Represents the school during open days, fairs, and recruitment events.' },
  { id: '6',  icon: '🚑', bg: '#e6faf4',  name: 'ISAVE',                               type: 'Wellbeing',    desc: 'Promotes first-aid training, event safety, and health awareness among students.' },
  { id: '7',  icon: '🎉', bg: '#fff0e6',  name: 'BDE — Student Union',                 type: 'Student Life', desc: 'Organizes major student events, parties, and social activities throughout the year.' },
  { id: '8',  icon: '⚽', bg: '#e6faf4',  name: 'BDS — Sports Association',            type: 'Sports',       desc: 'Develops sports activities, tournaments, and inter-school competitions.' },
  { id: '9',  icon: '🎨', bg: '#f2eeff',  name: 'BDA — Arts Association',              type: 'Art',          desc: 'Promotes artistic expression through music, theater, dance, and creative projects.' },
  { id: '10', icon: '💼', bg: '#e9f0ff',  name: 'IÉSEG Conseil',                       type: 'Business',     desc: 'The school\'s Junior Enterprise, providing consulting services to companies while giving students professional experience.' },
  { id: '11', icon: '📈', bg: '#e6faf4',  name: 'IÉSEG Finance',                       type: 'Business',     desc: 'Organizes workshops, conferences, and projects related to finance and investment.' },
  { id: '12', icon: '💡', bg: '#fff8e0',  name: 'Impakt Makers',                       type: 'Entrepreneurship', desc: 'Encourages entrepreneurship and helps students develop innovative business ideas.' },
  { id: '13', icon: '🎙️', bg: '#f2eeff',  name: 'TEDxIÉSEG',                           type: 'Culture',      desc: 'Organizes TEDx events and invites inspiring speakers from various fields.' },
  { id: '14', icon: '🌱', bg: '#e6faf4',  name: 'Enactus IÉSEG',                       type: 'Social',       desc: 'Develops social entrepreneurship projects with a positive societal impact.' },
  { id: '15', icon: '❤️', bg: '#fff0f0',  name: 'Bureau de l\'Humanitaire (BDH)',       type: 'Social',       desc: 'Leads humanitarian and charity initiatives both locally and internationally.' },
  { id: '16', icon: '⛷️', bg: '#e9f0ff',  name: 'Ski Club',                             type: 'Sports',       desc: 'Organizes ski trips, winter sports events, and mountain activities.' },
  { id: '17', icon: '😂', bg: '#fff8e0',  name: 'Comed\'IÉSEG',                        type: 'Art',          desc: 'Produces comedy shows, performances, and entertainment events.' },
  { id: '18', icon: '🖼️', bg: '#f2eeff',  name: 'L\'Atelier',                          type: 'Art',          desc: 'Focuses on artistic and creative projects, exhibitions, and workshops.' },
  { id: '19', icon: '🚀', bg: '#e9f0ff',  name: 'How I Met Your Start-Up (HIMYSU)',    type: 'Entrepreneurship', desc: 'Connects students with entrepreneurs and the start-up ecosystem.' },
  { id: '20', icon: '📰', bg: '#fff0e6',  name: 'IÉSEG Média',                         type: 'Culture',      desc: 'Covers campus news, creates content, and manages student media projects.' },
  { id: '21', icon: '📣', bg: '#fef0e8',  name: 'Cheerleading Club',                   type: 'Sports',       desc: 'Performs at sports events and promotes team spirit on campus.' },
  { id: '22', icon: '🎵', bg: '#fff0e6',  name: 'Music Club',                          type: 'Art',          desc: 'Brings together musicians through concerts, rehearsals, and artistic collaborations.' },
  { id: '23', icon: '🎭', bg: '#f2eeff',  name: 'Theater Club',                        type: 'Art',          desc: 'Produces plays and develops students\' acting and public-speaking skills.' },
  { id: '24', icon: '♻️', bg: '#e6faf4',  name: 'Sustainable Development Club',        type: 'Social',       desc: 'Raises awareness about environmental issues and promotes sustainable initiatives.' },
  { id: '25', icon: '🍷', bg: '#fff8e0',  name: 'Gastronomy Club',                     type: 'Culture',      desc: 'Organizes culinary events, tastings, and activities centered around food culture.' },
];

const categoriesEN = ['All', 'Student Life', 'Business', 'Art', 'Sports', 'Culture', 'Social', 'Entrepreneurship', 'Wellbeing'];
const categoriesFR = ['Tout', 'Vie étudiante', 'Business', 'Art', 'Sports', 'Culture', 'Social', 'Entrepreneuriat', 'Bien-être'];
const catMap: Record<string, string> = { 'Vie étudiante': 'Student Life', 'Tout': 'All', 'Entrepreneuriat': 'Entrepreneurship', 'Bien-être': 'Wellbeing' };

const bgForType: Record<string, string> = {
  'Student Life': '#e9f0ff', 'Business': '#e6faf4', 'Art': '#f2eeff',
  'Sports': '#e6faf4', 'Culture': '#fff0e6', 'Social': '#fff0f0',
  'Entrepreneurship': '#fff8e0', 'Wellbeing': '#e6faf4',
};

export default function ClubsDirectory() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const categories = lang === 'FR' ? categoriesFR : categoriesEN;
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const activeCatEN = catMap[activeCategory] || activeCategory;

  const filtered = clubs.filter((c) => {
    const matchCat = activeCatEN === 'All' || c.type === activeCatEN;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const searchPlaceholder = lang === 'FR' ? 'Rechercher des associations…' : 'Search associations…';
  const noResults = lang === 'FR' ? `Aucune association trouvée pour "${search}"` : `No associations found for "${search}"`;
  const title = lang === 'FR' ? 'Associations' : 'Associations';
  const countLabel = lang === 'FR' ? `${clubs.length} associations` : `${clubs.length} associations`;

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:35" />

      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{title}</div>
        </div>
        <div style={{ fontSize: '11px', color: C.coolGray, fontWeight: 600 }}>{countLabel}</div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

        {/* Search */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px' }}>🔍</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={searchPlaceholder} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '11px', color: C.darkNavy, fontFamily: 'inherit' }} />
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto" style={{ flexWrap: 'nowrap', paddingBottom: '2px' }}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: '6px 13px', borderRadius: '999px', fontSize: '10px', fontWeight: 600, border: `1px solid ${activeCategory === cat ? C.deepBlue : C.lightSlate}`, background: activeCategory === cat ? C.deepBlue : C.pureWhite, color: activeCategory === cat ? 'white' : C.coolGray, cursor: 'pointer', flexShrink: 0, fontFamily: 'inherit' }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Club list */}
        <div className="flex flex-col gap-2">
          {filtered.map((club) => {
            const isExpanded = expanded === club.id;
            return (
              <div key={club.id} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', overflow: 'hidden' }}>
                <button onClick={() => setExpanded(isExpanded ? null : club.id)} style={{ width: '100%', padding: '13px 14px', display: 'flex', alignItems: 'center', gap: '10px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '11px', background: club.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{club.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{club.name}</div>
                    <div style={{ marginTop: '3px' }}>
                      <span style={{ fontSize: '9px', fontWeight: 600, color: C.deepBlue, background: bgForType[club.type] || C.iceBlue, borderRadius: '999px', padding: '2px 8px' }}>{club.type}</span>
                    </div>
                  </div>
                  <span style={{ color: C.coolGray, fontSize: '13px', transition: 'transform 0.2s', transform: isExpanded ? 'rotate(90deg)' : 'none', flexShrink: 0 }}>›</span>
                </button>
                {isExpanded && (
                  <div style={{ padding: '0 14px 13px 14px', paddingLeft: '66px' }}>
                    <div style={{ fontSize: '11px', color: C.coolGray, lineHeight: 1.6 }}>{club.desc}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '30px', color: C.coolGray, fontSize: '12px' }}>{noResults}</div>
        )}
      </div>
    </div>
  );
}

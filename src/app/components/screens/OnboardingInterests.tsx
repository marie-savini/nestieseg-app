import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

export const interestOptions = [
  { id: 'sports',        icon: '⚽', label: { EN: 'Sports', FR: 'Sports' } },
  { id: 'music',         icon: '🎵', label: { EN: 'Music', FR: 'Musique' } },
  { id: 'art',           icon: '🎨', label: { EN: 'Art & Design', FR: 'Art & Design' } },
  { id: 'theater',       icon: '🎭', label: { EN: 'Theater', FR: 'Théâtre' } },
  { id: 'entrepreneurship', icon: '🚀', label: { EN: 'Entrepreneurship', FR: 'Entrepreneuriat' } },
  { id: 'finance',       icon: '📈', label: { EN: 'Finance', FR: 'Finance' } },
  { id: 'consulting',    icon: '💼', label: { EN: 'Consulting', FR: 'Conseil' } },
  { id: 'social',        icon: '🎉', label: { EN: 'Social events', FR: 'Événements sociaux' } },
  { id: 'humanitarian',  icon: '❤️', label: { EN: 'Humanitarian', FR: 'Humanitaire' } },
  { id: 'sustainability',icon: '♻️', label: { EN: 'Sustainability', FR: 'Développement durable' } },
  { id: 'gastronomy',    icon: '🍷', label: { EN: 'Gastronomy', FR: 'Gastronomie' } },
  { id: 'ski',           icon: '⛷️', label: { EN: 'Skiing & outdoors', FR: 'Ski & plein air' } },
  { id: 'comedy',        icon: '😂', label: { EN: 'Comedy & improv', FR: 'Comédie & impro' } },
  { id: 'media',         icon: '📰', label: { EN: 'Media & journalism', FR: 'Médias & journalisme' } },
  { id: 'international', icon: '🌍', label: { EN: 'International culture', FR: 'Culture internationale' } },
  { id: 'networking',    icon: '🤝', label: { EN: 'Networking', FR: 'Réseautage' } },
];

export default function OnboardingInterests() {
  const navigate = useNavigate();
  const { updateUser } = useUser();
  const { lang } = useLang();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleContinue = () => {
    updateUser({ interests: Array.from(selected) });
    navigate('/onboarding/done');
  };

  const title = lang === 'FR' ? 'Vos centres d\'intérêt' : 'Your interests';
  const heroTitle = lang === 'FR' ? 'Qu\'est-ce qui vous passionne ?' : 'What are you into?';
  const heroSub = lang === 'FR' ? 'Sélectionnez vos centres d\'intérêt pour recevoir des recommandations d\'événements personnalisées.' : 'Pick your interests so we can recommend the right events for you.';
  const skip = lang === 'FR' ? 'Passer' : 'Skip';
  const continueBtn = lang === 'FR' ? 'Continuer →' : 'Continue →';
  const selectedCount = selected.size;
  const hint = lang === 'FR' ? `${selectedCount} sélectionné${selectedCount > 1 ? 's' : ''}` : `${selectedCount} selected`;

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="9:45" />
      <div className="flex-1 overflow-y-auto px-4 pb-6" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Header */}
        <div className="flex justify-between items-center pt-2">
          <div style={{ fontSize: '14px', fontWeight: 800, color: C.darkNavy }}>{title}</div>
          <div className="flex gap-1">
            {[true, true, true, false].map((active, i) => (
              <div key={i} style={{ width: '22px', height: '5px', borderRadius: '999px', background: active ? C.deepBlue : C.lightSlate }} />
            ))}
          </div>
        </div>

        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: 'linear-gradient(135deg, #22C996, #3B8EF8)', color: 'white' }}>
          <div style={{ fontSize: '24px', marginBottom: '6px' }}>✨</div>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>{heroTitle}</div>
          <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.88, lineHeight: 1.5 }}>{heroSub}</div>
        </div>

        {/* Interest grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {interestOptions.map(opt => {
            const isOn = selected.has(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => toggle(opt.id)}
                style={{
                  background: isOn ? C.deepBlue : C.pureWhite,
                  border: `1.5px solid ${isOn ? C.deepBlue : C.lightSlate}`,
                  borderRadius: '14px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: '20px' }}>{opt.icon}</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: isOn ? 'white' : C.darkNavy }}>{opt.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom buttons */}
        <div className="flex gap-2 mt-auto pt-2">
          <button
            onClick={() => { updateUser({ interests: [] }); navigate('/onboarding/done'); }}
            style={{ flex: 1, background: C.pureWhite, color: C.coolGray, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {skip}
          </button>
          <button
            onClick={handleContinue}
            style={{ flex: 2, background: C.deepBlue, color: 'white', border: 'none', borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {selectedCount > 0 ? `${continueBtn} (${hint})` : continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

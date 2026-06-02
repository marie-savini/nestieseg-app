import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

export default function OnboardingBackground() {
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const { t } = useLang();

  const isAssociation = user.program === 'Member of an association';
  const [selected, setSelected] = useState(isAssociation ? '' : 'international');
  const canContinue = selected !== '';

  const studentOptions = [
    { id: 'international', icon: '✈️', title: t.studentInternational, sub: t.studentIntlSub, bg: '#d9e6ff' },
    { id: 'domestic-new',  icon: '🏠', title: t.studentDomesticNew,   sub: t.studentDomesticNewSub, bg: '#fff0e6' },
    { id: 'domestic',      icon: '🎓', title: t.studentDomestic,       sub: t.studentDomesticSub, bg: '#e6faf4' },
    { id: 'exchange',      icon: '🔄', title: t.studentExchange,       sub: t.studentExchangeSub, bg: '#f2eeff' },
  ];

  const associations = [
    { id: 'fede',    icon: '🏛️', title: 'Student Federation (Fédé)',        sub: 'Student life & school representation', bg: '#e9f0ff' },
    { id: 'aeil',   icon: '🎓', title: 'AEIL — Lille Student Association',  sub: 'Student life on the Lille campus', bg: '#e6faf4' },
    { id: 'aeip',   icon: '🎓', title: 'AEIP — Paris Student Association',  sub: 'Student life on the Paris campus', bg: '#e9f0ff' },
    { id: 'ic',     icon: '🌍', title: 'International Club (IC)',           sub: 'Cultural exchange & integration', bg: '#fef0e8' },
    { id: 'ia',     icon: '🎤', title: 'IÉSEG Ambassadors (IA)',            sub: 'Open days, fairs & recruitment', bg: '#fff8e0' },
    { id: 'isave',  icon: '🚑', title: 'ISAVE',                             sub: 'First aid, safety & health awareness', bg: '#e6faf4' },
    { id: 'bde',    icon: '🎉', title: 'BDE — Student Union',               sub: 'Events, parties & social activities', bg: '#fff0e6' },
    { id: 'bds',    icon: '⚽', title: 'BDS — Sports Association',          sub: 'Sports, tournaments & competitions', bg: '#e6faf4' },
    { id: 'bda',    icon: '🎨', title: 'BDA — Arts Association',            sub: 'Music, theater, dance & creativity', bg: '#f2eeff' },
    { id: 'conseil',icon: '💼', title: 'IÉSEG Conseil',                     sub: 'Junior Enterprise — consulting projects', bg: '#e9f0ff' },
    { id: 'finance',icon: '📈', title: 'IÉSEG Finance',                     sub: 'Finance workshops & conferences', bg: '#e6faf4' },
    { id: 'impakt', icon: '💡', title: 'Impakt Makers',                     sub: 'Entrepreneurship & innovation', bg: '#fff8e0' },
    { id: 'tedx',   icon: '🎙️', title: 'TEDxIÉSEG',                        sub: 'Inspiring talks & TEDx events', bg: '#f2eeff' },
    { id: 'enactus',icon: '🌱', title: 'Enactus IÉSEG',                     sub: 'Social entrepreneurship projects', bg: '#e6faf4' },
    { id: 'bdh',    icon: '❤️', title: 'Bureau de l\'Humanitaire (BDH)',    sub: 'Humanitarian & charity initiatives', bg: '#fff0f0' },
    { id: 'ski',    icon: '⛷️', title: 'Ski Club',                          sub: 'Ski trips & winter sports', bg: '#e9f0ff' },
    { id: 'comed',  icon: '😂', title: 'Comed\'IÉSEG',                      sub: 'Comedy shows & entertainment', bg: '#fff8e0' },
    { id: 'atelier',icon: '🖼️', title: 'L\'Atelier',                        sub: 'Art projects, exhibitions & workshops', bg: '#f2eeff' },
    { id: 'himysu', icon: '🚀', title: 'How I Met Your Start-Up',           sub: 'Start-up ecosystem & entrepreneurs', bg: '#e9f0ff' },
    { id: 'media',  icon: '📰', title: 'IÉSEG Média',                       sub: 'Campus news & student media', bg: '#fff0e6' },
    { id: 'cheer',  icon: '📣', title: 'Cheerleading Club',                 sub: 'Sports events & team spirit', bg: '#fef0e8' },
    { id: 'music',  icon: '🎵', title: 'Music Club',                        sub: 'Concerts, rehearsals & collaborations', bg: '#fff0e6' },
    { id: 'theater',icon: '🎭', title: 'Theater Club',                      sub: 'Plays & public speaking skills', bg: '#f2eeff' },
    { id: 'sustain',icon: '♻️', title: 'Sustainable Development Club',      sub: 'Environment & sustainability', bg: '#e6faf4' },
    { id: 'gastro', icon: '🍷', title: 'Gastronomy Club',                   sub: 'Culinary events & tastings', bg: '#fff8e0' },
  ];

  const handleContinue = () => {
    if (isAssociation) updateUser({ association: selected });
    else updateUser({ studentType: selected });
    navigate('/onboarding/interests');
  };

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="9:43" />
      <div className="flex-1 overflow-y-auto px-4 pb-6" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Header */}
        <div className="flex justify-between items-center pt-2">
          <div style={{ fontSize: '14px', fontWeight: 800, color: C.darkNavy }}>
            {isAssociation ? t.yourAssociation : t.yourBackground}
          </div>
          <div className="flex gap-1">
            {[true, true, false, false].map((active, i) => (
              <div key={i} style={{ width: '22px', height: '5px', borderRadius: '999px', background: active ? C.deepBlue : C.lightSlate }} />
            ))}
          </div>
        </div>

        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: isAssociation ? 'linear-gradient(135deg, #FF9A62, #FFB800)' : 'linear-gradient(135deg, #7C5CBF, #3B8EF8)', color: 'white' }}>
          <div style={{ fontSize: '24px', marginBottom: '6px' }}>{isAssociation ? '🏛️' : '🌍'}</div>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>
            {isAssociation ? t.whichAssociation : t.whatsYourSituation}
          </div>
          <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.88, lineHeight: 1.5 }}>
            {isAssociation ? t.selectAssociation : t.showMostRelevant}
          </div>
        </div>

        <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>
          {isAssociation ? t.iAmMemberOf : t.iAm}
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3" style={{ maxHeight: isAssociation ? '340px' : 'none', overflowY: isAssociation ? 'auto' : 'visible' }}>
          {(isAssociation ? associations : studentOptions).map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <button key={opt.id} onClick={() => setSelected(opt.id)} style={{ background: isSelected ? '#eef3ff' : C.pureWhite, border: `1.5px solid ${isSelected ? C.deepBlue : C.lightSlate}`, borderRadius: '14px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: opt.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{opt.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{opt.title}</div>
                  <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '2px' }}>{opt.sub}</div>
                </div>
                <div style={{ width: '18px', height: '18px', borderRadius: '999px', background: isSelected ? C.deepBlue : 'transparent', border: `2px solid ${isSelected ? C.deepBlue : C.lightSlate}`, boxShadow: isSelected ? `0 0 0 2px ${C.deepBlue}` : 'none', flexShrink: 0 }} />
              </button>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto pt-2">
          <button onClick={() => navigate('/onboarding/profile')} style={{ flex: 1, background: C.pureWhite, color: C.darkNavy, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            {t.back}
          </button>
          <button onClick={handleContinue} disabled={!canContinue} style={{ flex: 1, background: canContinue ? C.deepBlue : C.lightSlate, color: canContinue ? 'white' : C.coolGray, border: 'none', borderRadius: '14px', padding: '12px', fontSize: '13px', fontWeight: 700, cursor: canContinue ? 'pointer' : 'not-allowed', fontFamily: 'inherit' }}>
            {t.continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

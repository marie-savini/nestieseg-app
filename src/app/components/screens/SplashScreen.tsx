import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { useLang } from '../../context/LangContext';

export default function SplashScreen() {
  const navigate = useNavigate();
  const { lang, setLang } = useLang();

  const text = {
    tagline: { EN: 'Your guide from Day 1 —\ncampus, buddies, and beyond.', FR: 'Votre guide dès le Jour 1 —\ncampus, buddies, et bien plus.' },
    create: { EN: '✨ Create account', FR: '✨ Créer un compte' },
    login: { EN: 'Already have an account? Log in', FR: 'Déjà un compte ? Se connecter' },
  };

  return (
    <div className="flex flex-col" style={{ flex: 1, background: 'linear-gradient(155deg, #002F6C 0%, #1751b7 60%, #3B8EF8 100%)', color: 'white', overflow: 'hidden' }}>
      <div className="flex justify-between items-center px-5 pt-4 pb-1" style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>
        <span>9:41</span><span>5G ▮▮▮</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-5 px-6">
        <div style={{ width: '90px', height: '90px', borderRadius: '28px', background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>🏡</div>

        <div className="text-center">
          <div style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.5px' }}>NestIESEG</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '8px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{text.tagline[lang]}</div>
        </div>

        {/* Language chips */}
        <div className="flex gap-2">
          {(['EN', 'FR'] as const).map((l) => (
            <button key={l} onClick={() => setLang(l)} style={{ background: lang === l ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)', border: `1px solid ${lang === l ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.2)'}`, color: lang === l ? 'white' : 'rgba(255,255,255,0.7)', borderRadius: '999px', padding: '6px 16px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              {l === 'EN' ? '🇬🇧 EN' : '🇫🇷 FR'}
            </button>
          ))}
        </div>

        <div className="w-full flex flex-col gap-3">
          <button onClick={() => navigate('/onboarding/profile')} style={{ background: 'white', color: C.deepBlue, border: 'none', borderRadius: '14px', padding: '14px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', width: '100%', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'inherit' }}>
            {text.create[lang]}
          </button>
          <button onClick={() => navigate('/home')} style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '14px', padding: '14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', width: '100%', fontFamily: 'inherit' }}>
            {text.login[lang]}
          </button>
        </div>
      </div>

      <div style={{ padding: '0 16px 20px', textAlign: 'center', fontSize: '10px', color: 'rgba(255,255,255,0.45)' }}>
        IESEG School of Management · Paris · Lille
      </div>
    </div>
  );
}

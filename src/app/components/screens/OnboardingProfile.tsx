import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

const programs = [
  'PGE - Bachelor', 'PGE - Master', 'BIB', 'Member of an association', 'Administration of IESEG',
];

export default function OnboardingProfile() {
  const navigate = useNavigate();
  const { updateUser } = useUser();
  const { t } = useLang();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState('');
  const [campus, setCampus] = useState('Paris La Défense');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const emailValid = email.trim().toLowerCase().endsWith('@ieseg.fr');
  const emailError = emailTouched && email.trim() && !emailValid;
  const canContinue = name.trim() && emailValid && program;

  const handleContinue = () => {
    updateUser({ name: name.trim(), email: email.trim(), program, campus });
    navigate(program === 'Administration of IESEG' ? '/onboarding/interests' : '/onboarding/background');
  };

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="9:42" />
      <div className="flex-1 overflow-y-auto px-4 pb-6" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Header */}
        <div className="flex justify-between items-center pt-2">
          <div style={{ fontSize: '14px', fontWeight: 800, color: C.darkNavy }}>{t.setupProfile}</div>
          <div className="flex gap-1">
            {[true, false, false, false].map((active, i) => (
              <div key={i} style={{ width: '22px', height: '5px', borderRadius: '999px', background: active ? C.deepBlue : C.lightSlate }} />
            ))}
          </div>
        </div>

        {/* Hero */}
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: 'linear-gradient(135deg, #FF6B6B, #FF9A62)', color: 'white' }}>
          <div style={{ fontSize: '24px', marginBottom: '6px' }}>👋</div>
          <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.3 }}>{t.whoAreYou}</div>
          <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.88, lineHeight: 1.5 }}>{t.personalizeExp}</div>
        </div>

        <div className="flex flex-col gap-3">
          {/* Full name */}
          <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px' }}>
            <div style={{ fontSize: '10px', color: C.coolGray, marginBottom: '6px', fontWeight: 600 }}>{t.fullName}</div>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Yuki Tanaka" style={{ fontSize: '13px', fontWeight: 600, color: C.darkNavy, background: 'transparent', border: 'none', outline: 'none', width: '100%', fontFamily: 'inherit' }} />
          </div>

          {/* Email */}
          <div style={{ background: C.pureWhite, border: `1px solid ${emailError ? C.coralRed : emailValid && email ? '#5dcca0' : C.lightSlate}`, borderRadius: '14px', padding: '12px 14px' }}>
            <div style={{ fontSize: '10px', color: C.coolGray, marginBottom: '6px', fontWeight: 600 }}>{t.emailAddress}</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              placeholder="firstname.lastname@ieseg.fr"
              style={{ fontSize: '13px', fontWeight: 600, color: C.darkNavy, background: 'transparent', border: 'none', outline: 'none', width: '100%', fontFamily: 'inherit' }}
            />
            {emailError && (
              <div style={{ fontSize: '10px', color: C.coralRed, marginTop: '4px', fontWeight: 600 }}>
                {t.emailMustBeIeseg || '⚠️ Must end with @ieseg.fr'}
              </div>
            )}
            {emailValid && email && (
              <div style={{ fontSize: '10px', color: '#0fa575', marginTop: '4px', fontWeight: 600 }}>✓ Valid IESEG address</div>
            )}
          </div>

          {/* Program dropdown */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{ background: C.pureWhite, border: `1px solid ${dropdownOpen ? C.brightBlue : C.lightSlate}`, borderRadius: dropdownOpen ? '14px 14px 0 0' : '14px', padding: '12px 14px', width: '100%', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '10px', color: C.coolGray, marginBottom: '6px', fontWeight: 600 }}>{t.program}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: program ? C.darkNavy : C.coolGray }}>{program || t.selectCategory}</span>
                <span style={{ color: C.coolGray, fontSize: '12px', transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
              </div>
            </button>
            {dropdownOpen && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderTop: 'none', borderRadius: '0 0 14px 14px', zIndex: 20, overflow: 'hidden' }}>
                {programs.map((p, idx) => (
                  <button key={p} onClick={() => { setProgram(p); setDropdownOpen(false); }} style={{ width: '100%', padding: '11px 14px', textAlign: 'left', background: program === p ? C.iceBlue : C.pureWhite, border: 'none', borderTop: idx > 0 ? `1px solid ${C.lightSlate}` : 'none', fontSize: '12px', fontWeight: program === p ? 700 : 500, color: program === p ? C.deepBlue : C.darkNavy, cursor: 'pointer', fontFamily: 'inherit' }}>
                    {program === p && <span style={{ marginRight: '6px' }}>✓</span>}{p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Campus */}
          <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '12px 14px' }}>
            <div style={{ fontSize: '10px', color: C.coolGray, marginBottom: '6px', fontWeight: 600 }}>{t.campus}</div>
            <div className="flex gap-2">
              {['Paris La Défense', 'Lille'].map((c) => (
                <button key={c} onClick={() => setCampus(c)} style={{ borderRadius: '8px', padding: '5px 12px', fontSize: '11px', fontWeight: 600, border: `1px solid ${campus === c ? C.deepBlue : C.lightSlate}`, background: campus === c ? C.deepBlue : 'transparent', color: campus === c ? 'white' : C.coolGray, cursor: 'pointer', fontFamily: 'inherit' }}>
                  📍 {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Continue */}
        <button onClick={handleContinue} disabled={!canContinue} style={{ background: canContinue ? C.deepBlue : C.lightSlate, color: canContinue ? 'white' : C.coolGray, border: 'none', borderRadius: '14px', padding: '14px', fontSize: '13px', fontWeight: 700, cursor: canContinue ? 'pointer' : 'not-allowed', width: '100%', marginTop: 'auto', fontFamily: 'inherit', transition: 'background 0.2s' }}>
          {t.continueBtn}
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

// ── Types ────────────────────────────────────────────────────────────────────
interface InfoItem { label: string; detail: string; link?: string }
interface Section { icon: string; title: string; sub: string; bg: string; items: InfoItem[] }

// ── Accordion row ────────────────────────────────────────────────────────────
function Accordion({ section, expanded, onToggle }: { section: Section; expanded: boolean; onToggle: () => void }) {
  return (
    <div>
      <button onClick={onToggle} style={{ background: C.pureWhite, border: `1px solid ${expanded ? C.brightBlue : C.lightSlate}`, borderRadius: expanded ? '14px 14px 0 0' : '14px', padding: '13px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }}>
        <span style={{ fontSize: '22px' }}>{section.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{section.title}</div>
          <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{section.sub}</div>
        </div>
        <span style={{ color: C.coolGray, fontSize: '14px', transition: 'transform 0.2s', transform: expanded ? 'rotate(90deg)' : 'none' }}>›</span>
      </button>
      {expanded && (
        <div style={{ background: section.bg, border: `1px solid ${C.brightBlue}`, borderTop: 'none', borderRadius: '0 0 14px 14px', padding: '10px 16px' }}>
          {section.items.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 0', borderBottom: idx < section.items.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none', gap: '10px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: C.darkNavy, flexShrink: 0, maxWidth: '45%' }}>{item.label}</div>
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '10px', color: C.brightBlue, textAlign: 'right', textDecoration: 'underline', wordBreak: 'break-all' }}>{item.detail}</a>
              ) : (
                <div style={{ fontSize: '10px', color: C.coolGray, textAlign: 'right', maxWidth: '55%' }}>{item.detail}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Guide data ───────────────────────────────────────────────────────────────
const cityData = {
  paris: {
    EN: {
      hero: '🗼 Paris — La Défense',
      heroSub: 'Best spots, transport, and city life near campus.',
      sections: [
        { icon: '🍽️', title: 'Restaurants & cafés', sub: 'Affordable eats near campus', bg: '#fff0e6', items: [
          { label: 'CROUS Restaurant', detail: 'Student canteen · 3.30€/meal' },
          { label: 'Lunch Bag', detail: 'Sandwiches & salads · 7–10€' },
          { label: 'Naan & Go', detail: 'Indian street food · 8–12€' },
          { label: 'Le Pain Quotidien', detail: 'Café & brunch · 10–15€' },
          { label: 'Sushi Shop', detail: 'Combo lunch deals · 10–14€' },
          { label: 'O\'Tacos', detail: 'French tacos chain · 6–9€' },
        ]},
        { icon: '🏛️', title: 'What to visit', sub: 'Paris highlights', bg: '#e9f0ff', items: [
          { label: 'Grande Arche', detail: '5 min walk · Free exterior' },
          { label: 'Eiffel Tower', detail: '30 min by metro · Trocadéro stop' },
          { label: 'Louvre Museum', detail: 'Free under 26 for EU residents' },
          { label: 'Montmartre', detail: 'Sacré-Cœur · Artistic neighbourhood' },
          { label: 'Musée d\'Orsay', detail: 'Impressionist art · Reduced student rate' },
          { label: 'Marché des Puces', detail: 'Saint-Ouen flea market · Sundays' },
        ]},
        { icon: '🚇', title: 'Getting around Paris', sub: 'RER A, Metro, Bus', bg: '#e9f0ff', items: [
          { label: 'RER A', detail: 'La Défense ↔ Paris center · ~15 min' },
          { label: 'Metro Line 1', detail: 'Grande Arche ↔ Château de Vincennes' },
          { label: 'Bus 141', detail: 'La Défense ↔ Neuilly ↔ Porte Maillot' },
          { label: 'Vélib\'', detail: 'Bike sharing · 1€/30min or monthly pass' },
          { label: 'Night Bus (Noctilien)', detail: 'Runs 00:30–05:30 daily' },
        ]},
        { icon: '🆘', title: 'Emergency contacts', sub: 'Medical · Police · Campus', bg: '#fff0f0', items: [
          { label: 'SAMU (Medical)', detail: '15' },
          { label: 'Police', detail: '17' },
          { label: 'Pompiers (Fire)', detail: '18' },
          { label: 'Campus Security', detail: '+33 1 55 91 10 00' },
          { label: 'European Emergency', detail: '112' },
        ]},
      ] as Section[],
    },
    FR: {
      hero: '🗼 Paris — La Défense',
      heroSub: 'Bons plans, transports et vie citadine près du campus.',
      sections: [
        { icon: '🍽️', title: 'Restaurants & cafés', sub: 'Manger abordable près du campus', bg: '#fff0e6', items: [
          { label: 'Restaurant CROUS', detail: 'Cantine étudiante · 3,30€/repas' },
          { label: 'Lunch Bag', detail: 'Sandwichs & salades · 7–10€' },
          { label: 'Naan & Go', detail: 'Street food indien · 8–12€' },
          { label: 'Le Pain Quotidien', detail: 'Café & brunch · 10–15€' },
          { label: 'Sushi Shop', detail: 'Formules déjeuner · 10–14€' },
          { label: 'O\'Tacos', detail: 'Chaîne de tacos français · 6–9€' },
        ]},
        { icon: '🏛️', title: 'À visiter', sub: 'Incontournables de Paris', bg: '#e9f0ff', items: [
          { label: 'Grande Arche', detail: '5 min à pied · Extérieur gratuit' },
          { label: 'Tour Eiffel', detail: '30 min en métro · Arrêt Trocadéro' },
          { label: 'Musée du Louvre', detail: 'Gratuit -26 ans résidents UE' },
          { label: 'Montmartre', detail: 'Sacré-Cœur · Quartier artistique' },
          { label: 'Musée d\'Orsay', detail: 'Art impressionniste · Tarif réduit étudiant' },
          { label: 'Marché des Puces', detail: 'Saint-Ouen · Les dimanches' },
        ]},
        { icon: '🚇', title: 'Se déplacer à Paris', sub: 'RER A, Métro, Bus', bg: '#e9f0ff', items: [
          { label: 'RER A', detail: 'La Défense ↔ Centre Paris · ~15 min' },
          { label: 'Métro Ligne 1', detail: 'Grande Arche ↔ Château de Vincennes' },
          { label: 'Bus 141', detail: 'La Défense ↔ Neuilly ↔ Porte Maillot' },
          { label: 'Vélib\'', detail: 'Vélos en libre-service · 1€/30min' },
          { label: 'Bus de nuit (Noctilien)', detail: 'Fonctionne de 00h30 à 05h30' },
        ]},
        { icon: '🆘', title: 'Contacts d\'urgence', sub: 'Médical · Police · Campus', bg: '#fff0f0', items: [
          { label: 'SAMU (Médical)', detail: '15' },
          { label: 'Police', detail: '17' },
          { label: 'Pompiers', detail: '18' },
          { label: 'Sécurité campus', detail: '+33 1 55 91 10 00' },
          { label: 'Urgences européennes', detail: '112' },
        ]},
      ] as Section[],
    },
  },
  lille: {
    EN: {
      hero: '🏰 Lille',
      heroSub: 'Best spots, transport, and city life near campus.',
      sections: [
        { icon: '🍽️', title: 'Restaurants & cafés', sub: 'Affordable eats in Lille', bg: '#fff0e6', items: [
          { label: 'CROUS Resto U', detail: 'Student canteen · 3.30€/meal' },
          { label: 'Estaminet typique', detail: 'Traditional Nord cuisine · 12–18€' },
          { label: 'Meert', detail: 'Famous waffles & café · 5–12€' },
          { label: 'Vieux-Lille market', detail: 'Sunday morning · Fresh produce' },
          { label: 'Mc Fries', detail: 'Belgian-style fries · 4–7€' },
        ]},
        { icon: '🏛️', title: 'What to visit', sub: 'Lille highlights', bg: '#e9f0ff', items: [
          { label: 'Vieux-Lille', detail: 'Historic old town · 15 min walk' },
          { label: 'Palais des Beaux-Arts', detail: 'Free for students · 2nd largest art museum in France' },
          { label: 'Braderie de Lille', detail: 'Giant flea market · September' },
          { label: 'Citadelle de Lille', detail: 'Historic fortress & park' },
          { label: 'La Piscine Roubaix', detail: 'Art museum in a swimming pool · 20 min' },
        ]},
        { icon: '🚆', title: 'Getting around Lille', sub: 'Metro, Tram, Bus, TGV', bg: '#e9f0ff', items: [
          { label: 'Metro lines 1 & 2', detail: 'Covers city center & campus' },
          { label: 'TGV to Paris', detail: 'Lille-Europe ↔ Paris Gare du Nord · 1h' },
          { label: 'V\'Lille bikes', detail: 'Bike sharing · 1st 30min free' },
          { label: 'Ilevia pass', detail: 'Monthly student pass · ~30€' },
        ]},
        { icon: '🆘', title: 'Emergency contacts', sub: 'Medical · Police · Campus', bg: '#fff0f0', items: [
          { label: 'SAMU (Medical)', detail: '15' },
          { label: 'Police', detail: '17' },
          { label: 'Pompiers (Fire)', detail: '18' },
          { label: 'Campus Security Lille', detail: '+33 3 20 54 58 92' },
          { label: 'European Emergency', detail: '112' },
        ]},
      ] as Section[],
    },
    FR: {
      hero: '🏰 Lille',
      heroSub: 'Bons plans, transports et vie citadine près du campus.',
      sections: [
        { icon: '🍽️', title: 'Restaurants & cafés', sub: 'Manger abordable à Lille', bg: '#fff0e6', items: [
          { label: 'Resto U CROUS', detail: 'Cantine étudiante · 3,30€/repas' },
          { label: 'Estaminet typique', detail: 'Cuisine ch\'ti · 12–18€' },
          { label: 'Meert', detail: 'Gaufres célèbres · 5–12€' },
          { label: 'Marché Vieux-Lille', detail: 'Dimanche matin · Produits frais' },
          { label: 'Mc Fries', detail: 'Frites belges · 4–7€' },
        ]},
        { icon: '🏛️', title: 'À visiter', sub: 'Incontournables de Lille', bg: '#e9f0ff', items: [
          { label: 'Vieux-Lille', detail: 'Centre historique · 15 min à pied' },
          { label: 'Palais des Beaux-Arts', detail: 'Gratuit étudiant · 2e musée de France' },
          { label: 'Braderie de Lille', detail: 'Grande braderie · Septembre' },
          { label: 'Citadelle de Lille', detail: 'Forteresse historique & parc' },
          { label: 'La Piscine Roubaix', detail: 'Musée dans une piscine · 20 min' },
        ]},
        { icon: '🚆', title: 'Se déplacer à Lille', sub: 'Métro, Tram, Bus, TGV', bg: '#e9f0ff', items: [
          { label: 'Métro lignes 1 & 2', detail: 'Couvre le centre-ville & le campus' },
          { label: 'TGV vers Paris', detail: 'Lille-Europe ↔ Paris Gare du Nord · 1h' },
          { label: 'V\'Lille vélos', detail: 'Vélos en libre-service · 30 min gratuites' },
          { label: 'Pass Ilevia', detail: 'Abonnement mensuel étudiant · ~30€' },
        ]},
        { icon: '🆘', title: 'Contacts d\'urgence', sub: 'Médical · Police · Campus', bg: '#fff0f0', items: [
          { label: 'SAMU (Médical)', detail: '15' },
          { label: 'Police', detail: '17' },
          { label: 'Pompiers', detail: '18' },
          { label: 'Sécurité campus Lille', detail: '+33 3 20 54 58 92' },
          { label: 'Urgences européennes', detail: '112' },
        ]},
      ] as Section[],
    },
  },
};

const schoolGuide = {
  EN: {
    hero: '🏫 School Guide',
    heroSub: 'Everything you need to navigate IESEG — links, contacts, and campus essentials.',
    sections: [
      { icon: '🔗', title: 'Key school links', sub: 'Grades, courses, internships', bg: '#e9f0ff', items: [
        { label: 'Aurion (Grades)', detail: 'aurion.ieseg.fr', link: 'https://aurion.ieseg.fr' },
        { label: 'My Courses', detail: 'mycourses.ieseg.fr', link: 'https://mycourses.ieseg.fr' },
        { label: 'Job Glasses (Internships)', detail: 'jobglasses.com', link: 'https://www.jobglasses.com' },
        { label: 'Student portal', detail: 'my.ieseg.fr', link: 'https://my.ieseg.fr' },
        { label: 'Library catalogue', detail: 'library.ieseg.fr', link: 'https://library.ieseg.fr' },
      ]},
      { icon: '🗺️', title: 'Campus essentials', sub: 'Key rooms & services', bg: '#e6faf4', items: [
        { label: 'Welcome Desk', detail: 'Ground floor, Building A' },
        { label: 'International Office', detail: 'Building A, Room 210' },
        { label: 'Career Centre', detail: 'Building B, Room 105' },
        { label: 'Student Services', detail: 'Ground floor, Building C' },
        { label: 'Reprographics', detail: 'Library, Level 2 · Printing & copying' },
        { label: 'Student Lounge', detail: 'Building A, Ground floor' },
      ]},
      { icon: '📞', title: 'Key contacts', sub: 'Who to call for what', bg: '#fff8e0', items: [
        { label: 'General switchboard', detail: '+33 1 55 91 10 10' },
        { label: 'International Office', detail: '+33 1 55 91 10 20' },
        { label: 'Registrar', detail: '+33 1 55 91 10 30' },
        { label: 'IT helpdesk', detail: 'it-support@ieseg.fr' },
        { label: 'Library', detail: 'library@ieseg.fr' },
      ]},
      { icon: '🚇', title: 'Getting to campus', sub: 'Paris La Défense', bg: '#e9f0ff', items: [
        { label: 'RER A', detail: 'Stop: La Défense – Grande Arche' },
        { label: 'Metro Line 1', detail: 'Stop: La Défense – Grande Arche' },
        { label: 'Bus 141, 144, 258, 262', detail: 'Stop near campus' },
        { label: 'Parking', detail: 'CNIT parking · 2€/hour' },
      ]},
    ] as Section[],
  },
  FR: {
    hero: '🏫 Guide école',
    heroSub: 'Tout ce qu\'il faut pour naviguer à l\'IESEG — liens, contacts et services campus.',
    sections: [
      { icon: '🔗', title: 'Liens clés', sub: 'Notes, cours, stages', bg: '#e9f0ff', items: [
        { label: 'Aurion (Notes)', detail: 'aurion.ieseg.fr', link: 'https://aurion.ieseg.fr' },
        { label: 'My Courses', detail: 'mycourses.ieseg.fr', link: 'https://mycourses.ieseg.fr' },
        { label: 'Job Glasses (Stages)', detail: 'jobglasses.com', link: 'https://www.jobglasses.com' },
        { label: 'Portail étudiant', detail: 'my.ieseg.fr', link: 'https://my.ieseg.fr' },
        { label: 'Catalogue bibliothèque', detail: 'library.ieseg.fr', link: 'https://library.ieseg.fr' },
      ]},
      { icon: '🗺️', title: 'Services campus', sub: 'Salles & services clés', bg: '#e6faf4', items: [
        { label: 'Bureau d\'accueil', detail: 'Rez-de-chaussée, Bâtiment A' },
        { label: 'Bureau international', detail: 'Bâtiment A, Salle 210' },
        { label: 'Centre carrières', detail: 'Bâtiment B, Salle 105' },
        { label: 'Services étudiants', detail: 'Rez-de-chaussée, Bâtiment C' },
        { label: 'Reprographie', detail: 'Bibliothèque, Niveau 2 · Impression & copie' },
        { label: 'Espace étudiant', detail: 'Bâtiment A, Rez-de-chaussée' },
      ]},
      { icon: '📞', title: 'Contacts clés', sub: 'Qui contacter pour quoi', bg: '#fff8e0', items: [
        { label: 'Standard général', detail: '+33 1 55 91 10 10' },
        { label: 'Bureau international', detail: '+33 1 55 91 10 20' },
        { label: 'Scolarité', detail: '+33 1 55 91 10 30' },
        { label: 'Support informatique', detail: 'it-support@ieseg.fr' },
        { label: 'Bibliothèque', detail: 'library@ieseg.fr' },
      ]},
      { icon: '🚇', title: 'Venir au campus', sub: 'Paris La Défense', bg: '#e9f0ff', items: [
        { label: 'RER A', detail: 'Arrêt : La Défense – Grande Arche' },
        { label: 'Métro Ligne 1', detail: 'Arrêt : La Défense – Grande Arche' },
        { label: 'Bus 141, 144, 258, 262', detail: 'Arrêt près du campus' },
        { label: 'Parking', detail: 'Parking CNIT · 2€/heure' },
      ]},
    ] as Section[],
  },
};

const adminGuide = {
  EN: {
    hero: '📋 Administrative Guide',
    heroSub: 'French admin made simple — bank, transport, insurance, and useful phrases.',
    sections: [
      { icon: '🏦', title: 'Opening a bank account', sub: 'Required within first weeks', bg: '#e9f0ff', items: [
        { label: 'BNP Paribas', detail: 'Student account · No fees · Bring passport + proof of address' },
        { label: 'Boursorama', detail: 'Free online bank · Best for avoiding fees · Takes 1 week' },
        { label: 'Société Générale', detail: 'Student pack available · Branch near La Défense' },
        { label: 'Nickel', detail: 'Instant account at tabac · No conditions · 20€/year' },
        { label: 'Documents needed', detail: 'Passport · Student card · Proof of address (attestation de domicile)' },
      ]},
      { icon: '🚇', title: 'Getting a Navigo pass', sub: 'Unlimited travel in Île-de-France', bg: '#e6faf4', items: [
        { label: 'Where to get it', detail: 'Any metro station ticket office or online at navigo.fr' },
        { label: 'Cost (monthly)', detail: '~86€/month · All zones 1–5' },
        { label: 'Student discount', detail: 'Imagine R card: ~350€/year for under 26' },
        { label: 'Documents needed', detail: 'ID photo · Bank details (RIB) · Student certificate' },
        { label: 'Tip', detail: 'Recharge on any Sunday for the following month' },
      ]},
      { icon: '🏥', title: 'Health insurance', sub: 'Required for all students', bg: '#e6faf4', items: [
        { label: 'CVEC', detail: 'Pay at etudiant.gouv.fr · ~100€/year · Required to register' },
        { label: 'Sécurité Sociale', detail: 'Register at ameli.fr · Free for EU students' },
        { label: 'Mutuelle', detail: 'Optional top-up insurance · LMDE or SMERRA recommended' },
        { label: 'European Health Card', detail: 'Valid for EU students as temporary cover' },
      ]},
      { icon: '🇫🇷', title: 'French phrases to know', sub: 'Essentials for daily life', bg: '#f2eeff', items: [
        { label: 'Excusez-moi, je suis étudiant(e).', detail: 'Excuse me, I am a student.' },
        { label: 'Où est la salle A204 ?', detail: 'Where is room A204?' },
        { label: 'C\'est combien ?', detail: 'How much is it?' },
        { label: 'Je voudrais ouvrir un compte.', detail: 'I would like to open an account.' },
        { label: 'Avez-vous une réduction étudiant ?', detail: 'Do you have a student discount?' },
        { label: 'Je ne comprends pas.', detail: 'I don\'t understand.' },
        { label: 'Pouvez-vous répéter, s\'il vous plaît ?', detail: 'Can you repeat, please?' },
        { label: 'Où est le bureau des inscriptions ?', detail: 'Where is the registrar\'s office?' },
      ]},
    ] as Section[],
  },
  FR: {
    hero: '📋 Guide administratif',
    heroSub: 'L\'admin française simplifiée — banque, transport, assurance et phrases utiles.',
    sections: [
      { icon: '🏦', title: 'Ouvrir un compte bancaire', sub: 'Nécessaire dès les premières semaines', bg: '#e9f0ff', items: [
        { label: 'BNP Paribas', detail: 'Compte étudiant · Sans frais · Passeport + justificatif de domicile' },
        { label: 'Boursorama', detail: 'Banque en ligne gratuite · Meilleure option anti-frais · 1 semaine' },
        { label: 'Société Générale', detail: 'Pack étudiant disponible · Agence près de La Défense' },
        { label: 'Nickel', detail: 'Compte instantané en tabac · Sans conditions · 20€/an' },
        { label: 'Documents nécessaires', detail: 'Passeport · Carte étudiant · Justificatif de domicile' },
      ]},
      { icon: '🚇', title: 'Obtenir un pass Navigo', sub: 'Transport illimité en Île-de-France', bg: '#e6faf4', items: [
        { label: 'Où l\'obtenir', detail: 'Guichet de métro ou en ligne sur navigo.fr' },
        { label: 'Tarif mensuel', detail: '~86€/mois · Toutes zones 1–5' },
        { label: 'Réduction étudiant', detail: 'Carte Imagine R : ~350€/an pour les moins de 26 ans' },
        { label: 'Documents nécessaires', detail: 'Photo d\'identité · RIB · Certificat de scolarité' },
        { label: 'Astuce', detail: 'Recharger n\'importe quel dimanche pour le mois suivant' },
      ]},
      { icon: '🏥', title: 'Assurance maladie', sub: 'Obligatoire pour tous les étudiants', bg: '#e6faf4', items: [
        { label: 'CVEC', detail: 'À payer sur etudiant.gouv.fr · ~100€/an · Obligatoire à l\'inscription' },
        { label: 'Sécurité Sociale', detail: 'S\'inscrire sur ameli.fr · Gratuit pour étudiants UE' },
        { label: 'Mutuelle', detail: 'Complémentaire optionnelle · LMDE ou SMERRA recommandé' },
        { label: 'Carte européenne', detail: 'Valable pour les étudiants UE en couverture temporaire' },
      ]},
      { icon: '🇫🇷', title: 'Phrases françaises utiles', sub: 'Essentiels pour la vie quotidienne', bg: '#f2eeff', items: [
        { label: 'Excusez-moi, je suis étudiant(e).', detail: 'Excuse me, I am a student.' },
        { label: 'Où est la salle A204 ?', detail: 'Where is room A204?' },
        { label: 'C\'est combien ?', detail: 'How much is it?' },
        { label: 'Je voudrais ouvrir un compte.', detail: 'I would like to open an account.' },
        { label: 'Avez-vous une réduction étudiant ?', detail: 'Do you have a student discount?' },
        { label: 'Je ne comprends pas.', detail: 'I don\'t understand.' },
        { label: 'Pouvez-vous répéter, s\'il vous plaît ?', detail: 'Can you repeat, please?' },
      ]},
    ] as Section[],
  },
};

const internshipGuide = {
  EN: {
    hero: '💼 Internship Guide',
    heroSub: 'How to find, apply, and succeed in a French internship.',
    sections: [
      { icon: '🔍', title: 'Where to find internships', sub: 'Best platforms & resources', bg: '#e9f0ff', items: [
        { label: 'Job Glasses', detail: 'jobglasses.com · IESEG partner platform', link: 'https://www.jobglasses.com' },
        { label: 'LinkedIn', detail: 'linkedin.com · Set location to France', link: 'https://www.linkedin.com' },
        { label: 'Indeed France', detail: 'indeed.fr · Search "stage" + your field', link: 'https://www.indeed.fr' },
        { label: 'Cadremploi', detail: 'cadremploi.fr · Business & management', link: 'https://www.cadremploi.fr' },
        { label: 'IESEG Career Centre', detail: 'Building B, Room 105 · Mon–Fri 9–17h' },
        { label: 'Welcome to the Jungle', detail: 'welcometothejungle.com · Modern companies', link: 'https://www.welcometothejungle.com' },
      ]},
      { icon: '📄', title: 'French CV essentials', sub: 'What makes a French CV different', bg: '#e6faf4', items: [
        { label: 'Length', detail: '1 page maximum · Even with experience' },
        { label: 'Photo', detail: 'Professional photo expected in France' },
        { label: 'Personal info', detail: 'Name, phone, email, LinkedIn — no age required' },
        { label: 'Education first', detail: 'Start with education if recent graduate' },
        { label: 'Languages', detail: 'Always list language levels (A1–C2 scale)' },
        { label: 'Hobbies', detail: 'Often expected — shows personality' },
        { label: 'No "Curriculum Vitae" header', detail: 'Just your name at the top' },
      ]},
      { icon: '📋', title: 'French internship rules', sub: 'Legal framework & procedures', bg: '#fff8e0', items: [
        { label: 'Convention de stage', detail: 'Mandatory 3-way agreement: you / IESEG / company' },
        { label: 'Duration', detail: 'Over 2 months → gratification (minimum ~4.35€/h) required' },
        { label: 'Work hours', detail: '35h/week maximum · Legal limit' },
        { label: 'IESEG validation', detail: 'All internships must be validated by Career Centre' },
        { label: 'Foreign students', detail: 'Check visa work authorisation · Contact International Office' },
      ]},
      { icon: '🤝', title: 'Who to contact', sub: 'Your key allies', bg: '#e9f0ff', items: [
        { label: 'Career Centre', detail: 'careers@ieseg.fr · Building B, Room 105' },
        { label: 'Your programme coordinator', detail: 'Listed on Aurion student portal' },
        { label: 'Alumni network', detail: 'Connect on LinkedIn with #IESEG alumni' },
        { label: 'Job Glasses mentors', detail: 'Book a call with a professional in your field' },
      ]},
    ] as Section[],
  },
  FR: {
    hero: '💼 Guide des stages',
    heroSub: 'Comment trouver, postuler et réussir un stage en France.',
    sections: [
      { icon: '🔍', title: 'Où trouver des stages', sub: 'Meilleures plateformes & ressources', bg: '#e9f0ff', items: [
        { label: 'Job Glasses', detail: 'jobglasses.com · Plateforme partenaire IESEG', link: 'https://www.jobglasses.com' },
        { label: 'LinkedIn', detail: 'linkedin.com · Localisation France', link: 'https://www.linkedin.com' },
        { label: 'Indeed France', detail: 'indeed.fr · Recherche "stage" + votre domaine', link: 'https://www.indeed.fr' },
        { label: 'Cadremploi', detail: 'cadremploi.fr · Business & management', link: 'https://www.cadremploi.fr' },
        { label: 'Centre Carrières IESEG', detail: 'Bâtiment B, Salle 105 · Lun–Ven 9–17h' },
        { label: 'Welcome to the Jungle', detail: 'welcometothejungle.com · Entreprises modernes', link: 'https://www.welcometothejungle.com' },
      ]},
      { icon: '📄', title: 'CV français — l\'essentiel', sub: 'Ce qui distingue un CV français', bg: '#e6faf4', items: [
        { label: 'Longueur', detail: '1 page maximum · Même avec de l\'expérience' },
        { label: 'Photo', detail: 'Photo professionnelle attendue en France' },
        { label: 'Infos personnelles', detail: 'Nom, téléphone, email, LinkedIn — pas d\'âge obligatoire' },
        { label: 'Formation en premier', detail: 'Commencer par la formation si jeune diplômé' },
        { label: 'Langues', detail: 'Toujours mentionner le niveau (échelle A1–C2)' },
        { label: 'Loisirs', detail: 'Souvent attendus — montrent la personnalité' },
      ]},
      { icon: '📋', title: 'Règles des stages en France', sub: 'Cadre légal & procédures', bg: '#fff8e0', items: [
        { label: 'Convention de stage', detail: 'Accord tripartite obligatoire : vous / IESEG / entreprise' },
        { label: 'Durée', detail: 'Plus de 2 mois → gratification minimum (~4,35€/h) obligatoire' },
        { label: 'Temps de travail', detail: '35h/semaine maximum · Limite légale' },
        { label: 'Validation IESEG', detail: 'Tout stage doit être validé par le Centre Carrières' },
        { label: 'Étudiants étrangers', detail: 'Vérifier l\'autorisation de travail du visa · Contacter Bureau international' },
      ]},
      { icon: '🤝', title: 'Qui contacter', sub: 'Vos alliés clés', bg: '#e9f0ff', items: [
        { label: 'Centre Carrières', detail: 'careers@ieseg.fr · Bâtiment B, Salle 105' },
        { label: 'Coordinateur de programme', detail: 'Disponible sur le portail Aurion' },
        { label: 'Réseau alumni', detail: 'Se connecter sur LinkedIn avec #IESEG alumni' },
        { label: 'Mentors Job Glasses', detail: 'Prendre RDV avec un professionnel de votre domaine' },
      ]},
    ] as Section[],
  },
};

const housingGuide = {
  EN: {
    hero: '🏠 Housing Guide',
    heroSub: 'Find accommodation, avoid scams, and connect with students subletting.',
    sections: [
      { icon: '🔍', title: 'Where to look', sub: 'Best platforms', bg: '#e9f0ff', items: [
        { label: 'Studapart', detail: 'studapart.com · Student-only listings', link: 'https://studapart.com' },
        { label: 'Immojeune', detail: 'immojeune.com · Affordable student housing', link: 'https://www.immojeune.com' },
        { label: 'Le Bon Coin', detail: 'leboncoin.fr · General classifieds · Beware scams', link: 'https://www.leboncoin.fr' },
        { label: 'SeLoger', detail: 'seloger.com · Professional agencies', link: 'https://www.seloger.com' },
        { label: 'CROUS housing', detail: 'trouverunlogement.lescrous.fr · Subsidised student residences', link: 'https://trouverunlogement.lescrous.fr' },
        { label: 'Facebook groups', detail: 'Search "Colocation Paris" or "Logement étudiant Paris"' },
      ]},
      { icon: '📄', title: 'Documents needed', sub: 'What landlords ask for', bg: '#e6faf4', items: [
        { label: 'Passport / ID', detail: 'Valid identification' },
        { label: 'Student certificate', detail: 'From IESEG registrar — available on Aurion' },
        { label: 'Proof of income/guarantee', detail: 'Scholarship letter, parents\' income, or guarantor' },
        { label: 'Visale guarantee', detail: 'Free state-backed guarantor at visale.fr — apply before signing', link: 'https://www.visale.fr' },
        { label: 'Last 3 bank statements', detail: 'Or parent\'s statements' },
        { label: 'CAF application', detail: 'Apply for housing benefit at caf.fr after signing', link: 'https://www.caf.fr' },
      ]},
      { icon: '💶', title: 'Typical prices', sub: 'What to expect in Paris & Lille', bg: '#fff8e0', items: [
        { label: 'Studio Paris La Défense', detail: '900–1 300€/month · Utilities usually extra' },
        { label: 'Shared flat Paris', detail: '600–900€/room · All-inclusive often available' },
        { label: 'Studio Lille', detail: '450–700€/month · Much more affordable' },
        { label: 'Shared flat Lille', detail: '350–550€/room' },
        { label: 'Student residence', detail: '400–700€/month · Includes wifi, sometimes meals' },
        { label: 'CAF benefit', detail: 'Can reduce rent by 150–250€/month depending on income' },
      ]},
    ] as Section[],
  },
  FR: {
    hero: '🏠 Guide logement',
    heroSub: 'Trouver un logement, éviter les arnaques et contacter des étudiants en sous-location.',
    sections: [
      { icon: '🔍', title: 'Où chercher', sub: 'Meilleures plateformes', bg: '#e9f0ff', items: [
        { label: 'Studapart', detail: 'studapart.com · Annonces étudiantes exclusives', link: 'https://studapart.com' },
        { label: 'Immojeune', detail: 'immojeune.com · Logements étudiants abordables', link: 'https://www.immojeune.com' },
        { label: 'Le Bon Coin', detail: 'leboncoin.fr · Petites annonces · Attention aux arnaques', link: 'https://www.leboncoin.fr' },
        { label: 'SeLoger', detail: 'seloger.com · Agences professionnelles', link: 'https://www.seloger.com' },
        { label: 'Logement CROUS', detail: 'trouverunlogement.lescrous.fr · Résidences subventionnées', link: 'https://trouverunlogement.lescrous.fr' },
        { label: 'Groupes Facebook', detail: 'Chercher "Colocation Paris" ou "Logement étudiant"' },
      ]},
      { icon: '📄', title: 'Documents nécessaires', sub: 'Ce que les propriétaires demandent', bg: '#e6faf4', items: [
        { label: 'Passeport / pièce d\'identité', detail: 'Identification valide' },
        { label: 'Certificat de scolarité', detail: 'Disponible sur Aurion' },
        { label: 'Justificatif de ressources', detail: 'Bourse, revenus parents, ou garant' },
        { label: 'Garantie Visale', detail: 'Garant d\'État gratuit sur visale.fr — avant signature', link: 'https://www.visale.fr' },
        { label: '3 derniers relevés bancaires', detail: 'Ou ceux des parents' },
        { label: 'Demande CAF', detail: 'Faire la demande d\'APL sur caf.fr après signature', link: 'https://www.caf.fr' },
      ]},
      { icon: '💶', title: 'Prix habituels', sub: 'Paris & Lille', bg: '#fff8e0', items: [
        { label: 'Studio Paris La Défense', detail: '900–1 300€/mois · Charges souvent en plus' },
        { label: 'Colocation Paris', detail: '600–900€/chambre · Charges souvent incluses' },
        { label: 'Studio Lille', detail: '450–700€/mois · Beaucoup plus abordable' },
        { label: 'Colocation Lille', detail: '350–550€/chambre' },
        { label: 'Résidence étudiante', detail: '400–700€/mois · Wifi inclus, parfois repas' },
        { label: 'APL (CAF)', detail: 'Peut réduire le loyer de 150–250€/mois selon revenus' },
      ]},
    ] as Section[],
  },
};

// ── Subletting mini-forum ─────────────────────────────────────────────────────
interface SubletPost { id: number; author: string; city: string; price: string; desc: string; contact: string; time: string }
const initialSublets: SubletPost[] = [
  { id: 1, author: 'Lucas B.', city: 'Paris La Défense', price: '750€/month', desc: 'Furnished studio, 22m², 5 min from campus. Available July–September.', contact: 'DM me', time: '2 days ago' },
  { id: 2, author: 'Sofia M.', city: 'Lille', price: '450€/month', desc: 'Room in shared flat, 3 students. Very quiet street near campus.', contact: 'Email: sofia@mail.com', time: '1 week ago' },
];

function SubletForum({ lang }: { lang: 'EN' | 'FR' }) {
  const [posts, setPosts] = useState<SubletPost[]>(initialSublets);
  const [adding, setAdding] = useState(false);
  const [city, setCity] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [contact, setContact] = useState('');

  const submit = () => {
    if (!desc.trim() || !price.trim()) return;
    setPosts(prev => [{ id: Date.now(), author: lang === 'FR' ? 'Moi' : 'Me', city: city || 'Paris', price, desc: desc.trim(), contact: contact.trim() || '—', time: lang === 'FR' ? 'À l\'instant' : 'Just now' }, ...prev]);
    setCity(''); setPrice(''); setDesc(''); setContact(''); setAdding(false);
  };

  const scamWarning = lang === 'FR'
    ? '⚠️ Attention aux arnaques : ne versez jamais d\'argent sans avoir visité le logement et signé un contrat. Méfiez-vous des annonces trop belles ou des demandes de virement à l\'étranger.'
    : '⚠️ Scam warning: never send money without visiting in person and signing a contract. Be wary of deals that seem too good or requests for overseas bank transfers.';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ background: '#fff8e0', border: '1px solid #fde58a', borderRadius: '14px', padding: '12px 14px', fontSize: '11px', color: '#7a5000', lineHeight: 1.6, fontWeight: 500 }}>{scamWarning}</div>
      <button onClick={() => setAdding(!adding)} style={{ background: C.deepBlue, color: 'white', border: 'none', borderRadius: '14px', padding: '11px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
        {lang === 'FR' ? '＋ Proposer mon logement' : '＋ List my place'}
      </button>
      {adding && (
        <div style={{ background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { val: city, set: setCity, ph: lang === 'FR' ? 'Ville (Paris / Lille)' : 'City (Paris / Lille)' },
            { val: price, set: setPrice, ph: lang === 'FR' ? 'Loyer (ex: 700€/mois)' : 'Rent (e.g. 700€/month)' },
            { val: desc, set: setDesc, ph: lang === 'FR' ? 'Description (taille, dispo…)' : 'Description (size, availability…)' },
            { val: contact, set: setContact, ph: lang === 'FR' ? 'Comment vous contacter' : 'How to contact you' },
          ].map((f, i) => (
            <input key={i} value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={{ background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '9px 12px', fontSize: '11px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }} />
          ))}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setAdding(false)} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>{lang === 'FR' ? 'Annuler' : 'Cancel'}</button>
            <button onClick={submit} style={{ flex: 1, background: C.deepBlue, color: 'white', border: 'none', borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{lang === 'FR' ? 'Publier' : 'Post'}</button>
          </div>
        </div>
      )}
      {posts.map(p => (
        <div key={p.id} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '13px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{p.author} · {p.city}</span>
            <span style={{ fontSize: '10px', color: C.coolGray }}>{p.time}</span>
          </div>
          <div style={{ background: '#e6faf4', color: '#0fa575', border: '1px solid #a8ead0', borderRadius: '999px', padding: '3px 10px', fontSize: '11px', fontWeight: 700, alignSelf: 'flex-start' }}>{p.price}</div>
          <div style={{ fontSize: '11px', color: C.darkNavy, lineHeight: 1.5 }}>{p.desc}</div>
          <div style={{ fontSize: '10px', color: C.coolGray }}>📩 {p.contact}</div>
        </div>
      ))}
    </div>
  );
}

// ── Guide hub config ──────────────────────────────────────────────────────────
type GuideId = 'city' | 'school' | 'admin' | 'internship' | 'housing';

// ── Main component ────────────────────────────────────────────────────────────
export default function CityGuide() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { lang } = useLang();
  const [activeGuide, setActiveGuide] = useState<GuideId | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const campus = user.campus?.toLowerCase().includes('lille') ? 'lille' : 'paris';

  const guides: { id: GuideId; icon: string; titleEN: string; titleFR: string; subEN: string; subFR: string; color: string; bg: string }[] = [
    { id: 'city', icon: campus === 'lille' ? '🏰' : '🗼', titleEN: campus === 'lille' ? 'City Guide — Lille' : 'City Guide — Paris', titleFR: campus === 'lille' ? 'Guide de la ville — Lille' : 'Guide de la ville — Paris', subEN: 'Restaurants, visits, transport', subFR: 'Restaurants, visites, transports', color: C.warmGold, bg: 'linear-gradient(135deg, #FF9A62, #FFB800)' },
    { id: 'school', icon: '🏫', titleEN: 'School Guide', titleFR: 'Guide école', subEN: 'Campus, links, contacts', subFR: 'Campus, liens, contacts', color: C.deepBlue, bg: 'linear-gradient(135deg, #002F6C, #3B8EF8)' },
    { id: 'admin', icon: '📋', titleEN: 'Administrative Guide', titleFR: 'Guide administratif', subEN: 'Bank, Navigo, insurance, phrases', subFR: 'Banque, Navigo, assurance, phrases', color: C.softPurple, bg: 'linear-gradient(135deg, #7C5CBF, #3B8EF8)' },
    { id: 'internship', icon: '💼', titleEN: 'Internship Guide', titleFR: 'Guide des stages', subEN: 'Find, apply, French CV', subFR: 'Trouver, postuler, CV français', color: C.mintGreen, bg: 'linear-gradient(135deg, #22C996, #3B8EF8)' },
    { id: 'housing', icon: '🏠', titleEN: 'Housing Guide', titleFR: 'Guide logement', subEN: 'Find accommodation & subletting', subFR: 'Trouver un logement & sous-location', color: C.coralRed, bg: 'linear-gradient(135deg, #FF6B6B, #FF9A62)' },
  ];

  const getGuideData = (id: GuideId) => {
    if (id === 'city') return campus === 'lille' ? cityData.lille[lang] : cityData.paris[lang];
    if (id === 'school') return schoolGuide[lang];
    if (id === 'admin') return adminGuide[lang];
    if (id === 'internship') return internshipGuide[lang];
    return null;
  };

  // ── Sub-guide view ──────────────────────────────────────────────────────────
  if (activeGuide) {
    const guide = guides.find(g => g.id === activeGuide)!;

    if (activeGuide === 'housing') {
      const data = housingGuide[lang];
      return (
        <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
          <StatusBar time="10:24" />
          <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => { setActiveGuide(null); setExpanded(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
            <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{lang === 'FR' ? guide.titleFR : guide.titleEN}</div>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ borderRadius: '18px', padding: '18px 16px', background: guide.bg, color: 'white' }}>
              <div style={{ fontSize: '22px', marginBottom: '6px' }}>{guide.icon}</div>
              <div style={{ fontSize: '16px', fontWeight: 800 }}>{data.hero}</div>
              <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.9 }}>{data.heroSub}</div>
            </div>
            {data.sections.map(s => <Accordion key={s.title} section={s} expanded={expanded === s.title} onToggle={() => setExpanded(expanded === s.title ? null : s.title)} />)}
            <div style={{ fontSize: '13px', fontWeight: 700, color: C.darkNavy, marginTop: '4px' }}>{lang === 'FR' ? '🏘️ Sous-locations étudiantes' : '🏘️ Student subletting'}</div>
            <SubletForum lang={lang} />
          </div>
        </div>
      );
    }

    const data = getGuideData(activeGuide)!;
    return (
      <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
        <StatusBar time="10:24" />
        <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => { setActiveGuide(null); setExpanded(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{lang === 'FR' ? guide.titleFR : guide.titleEN}</div>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ borderRadius: '18px', padding: '18px 16px', background: guide.bg, color: 'white' }}>
            <div style={{ fontSize: '22px', marginBottom: '6px' }}>{guide.icon}</div>
            <div style={{ fontSize: '16px', fontWeight: 800 }}>{data.hero}</div>
            <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.9 }}>{data.heroSub}</div>
          </div>
          {data.sections.map((s: Section) => <Accordion key={s.title} section={s} expanded={expanded === s.title} onToggle={() => setExpanded(expanded === s.title ? null : s.title)} />)}
        </div>
      </div>
    );
  }

  // ── Hub view ────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:24" />
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
        <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{lang === 'FR' ? 'Guides pratiques' : 'Practical Guides'}</div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ borderRadius: '18px', padding: '18px 16px', background: 'linear-gradient(135deg, #002F6C, #3B8EF8)', color: 'white' }}>
          <div style={{ fontSize: '24px', marginBottom: '6px' }}>📚</div>
          <div style={{ fontSize: '16px', fontWeight: 800 }}>{lang === 'FR' ? 'Tous vos guides en un seul endroit' : 'All your guides in one place'}</div>
          <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.9 }}>{lang === 'FR' ? 'Ville, école, admin, stages, logement — tout ce dont vous avez besoin.' : 'City, school, admin, internships, housing — everything you need.'}</div>
        </div>
        {guides.map(guide => (
          <button key={guide.id} onClick={() => { setActiveGuide(guide.id); setExpanded(null); }} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '16px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', width: '100%' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: guide.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{guide.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: C.darkNavy }}>{lang === 'FR' ? guide.titleFR : guide.titleEN}</div>
              <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '2px' }}>{lang === 'FR' ? guide.subFR : guide.subEN}</div>
            </div>
            <span style={{ color: C.coolGray, fontSize: '18px' }}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useLang } from '../../context/LangContext';
import { useUser } from '../../context/UserContext';

const eventData: Record<string, {
  icon: string; gradient: string;
  title: { EN: string; FR: string };
  datetime: { EN: string; FR: string };
  location: string;
  building: { EN: string; FR: string };
  assoc: string;
  registered: number; spots: number;
  tags: { EN: string[]; FR: string[] };
  interests: string[];
  description: { EN: string; FR: string };
}> = {
  '1': {
    icon: '🎉', gradient: 'linear-gradient(135deg, #3B8EF8, #22C996)',
    title: { EN: 'BDE Welcome Party', FR: 'Soirée de bienvenue du BDE' },
    datetime: { EN: 'Today · 20:00 → 23:59', FR: "Aujourd'hui · 20h00 → 23h59" },
    location: 'Student Lounge', building: { EN: 'Ground floor, Building A', FR: 'Rez-de-chaussée, Bâtiment A' },
    assoc: 'BDE — Student Union', registered: 120, spots: 30,
    tags: { EN: ['Social', 'All students'], FR: ['Social', 'Tous étudiants'] },
    interests: ['social', 'international'],
    description: { EN: 'The BDE kicks off the year with its legendary Welcome Party! Meet your fellow students, enjoy live music, themed drinks, and a night to remember. Free entry with your student card.', FR: 'Le BDE lance l\'année avec sa légendaire soirée de bienvenue ! Rencontrez vos camarades, profitez de musique live, de boissons thématiques et d\'une nuit inoubliable. Entrée gratuite avec votre carte étudiante.' },
  },
  '2': {
    icon: '⚽', gradient: 'linear-gradient(135deg, #22C996, #FFB800)',
    title: { EN: 'Inter-school Football Tournament', FR: 'Tournoi de football inter-écoles' },
    datetime: { EN: 'Saturday · 09:00 → 17:00', FR: 'Samedi · 09h00 → 17h00' },
    location: 'Sports Complex', building: { EN: 'Outdoor pitch, North Campus', FR: 'Terrain extérieur, Campus Nord' },
    assoc: 'BDS — Sports Association', registered: 64, spots: 16,
    tags: { EN: ['Sports', 'All levels'], FR: ['Sports', 'Tous niveaux'] },
    interests: ['sports'],
    description: { EN: 'The BDS organises its annual inter-school football tournament! Teams from Sciences Po, HEC, and ESCP will compete against IESEG. Spectators welcome — cheer us on!', FR: 'Le BDS organise son tournoi de football inter-écoles annuel ! Des équipes de Sciences Po, HEC et ESCP s\'affrontent contre l\'IESEG. Les spectateurs sont les bienvenus — encouragez-nous !' },
  },
  '3': {
    icon: '🎨', gradient: 'linear-gradient(135deg, #7C5CBF, #c084f5)',
    title: { EN: 'BDA Art Exhibition Opening', FR: "Vernissage de l'exposition BDA" },
    datetime: { EN: 'Friday · 18:00 → 21:00', FR: 'Vendredi · 18h00 → 21h00' },
    location: 'Arts Building', building: { EN: 'Gallery Hall, Level 2', FR: 'Galerie, Niveau 2' },
    assoc: "BDA / L'Atelier", registered: 45, spots: 55,
    tags: { EN: ['Art', 'Culture', 'Free entry'], FR: ['Art', 'Culture', 'Entrée libre'] },
    interests: ['art', 'theater'],
    description: { EN: 'The BDA and L\'Atelier present the Spring Exhibition, showcasing paintings, photography, sculptures, and installations created by IESEG students. Free drinks offered.', FR: 'Le BDA et L\'Atelier présentent l\'Exposition de printemps, mettant en valeur peintures, photographies, sculptures et installations créées par les étudiants IESEG. Boissons offertes.' },
  },
  '4': {
    icon: '💡', gradient: 'linear-gradient(135deg, #FFB800, #FF9A62)',
    title: { EN: 'Start-up Pitch Night', FR: 'Soirée pitch start-ups' },
    datetime: { EN: 'Saturday · 17:00 → 20:00', FR: 'Samedi · 17h00 → 20h00' },
    location: 'Main Auditorium', building: { EN: 'Building A, Ground floor', FR: 'Bâtiment A, Rez-de-chaussée' },
    assoc: 'Impakt Makers', registered: 80, spots: 20,
    tags: { EN: ['Entrepreneurship', 'Networking'], FR: ['Entrepreneuriat', 'Réseautage'] },
    interests: ['entrepreneurship'],
    description: { EN: '5 student start-ups pitch their ideas to a panel of investors and mentors. Whether you want to pitch or just get inspired, this is the event of the semester.', FR: '5 start-ups étudiantes présentent leurs idées à un panel d\'investisseurs et de mentors. Que vous souhaitiez pitcher ou simplement vous inspirer, c\'est l\'événement du semestre.' },
  },
  '5': {
    icon: '🎙️', gradient: 'linear-gradient(135deg, #002F6C, #7C5CBF)',
    title: { EN: 'TEDxIÉSEG 2026', FR: 'TEDxIÉSEG 2026' },
    datetime: { EN: 'Sunday · 14:00 → 18:00', FR: 'Dimanche · 14h00 → 18h00' },
    location: 'Grand Amphithéâtre', building: { EN: 'Building C, Level 1', FR: 'Bâtiment C, Niveau 1' },
    assoc: 'TEDxIÉSEG', registered: 180, spots: 20,
    tags: { EN: ['Innovation', 'Talks', 'Culture'], FR: ['Innovation', 'Conférences', 'Culture'] },
    interests: ['networking', 'international'],
    description: { EN: 'TEDxIÉSEG returns with 6 speakers from business, science, art, and social impact. This year\'s theme: "Uncharted". Registration required — limited seats.', FR: 'TEDxIÉSEG revient avec 6 intervenants issus du business, des sciences, de l\'art et de l\'impact social. Thème de cette année : "L\'Inexploré". Inscription obligatoire — places limitées.' },
  },
  '6': {
    icon: '❤️', gradient: 'linear-gradient(135deg, #FF6B6B, #FF9A62)',
    title: { EN: 'BDH Charity Gala', FR: 'Gala caritatif du BDH' },
    datetime: { EN: 'Monday · 19:00 → 23:00', FR: 'Lundi · 19h00 → 23h00' },
    location: 'Student Lounge', building: { EN: 'Ground floor, Building A', FR: 'Rez-de-chaussée, Bâtiment A' },
    assoc: 'Bureau de l\'Humanitaire (BDH)', registered: 75, spots: 25,
    tags: { EN: ['Humanitarian', 'Charity', 'Social'], FR: ['Humanitaire', 'Caritatif', 'Social'] },
    interests: ['humanitarian', 'social'],
    description: { EN: 'An evening of solidarity in support of our partner NGO in West Africa. Auction, performances, and dinner. All proceeds go directly to the cause.', FR: 'Une soirée de solidarité en soutien à notre ONG partenaire en Afrique de l\'Ouest. Vente aux enchères, spectacles et dîner. Tous les bénéfices vont directement à la cause.' },
  },
  '7': {
    icon: '📈', gradient: 'linear-gradient(135deg, #002F6C, #3B8EF8)',
    title: { EN: 'Finance & Investment Workshop', FR: 'Atelier finance & investissement' },
    datetime: { EN: 'Tuesday · 18:00 → 20:00', FR: 'Mardi · 18h00 → 20h00' },
    location: 'Building B, Room 201', building: { EN: 'Building B, 2nd floor', FR: 'Bâtiment B, 2e étage' },
    assoc: 'IÉSEG Finance', registered: 55, spots: 25,
    tags: { EN: ['Finance', 'Workshop', 'Networking'], FR: ['Finance', 'Atelier', 'Réseautage'] },
    interests: ['finance', 'networking'],
    description: { EN: 'IÉSEG Finance presents an interactive workshop on portfolio management and ESG investing, followed by a networking session with professionals from BNP Paribas and Société Générale.', FR: 'IÉSEG Finance présente un atelier interactif sur la gestion de portefeuille et l\'investissement ESG, suivi d\'une session de networking avec des professionnels de BNP Paribas et Société Générale.' },
  },
  '8': {
    icon: '🌍', gradient: 'linear-gradient(135deg, #FF9A62, #FFB800)',
    title: { EN: 'International Culture Night', FR: 'Soirée cultures du monde' },
    datetime: { EN: 'Wednesday · 19:30 → 23:00', FR: 'Mercredi · 19h30 → 23h00' },
    location: 'Student Lounge', building: { EN: 'Ground floor, Building A', FR: 'Rez-de-chaussée, Bâtiment A' },
    assoc: 'International Club', registered: 90, spots: 60,
    tags: { EN: ['International', 'Culture', 'Social'], FR: ['International', 'Culture', 'Social'] },
    interests: ['international', 'social'],
    description: { EN: 'Each country represented at IESEG brings food, music, and traditions from home. A night of discovery, tasting, and dancing. One of the most popular events of the year!', FR: 'Chaque pays représenté à l\'IESEG apporte nourriture, musique et traditions. Une nuit de découverte, de dégustation et de danse. L\'un des événements les plus populaires de l\'année !' },
  },
  '9': {
    icon: '😂', gradient: 'linear-gradient(135deg, #FFB800, #22C996)',
    title: { EN: "Comed'IÉSEG Stand-up Night", FR: "Soirée stand-up de Comed'IÉSEG" },
    datetime: { EN: 'Thursday · 20:00 → 22:00', FR: 'Jeudi · 20h00 → 22h00' },
    location: 'Salle des Fêtes', building: { EN: 'Building D, Ground floor', FR: 'Bâtiment D, Rez-de-chaussée' },
    assoc: "Comed'IÉSEG", registered: 60, spots: 40,
    tags: { EN: ['Comedy', 'Entertainment', 'Social'], FR: ['Comédie', 'Divertissement', 'Social'] },
    interests: ['comedy', 'social'],
    description: { EN: '6 students take the stage for a night of original stand-up comedy. First time on stage? No problem — the audience is always friendly. Come laugh, relax, and de-stress!', FR: '6 étudiants montent sur scène pour une soirée de stand-up original. Première fois sur scène ? Pas de problème — le public est toujours bienveillant. Venez rire, vous détendre et décompresser !' },
  },
  '10': {
    icon: '♻️', gradient: 'linear-gradient(135deg, #22C996, #FFB800)',
    title: { EN: 'Campus Green Day', FR: 'Journée verte du campus' },
    datetime: { EN: 'Friday · 12:00 → 17:00', FR: 'Vendredi · 12h00 → 17h00' },
    location: 'Campus Garden', building: { EN: 'Outdoor space, North Campus', FR: 'Espace extérieur, Campus Nord' },
    assoc: 'Sustainable Development Club', registered: 40, spots: 60,
    tags: { EN: ['Sustainability', 'Environment', 'Free'], FR: ['Durabilité', 'Environnement', 'Gratuit'] },
    interests: ['sustainability', 'social'],
    description: { EN: 'A day dedicated to sustainability: workshops on composting, zero-waste living, and climate action. Plant a tree, swap clothes, and learn how to reduce your carbon footprint on campus.', FR: 'Une journée dédiée au développement durable : ateliers sur le compostage, le zéro déchet et l\'action climatique. Plantez un arbre, échangez des vêtements et apprenez à réduire votre empreinte carbone.' },
  },
  '11': {
    icon: '🎭', gradient: 'linear-gradient(135deg, #7C5CBF, #FF6B6B)',
    title: { EN: 'Spring Theater Show', FR: 'Spectacle de théâtre de printemps' },
    datetime: { EN: 'Saturday · 18:30 → 20:30', FR: 'Samedi · 18h30 → 20h30' },
    location: 'Arts Building, Studio 1', building: { EN: 'Arts Building, Level 1', FR: 'Bâtiment Arts, Niveau 1' },
    assoc: 'Theater Club', registered: 50, spots: 50,
    tags: { EN: ['Theater', 'Arts', 'Culture'], FR: ['Théâtre', 'Arts', 'Culture'] },
    interests: ['theater', 'art'],
    description: { EN: 'The Theater Club presents its Spring production — an original play written and performed by IESEG students. A touching, funny, and unmissable show.', FR: 'Le Club de théâtre présente sa production de printemps — une pièce originale écrite et interprétée par des étudiants IESEG. Un spectacle touchant, drôle et à ne pas manquer.' },
  },
  '12': {
    icon: '🍷', gradient: 'linear-gradient(135deg, #FF9A62, #FFB800)',
    title: { EN: 'French Gastronomy Evening', FR: 'Soirée gastronomie française' },
    datetime: { EN: 'Sunday · 19:00 → 22:00', FR: 'Dimanche · 19h00 → 22h00' },
    location: 'Student Restaurant', building: { EN: 'Ground floor, Building A', FR: 'Rez-de-chaussée, Bâtiment A' },
    assoc: 'Gastronomy Club', registered: 35, spots: 15,
    tags: { EN: ['Gastronomy', 'Culture', 'Social'], FR: ['Gastronomie', 'Culture', 'Social'] },
    interests: ['gastronomy', 'social'],
    description: { EN: 'A tasting evening exploring classic French cuisine: cheese, charcuterie, regional wines, and traditional desserts. Guided by a professional sommelier. Tickets: 15€.', FR: 'Une soirée de dégustation explorant la cuisine française classique : fromages, charcuteries, vins régionaux et desserts traditionnels. Animée par un sommelier professionnel. Tickets : 15€.' },
  },
};

export default function EventDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLang();
  const { user } = useUser();
  const [isRegistered, setIsRegistered] = useState(false);

  const event = eventData[id || '1'] || eventData['1'];
  const totalSpots = event.registered + event.spots;
  const fillPct = (event.registered / totalSpots) * 100;
  const isRec = user.interests.length > 0 && event.interests.some(i => user.interests.includes(i));

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:31" />
      <div className="flex-1 overflow-y-auto">
        <div style={{ background: event.gradient, padding: '20px 20px 28px', color: 'white' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', borderRadius: '10px', padding: '6px 12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', marginBottom: '20px', fontFamily: 'inherit' }}>
            {t.back}
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>{event.icon}</div>
            {isRec && <div style={{ fontSize: '10px', fontWeight: 700, background: 'rgba(255,255,255,0.25)', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '999px', padding: '3px 12px', display: 'inline-block', marginBottom: '8px' }}>⭐ {lang === 'FR' ? 'Recommandé pour vous' : 'Recommended for you'}</div>}
            <div style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.3 }}>{event.title[lang]}</div>
            <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '8px' }}>{event.datetime[lang]}</div>
            <div style={{ fontSize: '10px', opacity: 0.75, marginTop: '4px' }}>🏛️ {event.assoc}</div>
          </div>
        </div>

        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="flex flex-col gap-2">
            {[
              { icon: '📍', bg: '#e9f0ff', label: event.location, sub: event.building[lang] },
              { icon: '👥', bg: '#e6faf4', label: `${event.registered} ${t.studentsRegistered}`, sub: `${event.spots} ${t.spotsLeft}` },
              { icon: '🏷️', bg: '#fff8e0', label: event.tags[lang].join(' · '), sub: t.allStudentsWelcome },
            ].map((item, idx) => (
              <div key={idx} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{item.label}</div>
                  <div style={{ fontSize: '10px', color: C.coolGray, marginTop: '1px' }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, marginBottom: '8px' }}>{t.aboutThisEvent}</div>
            <div style={{ fontSize: '11px', color: C.coolGray, lineHeight: 1.7 }}>{event.description[lang]}</div>
          </div>

          <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: C.darkNavy }}>{t.availability}</div>
              <div style={{ fontSize: '10px', color: C.coolGray }}>{event.registered}/{totalSpots} {t.spotsTaken}</div>
            </div>
            <div style={{ background: C.iceBlue, borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: `${fillPct}%`, height: '100%', background: event.spots < 10 ? C.coralRed : C.brightBlue, borderRadius: '999px' }} />
            </div>
            {event.spots < 10 && <div style={{ fontSize: '10px', color: C.coralRed, marginTop: '6px', fontWeight: 600 }}>⚠️ {lang === 'FR' ? `Plus que ${event.spots} places —` : `Only ${event.spots} spots left —`} {t.registerSoon}</div>}
          </div>

          <button onClick={() => setIsRegistered(!isRegistered)} style={{ background: C.mintGreen, color: 'white', border: 'none', borderRadius: '14px', padding: '16px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', width: '100%', fontFamily: 'inherit', boxShadow: '0 4px 20px rgba(34,201,150,0.3)', opacity: isRegistered ? 0.85 : 1 }}>
            {isRegistered ? t.registeredBtn : t.registerBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

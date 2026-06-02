import { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'EN' | 'FR';

const translations = {
  EN: {
    // Nav
    home: 'Home', map: 'Map', events: 'Events', feed: 'Feed', me: 'Me',
    // Home
    goodMorning: 'Good morning ☀️',
    welcomeWeek: 'Welcome to Week 1 🎓',
    pendingTasks: 'You have 3 pending admin tasks and 2 events this week.',
    campusMap: 'Campus map', findRooms: 'Find rooms',
    schedule: 'Schedule', classesToday: '3 classes today',
    buddy: 'Buddy', newMessage: '1 new message',
    mentees: 'My mentees', studentsToGuide: 'Students to guide',
    checklist: 'Checklist', tasksLeft: '3 tasks left',
    cityGuide: 'City Guide', clubs: 'Clubs', forum: 'Forum', notifications: 'Notifications',
    guides: 'Guides',
    tonightEvent: 'Tonight: International Welcome Night',
    // Buddy / Chat
    myBuddy: 'My buddy', myMentees: 'My mentees',
    chat: '💬 Chat', meetup: '📅 Meetup',
    sessions: 'Sessions', rating: 'Rating', upcoming: 'Upcoming',
    upcomingMeetups: 'Upcoming meetups',
    aboutBuddy: 'About',
    online: '● Online',
    // Checklist
    arrivalChecklist: 'Arrival checklist',
    exchangeChecklist: 'Exchange checklist',
    backToSchool: 'Back-to-school checklist',
    eventChecklist: 'Event checklist',
    overallProgress: 'Overall progress',
    addTask: '＋ Add a task',
    taskName: 'Task name…',
    taskDetails: 'Details (optional)…',
    cancel: 'Cancel', add: 'Add',
    noTasksYet: 'No tasks yet',
    noTasksHint: 'Tap "Add a task" to build your event checklist.',
    // Forum
    forumTitle: 'Forum',
    searchQuestions: 'Search questions…',
    askQuestion: 'Ask a question or share a tip…',
    post: 'Post',
    replies: 'replies',
    pinned: '📌 Pinned',
    answered: 'Answered ✓',
    writeReply: 'Write a reply…',
    reply: 'Reply',
    report: 'Report',
    reportTitle: 'Report this post',
    reportReason: 'Why are you reporting this?',
    reportReasons: ['Inappropriate content', 'Spam', 'Misinformation', 'Harassment', 'Other'],
    reportSend: 'Send report',
    reportCancel: 'Cancel',
    reportSent: '✓ Report sent to admin',
    selectCategory: 'Select a category',
    postCategory: 'Category',
    viewReplies: 'View replies',
    hideReplies: 'Hide replies',
    // Categories
    catAll: 'All', catAdmin: 'Admin', catExchange: 'Exchange',
    catHousing: 'Housing', catPractical: 'Practical', catFood: 'Food',
    catTransport: 'Transport', catNew: 'New',
    // Settings
    myProfile: 'My profile',
    preferences: 'Preferences',
    language: '🌐 Language',
    pushNotifs: 'Push notifications',
    scheduleReminders: 'Schedule reminders',
    buddyUpdates: 'Buddy updates',
    editProfile: 'Edit profile',
    emergencyContacts: 'Emergency contacts',
    privacySettings: 'Privacy settings',
    helpSupport: 'Help & support',
    logOut: 'Log out',
    // Stats labels
    checklistStat: 'Checklist',
    eventsReg: 'Events reg.',
    clubJoined: 'Club joined',
    // Events
    eventsTitle: 'Events',
    registerNow: 'Register now',
    registered: '✓ Registered!',
    going: '✓ Going',
    register: 'Register',
    // Event detail
    aboutThisEvent: 'About this event',
    availability: 'Availability',
    spotsTaken: 'spots taken',
    spotsLeft: 'spots left',
    registerSoon: 'register soon!',
    registeredBtn: '✓ Registered! See you there 🎉',
    registerBtn: '✓ Register for this event',
    studentsRegistered: 'students registered',
    allStudentsWelcome: 'All students welcome',
    // Campus map
    campusMapTitle: 'Campus map',
    searchRoom: '🔍 Search room, building…',
    // Social feed
    campusFeed: 'Campus feed',
    shareTip: 'Share a tip, question, or update with the campus…',
    // Onboarding
    setupProfile: 'Set up your profile',
    whoAreYou: 'Who are you?',
    personalizeExp: 'Tell us about yourself so we can personalize your experience at IESEG.',
    fullName: 'Full name', emailAddress: 'Email address', program: 'Program',
    campus: 'Campus', continueBtn: 'Continue →',
    yourBackground: 'Your background', yourAssociation: 'Your association',
    whatsYourSituation: "What's your situation?",
    whichAssociation: 'Which association?',
    iAm: 'I am a…', iAmMemberOf: 'I am a member of…',
    back: '← Back',
    selectAssociation: 'Select the association you are a member of.',
    showMostRelevant: "We'll show you the resources that matter most to you.",
    // Student types
    studentInternational: 'International student',
    studentIntlSub: 'Arriving from abroad',
    studentDomesticNew: 'New domestic student',
    studentDomesticNewSub: 'From France, new to IESEG',
    studentDomestic: 'Domestic student',
    studentDomesticSub: 'Already studying at IESEG',
    studentExchange: 'Exchange student',
    studentExchangeSub: 'Short-term semester/year',
    // Associations
    assocArts: 'Bureau des Arts',
    assocArtsSub: 'Arts, culture & creativity',
    assocEleves: 'Bureau des Élèves',
    assocElevesSub: 'Student life & events',
    assocSports: 'Bureau des Sports',
    assocSportsSub: 'Sports & competitions',
    // Onboarding done
    welcomeMsg: (name: string) => `Welcome, ${name}!`,
    profileReady: 'Your profile is ready. We matched you with a buddy and prepared your arrival checklist.',
    goToDashboard: 'Go to my Dashboard 🚀',
    buddyMatched: 'Buddy matched',
    menteeMatched: 'Mentee matched',
    checklistReady: 'Checklist ready',
    arrivalTasks: '10 arrival tasks',
    campusMapLoaded: 'Campus map loaded',
    // Notifications
    notificationsTitle: 'Notifications',
    markAllRead: 'Mark all read',
    new: 'new',
    // Schedule
    mySchedule: 'My schedule',
    deadlineApproaching: 'Deadline approaching',
    creditEquivalence: 'Exchange credit equivalence',
    // City guide
    cityGuideTitle: 'City guide',
    livingInParis: 'Living in Paris',
    livingInLille: 'Living in Lille',
    cityGuideSubtitle: 'Everything you need to get around, eat well, and stay healthy near campus.',
    frenchMiniGuide: '🇫🇷 French mini-guide',
  },
  FR: {
    // Nav
    home: 'Accueil', map: 'Carte', events: 'Événements', feed: 'Fil', me: 'Moi',
    // Home
    goodMorning: 'Bonjour ☀️',
    welcomeWeek: 'Bienvenue en Semaine 1 🎓',
    pendingTasks: 'Vous avez 3 tâches admin en attente et 2 événements cette semaine.',
    campusMap: 'Plan du campus', findRooms: 'Trouver des salles',
    schedule: 'Emploi du temps', classesToday: '3 cours aujourd\'hui',
    buddy: 'Buddy', newMessage: '1 nouveau message',
    mentees: 'Mes filleuls', studentsToGuide: 'Étudiants à guider',
    checklist: 'Checklist', tasksLeft: '3 tâches restantes',
    cityGuide: 'Guide de la ville', clubs: 'Clubs', forum: 'Forum', notifications: 'Notifications',
    guides: 'Guides',
    tonightEvent: 'Ce soir : Soirée d\'accueil internationale',
    // Buddy / Chat
    myBuddy: 'Mon buddy', myMentees: 'Mes filleuls',
    chat: '💬 Chat', meetup: '📅 Rendez-vous',
    sessions: 'Sessions', rating: 'Note', upcoming: 'À venir',
    upcomingMeetups: 'Prochains rendez-vous',
    aboutBuddy: 'À propos de',
    online: '● En ligne',
    // Checklist
    arrivalChecklist: 'Checklist d\'arrivée',
    exchangeChecklist: 'Checklist d\'échange',
    backToSchool: 'Checklist de rentrée',
    eventChecklist: 'Checklist événement',
    overallProgress: 'Progression globale',
    addTask: '＋ Ajouter une tâche',
    taskName: 'Nom de la tâche…',
    taskDetails: 'Détails (optionnel)…',
    cancel: 'Annuler', add: 'Ajouter',
    noTasksYet: 'Aucune tâche',
    noTasksHint: 'Appuyez sur "Ajouter une tâche" pour créer votre checklist.',
    // Forum
    forumTitle: 'Forum',
    searchQuestions: 'Rechercher des questions…',
    askQuestion: 'Posez une question ou partagez un conseil…',
    post: 'Publier',
    replies: 'réponses',
    pinned: '📌 Épinglé',
    answered: 'Répondu ✓',
    writeReply: 'Écrire une réponse…',
    reply: 'Répondre',
    report: 'Signaler',
    reportTitle: 'Signaler ce message',
    reportReason: 'Pourquoi signalez-vous ce message ?',
    reportReasons: ['Contenu inapproprié', 'Spam', 'Désinformation', 'Harcèlement', 'Autre'],
    reportSend: 'Envoyer le signalement',
    reportCancel: 'Annuler',
    reportSent: '✓ Signalement envoyé à l\'admin',
    selectCategory: 'Choisir une catégorie',
    postCategory: 'Catégorie',
    viewReplies: 'Voir les réponses',
    hideReplies: 'Masquer les réponses',
    // Categories
    catAll: 'Tout', catAdmin: 'Admin', catExchange: 'Échange',
    catHousing: 'Logement', catPractical: 'Pratique', catFood: 'Restauration',
    catTransport: 'Transport', catNew: 'Nouveau',
    // Settings
    myProfile: 'Mon profil',
    preferences: 'Préférences',
    language: '🌐 Langue',
    pushNotifs: 'Notifications push',
    scheduleReminders: 'Rappels d\'emploi du temps',
    buddyUpdates: 'Mises à jour buddy',
    editProfile: 'Modifier le profil',
    emergencyContacts: 'Contacts d\'urgence',
    privacySettings: 'Paramètres de confidentialité',
    helpSupport: 'Aide & support',
    logOut: 'Se déconnecter',
    // Stats labels
    checklistStat: 'Checklist',
    eventsReg: 'Événements inscrits',
    clubJoined: 'Club rejoint',
    // Events
    eventsTitle: 'Événements',
    registerNow: 'S\'inscrire maintenant',
    registered: '✓ Inscrit !',
    going: '✓ Je participe',
    register: 'S\'inscrire',
    // Event detail
    aboutThisEvent: 'À propos de cet événement',
    availability: 'Disponibilité',
    spotsTaken: 'places prises',
    spotsLeft: 'places restantes',
    registerSoon: 'inscrivez-vous vite !',
    registeredBtn: '✓ Inscrit ! À bientôt 🎉',
    registerBtn: '✓ S\'inscrire à cet événement',
    studentsRegistered: 'étudiants inscrits',
    allStudentsWelcome: 'Tous les étudiants bienvenus',
    // Campus map
    campusMapTitle: 'Plan du campus',
    searchRoom: '🔍 Rechercher une salle, un bâtiment…',
    // Social feed
    campusFeed: 'Fil du campus',
    shareTip: 'Partagez un conseil, une question ou une info avec le campus…',
    // Onboarding
    setupProfile: 'Créer votre profil',
    whoAreYou: 'Qui êtes-vous ?',
    personalizeExp: 'Parlez-nous de vous pour personnaliser votre expérience à l\'IESEG.',
    fullName: 'Nom complet', emailAddress: 'Adresse e-mail', program: 'Programme',
    campus: 'Campus', continueBtn: 'Continuer →',
    yourBackground: 'Votre profil', yourAssociation: 'Votre association',
    whatsYourSituation: 'Quelle est votre situation ?',
    whichAssociation: 'Quelle association ?',
    iAm: 'Je suis…', iAmMemberOf: 'Je suis membre de…',
    back: '← Retour',
    selectAssociation: 'Sélectionnez l\'association dont vous êtes membre.',
    showMostRelevant: 'Nous vous montrerons les ressources les plus pertinentes.',
    // Student types
    studentInternational: 'Étudiant international',
    studentIntlSub: 'Arrivant de l\'étranger',
    studentDomesticNew: 'Nouvel étudiant français',
    studentDomesticNewSub: 'De France, nouveau à l\'IESEG',
    studentDomestic: 'Étudiant français',
    studentDomesticSub: 'Déjà étudiant à l\'IESEG',
    studentExchange: 'Étudiant en échange',
    studentExchangeSub: 'Semestre/année courte durée',
    // Associations
    assocArts: 'Bureau des Arts',
    assocArtsSub: 'Arts, culture & créativité',
    assocEleves: 'Bureau des Élèves',
    assocElevesSub: 'Vie étudiante & événements',
    assocSports: 'Bureau des Sports',
    assocSportsSub: 'Sports & compétitions',
    // Onboarding done
    welcomeMsg: (name: string) => `Bienvenue, ${name} !`,
    profileReady: 'Votre profil est prêt. Nous vous avons trouvé un buddy et préparé votre checklist d\'arrivée.',
    goToDashboard: 'Accéder à mon tableau de bord 🚀',
    buddyMatched: 'Buddy associé',
    menteeMatched: 'Filleul associé',
    checklistReady: 'Checklist prête',
    arrivalTasks: '10 tâches d\'arrivée',
    campusMapLoaded: 'Plan du campus chargé',
    // Notifications
    notificationsTitle: 'Notifications',
    markAllRead: 'Tout marquer comme lu',
    new: 'nouveau',
    // Schedule
    mySchedule: 'Mon emploi du temps',
    deadlineApproaching: 'Échéance proche',
    creditEquivalence: 'Équivalence de crédits d\'échange',
    // City guide
    cityGuideTitle: 'Guide de la ville',
    livingInParis: 'Vivre à Paris',
    livingInLille: 'Vivre à Lille',
    cityGuideSubtitle: 'Tout ce dont vous avez besoin pour vous déplacer, bien manger et rester en bonne santé près du campus.',
    frenchMiniGuide: '🇫🇷 Mini-guide français',
  },
} as const;

export type Translations = typeof translations.EN;

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType>({
  lang: 'EN',
  setLang: () => {},
  t: translations.EN,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('EN');
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

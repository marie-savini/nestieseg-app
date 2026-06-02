import { createBrowserRouter } from 'react-router';
import { Root } from './components/layouts/Root';
import { MainLayout } from './components/layouts/MainLayout';

import SplashScreen from './components/screens/SplashScreen';
import OnboardingProfile from './components/screens/OnboardingProfile';
import OnboardingBackground from './components/screens/OnboardingBackground';
import OnboardingInterests from './components/screens/OnboardingInterests';
import OnboardingDone from './components/screens/OnboardingDone';
import HomeDashboard from './components/screens/HomeDashboard';
import CampusMap from './components/screens/CampusMap';
import MySchedule from './components/screens/MySchedule';
import BuddyProfile from './components/screens/BuddyProfile';
import InAppChat from './components/screens/InAppChat';
import ArrivalChecklist from './components/screens/ArrivalChecklist';
import CityGuide from './components/screens/CityGuide';
import EventsCalendar from './components/screens/EventsCalendar';
import EventDetail from './components/screens/EventDetail';
import ClubsDirectory from './components/screens/ClubsDirectory';
import SocialFeed from './components/screens/SocialFeed';
import CommunityForum from './components/screens/CommunityForum';
import Notifications from './components/screens/Notifications';
import SettingsProfile from './components/screens/SettingsProfile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      // ── Onboarding flow (no bottom nav) ──
      { index: true, Component: SplashScreen },
      { path: 'onboarding/profile', Component: OnboardingProfile },
      { path: 'onboarding/background', Component: OnboardingBackground },
      { path: 'onboarding/interests', Component: OnboardingInterests },
      { path: 'onboarding/done', Component: OnboardingDone },

      // ── Secondary / detail screens (no bottom nav) ──
      { path: 'schedule', Component: MySchedule },
      { path: 'buddy', Component: BuddyProfile },
      { path: 'buddy/chat', Component: InAppChat },
      { path: 'checklist', Component: ArrivalChecklist },
      { path: 'city', Component: CityGuide },
      { path: 'clubs', Component: ClubsDirectory },
      { path: 'forum', Component: CommunityForum },
      { path: 'notifications', Component: Notifications },
      { path: 'events/:id', Component: EventDetail },

      // ── Main app with persistent bottom nav ──
      {
        Component: MainLayout,
        children: [
          { path: 'home', Component: HomeDashboard },
          { path: 'map', Component: CampusMap },
          { path: 'events', Component: EventsCalendar },
          { path: 'profile', Component: SettingsProfile },
        ],
      },
    ],
  },
]);

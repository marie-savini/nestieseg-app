import { createContext, useContext, useState, ReactNode } from 'react';

export interface BuddyData {
  name: string;
  firstName: string;
  program: string;
  origin: string;
  languages: string;
  rating: string;
  avatarGrad: string;
  bio: string;
}

const buddyPool: BuddyData[] = [
  { name: 'Amara Diallo', firstName: 'Amara', program: 'MSc Marketing · Year 2', origin: '🇸🇳 Senegal', languages: '🗣️ FR / EN', rating: '⭐ 4.9', avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', bio: "I've been studying at IESEG for 2 years and love helping new students settle in. I can help with admin, finding the best local spots, and making Paris feel like home! 🇫🇷" },
  { name: 'Lucas Bernard', firstName: 'Lucas', program: 'MSc Finance · Year 2', origin: '🇫🇷 France', languages: '🗣️ FR / EN', rating: '⭐ 4.8', avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', bio: "Born and raised in Paris, I know every shortcut and hidden gem around La Défense. Happy to help you navigate admin, transport, and student life!" },
  { name: 'Sofia Martínez', firstName: 'Sofia', program: 'MSc Strategy · Year 2', origin: '🇪🇸 Spain', languages: '🗣️ ES / EN / FR', rating: '⭐ 4.7', avatarGrad: 'linear-gradient(135deg, #ffc3c3, #ff8080)', bio: "I came to IESEG as an exchange student and loved it so much I stayed! I know exactly what it feels like to arrive somewhere new and I'm here to make it easier for you." },
  { name: 'Kenji Watanabe', firstName: 'Kenji', program: 'MBA · Year 2', origin: '🇯🇵 Japan', languages: '🗣️ JP / EN', rating: '⭐ 4.9', avatarGrad: 'linear-gradient(135deg, #f2eeff, #c084f5)', bio: "Coming from Tokyo, I understand the culture shock of moving to France. I'll help you with everything from opening a bank account to finding the best ramen in Paris!" },
  { name: 'Chiara Rossi', firstName: 'Chiara', program: 'MSc Accounting · Year 2', origin: '🇮🇹 Italy', languages: '🗣️ IT / EN / FR', rating: '⭐ 4.8', avatarGrad: 'linear-gradient(135deg, #fff0e6, #ff9a62)', bio: "I moved from Milan two years ago and it was the best decision of my life. Let me help you settle in, find great food, and make the most of your time at IESEG!" },
];

const menteePool: BuddyData[] = [
  { name: 'Yuna Park', firstName: 'Yuna', program: 'MSc International Business · Year 1', origin: '🇰🇷 South Korea', languages: '🗣️ KR / EN', rating: '⭐ New', avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', bio: 'Just arrived from Seoul, excited to start at IESEG and explore Paris!' },
  { name: 'Marco Ferreira', firstName: 'Marco', program: 'PGE Bachelor · Year 1', origin: '🇧🇷 Brazil', languages: '🗣️ PT / EN', rating: '⭐ New', avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', bio: 'First time in France, looking forward to meeting new people and learning French.' },
  { name: 'Aisha Ndiaye', firstName: 'Aisha', program: 'MSc Marketing · Year 1', origin: '🇸🇳 Senegal', languages: '🗣️ FR / EN', rating: '⭐ New', avatarGrad: 'linear-gradient(135deg, #ffc3c3, #ff8080)', bio: 'Passionate about marketing and very excited to join the IESEG community!' },
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

interface UserProfile {
  name: string;
  email: string;
  program: string;
  campus: string;
  studentType: string;
  association: string;
  buddy: BuddyData | null;
  interests: string[];
}

interface UserContextType {
  user: UserProfile;
  setUser: (u: UserProfile) => void;
  updateUser: (partial: Partial<UserProfile>) => void;
  assignBuddy: () => void;
}

const defaultUser: UserProfile = {
  name: '',
  email: '',
  program: '',
  campus: 'Paris La Défense',
  studentType: 'international',
  association: '',
  buddy: null,
  interests: [],
};

const UserContext = createContext<UserContextType>({
  user: defaultUser,
  setUser: () => {},
  updateUser: () => {},
  assignBuddy: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(defaultUser);

  const updateUser = (partial: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...partial }));
  };

  const assignBuddy = () => {
    setUser((prev) => {
      if (prev.buddy) return prev; // already assigned
      const isMentor = prev.studentType === 'domestic';
      const buddy = isMentor ? pickRandom(menteePool) : pickRandom(buddyPool);
      return { ...prev, buddy };
    });
  };

  return (
    <UserContext.Provider value={{ user, setUser, updateUser, assignBuddy }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

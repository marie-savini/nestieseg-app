import { createContext, useContext, useState, ReactNode } from 'react';

interface Notif {
  id: number;
  read: boolean;
}

interface NotifContextType {
  unreadCount: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
  notifStates: Record<number, boolean>; // id → read
}

// initial read states — 3 unread (ids 1,2,3), 3 read (ids 4,5,6)
const initialStates: Record<number, boolean> = { 1: false, 2: false, 3: false, 4: true, 5: true, 6: true };

const NotifContext = createContext<NotifContextType>({
  unreadCount: 3,
  markRead: () => {},
  markAllRead: () => {},
  notifStates: initialStates,
});

export function NotifProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<Record<number, boolean>>(initialStates);

  const unreadCount = Object.values(states).filter(v => !v).length;

  const markRead = (id: number) => setStates(prev => ({ ...prev, [id]: true }));
  const markAllRead = () => setStates(prev => Object.fromEntries(Object.keys(prev).map(k => [k, true])));

  return (
    <NotifContext.Provider value={{ unreadCount, markRead, markAllRead, notifStates: states }}>
      {children}
    </NotifContext.Provider>
  );
}

export function useNotif() {
  return useContext(NotifContext);
}

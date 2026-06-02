import { RouterProvider } from 'react-router';
import { router } from './routes';
import { UserProvider } from './context/UserContext';
import { LangProvider } from './context/LangContext';
import { NotifProvider } from './context/NotifContext';

export default function App() {
  return (
    <LangProvider>
      <UserProvider>
        <NotifProvider>
          <RouterProvider router={router} />
        </NotifProvider>
      </UserProvider>
    </LangProvider>
  );
}

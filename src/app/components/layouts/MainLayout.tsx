import { Outlet } from 'react-router';
import { BottomNav } from '../ui/BottomNav';
import { C } from '../../colors';

export function MainLayout() {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: C.iceBlue,
        overflow: 'hidden',
        minHeight: 0,
      }}
    >
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', minHeight: 0 }}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}

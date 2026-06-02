import { Outlet } from 'react-router';
import { C } from '../../colors';

export function Root() {
  return (
    <div
      style={{
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #c8d6f5 0%, #e2eafa 50%, #d0dcf5 100%)',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        padding: 'clamp(0px, 2vw, 24px)',
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          width: 'min(390px, 100vw)',
          height: 'min(844px, 100dvh)',
          borderRadius: 'clamp(0px, 6vw, 48px)',
          boxShadow:
            '0 40px 100px rgba(0, 47, 108, 0.28), 0 0 0 1px rgba(0,47,108,0.12), inset 0 1px 0 rgba(255,255,255,0.5)',
          background: C.iceBlue,
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

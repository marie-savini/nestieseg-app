import { C } from '../../colors';

interface StatusBarProps {
  time?: string;
  light?: boolean;
}

export function StatusBar({ time = '9:41', light = false }: StatusBarProps) {
  const color = light ? 'rgba(255,255,255,0.8)' : C.coolGray;
  return (
    <div
      className="flex justify-between items-center px-4 pt-3 pb-1 flex-shrink-0"
      style={{ fontSize: '10px', fontWeight: 600, color }}
    >
      <span>{time}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span>▲▲▲</span>
        <span>WiFi</span>
        <span>99%</span>
      </div>
    </div>
  );
}

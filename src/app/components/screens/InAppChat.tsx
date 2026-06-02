import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

interface Message {
  id: number;
  text: string;
  isMe: boolean;
  time: string;
}

export default function InAppChat() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { t } = useLang();
  const isMentor = user.studentType === 'domestic';
  const buddy = user.buddy;
  const myFirstName = user.name.split(' ')[0] || 'there';
  const buddyFirstName = buddy?.firstName || (isMentor ? 'your mentee' : 'your buddy');

  // Build initial messages based on role
  const buildInitialMessages = (): Message[] => {
    if (isMentor) {
      // Mentor sends the welcome message
      return [
        { id: 1, text: `Hey ${buddyFirstName}! Welcome to IESEG and Paris 🎉 I'm ${myFirstName}, your mentor this semester. Don't hesitate to reach out for anything!`, isMe: true, time: '10:10' },
        { id: 2, text: `Thank you so much ${myFirstName}! I'm a bit overwhelmed 😅 Where should I start?`, isMe: false, time: '10:11' },
        { id: 3, text: "Don't worry! First: activate your student card at the Welcome Desk. I'll come with you!", isMe: true, time: '10:11' },
        { id: 4, text: "That would be amazing 🙏 What time works for you?", isMe: false, time: '10:12' },
        { id: 5, text: 'How about 2pm today near the main entrance? ☀️', isMe: true, time: '10:12' },
      ];
    } else {
      // Student receives welcome from buddy
      return [
        { id: 1, text: `Hey ${myFirstName}! Welcome to Paris 🎉 I'm so happy to be your buddy this semester.`, isMe: false, time: '10:10' },
        { id: 2, text: "Thank you! I'm a bit overwhelmed 😅 Where should I start?", isMe: true, time: '10:11' },
        { id: 3, text: "Don't worry! First: activate your student card at the Welcome Desk. I'll come with you!", isMe: false, time: '10:11' },
        { id: 4, text: "That would be amazing 🙏 What time works for you?", isMe: true, time: '10:12' },
        { id: 5, text: 'How about 2pm today near the main entrance? ☀️', isMe: false, time: '10:12' },
      ];
    }
  };

  const [messages, setMessages] = useState<Message[]>(buildInitialMessages);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const autoReplies = isMentor
    ? ["Sure, see you then! 😊", "Great, I'll be there!", "Thanks for the help 🙏", "Looking forward to it!"]
    : ["Got it! See you soon 😊", "Perfect, thanks!", "I'll be there 👍", "Amazing, thank you!"];

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      text: input.trim(),
      isMe: true,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: autoReplies[Math.floor(Math.random() * autoReplies.length)],
          isMe: false,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        },
      ]);
    }, 1200);
  };

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:16" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ width: '30px', height: '30px', borderRadius: '10px', background: buddy?.avatarGrad || 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
            {isMentor ? '🎓' : '😊'}
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: C.darkNavy }}>{buddyFirstName}</div>
            <div style={{ fontSize: '9px', color: C.mintGreen, fontWeight: 600 }}>{t.online}</div>
          </div>
        </div>
        <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer' }}>📞</div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isMe ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '78%', padding: '10px 13px', borderRadius: msg.isMe ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: msg.isMe ? C.deepBlue : C.pureWhite, border: msg.isMe ? 'none' : `1px solid ${C.lightSlate}`, color: msg.isMe ? 'white' : C.darkNavy, fontSize: '12px', lineHeight: 1.5, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              {msg.text}
              <div style={{ fontSize: '9px', opacity: 0.6, marginTop: '4px', textAlign: msg.isMe ? 'right' : 'left' }}>{msg.time}</div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{ background: C.pureWhite, borderTop: `1px solid ${C.lightSlate}`, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder={`Message ${buddyFirstName}…`}
          style={{ flex: 1, background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '12px', padding: '10px 14px', fontSize: '12px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }}
        />
        <button onClick={sendMessage} style={{ background: C.deepBlue, color: 'white', border: 'none', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer', flexShrink: 0 }}>➤</button>
      </div>
    </div>
  );
}

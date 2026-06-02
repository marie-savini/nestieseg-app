import { useState } from 'react';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

interface Post {
  id: number; author: string; role: string; content: string;
  tag: string; tagColor: string; tagBg: string; tagBorder: string;
  likes: number; comments: number; avatarGrad: string; liked: boolean;
}

const initialPosts: Post[] = [
  { id: 1, author: 'Carlos R.', role: 'Exchange student · 2h ago', content: 'Anyone know the best spot to get a SIM card near La Défense? 📱', tag: 'Practical', tagColor: '#0fa575', tagBg: '#e6faf4', tagBorder: '#a8ead0', likes: 5, comments: 7, avatarGrad: 'linear-gradient(135deg, #ffc3c3, #ff8080)', liked: false },
  { id: 2, author: 'Théo M.', role: 'Domestic student · 4h ago', content: 'The library has amazing group study rooms 📚 Book early through the app!', tag: 'Campus tip', tagColor: C.deepBlue, tagBg: '#e9f0ff', tagBorder: '#c5d4f8', likes: 24, comments: 3, avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', liked: true },
  { id: 3, author: 'Amara D.', role: 'Buddy/Mentor · 5h ago', content: "Welcome to all new students! I'm hosting a coffee meetup tomorrow 10am ☕ Come say hi!", tag: 'Social', tagColor: C.coolGray, tagBg: C.iceBlue, tagBorder: C.lightSlate, likes: 41, comments: 12, avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', liked: false },
  { id: 4, author: 'Mei L.', role: 'MSc Finance · 6h ago', content: 'Pro tip: the Navigo pass covers all zones 1-5 and is way cheaper than buying individual tickets. Get it at any metro station! 🚇', tag: 'Practical', tagColor: '#0fa575', tagBg: '#e6faf4', tagBorder: '#a8ead0', likes: 18, comments: 5, avatarGrad: 'linear-gradient(135deg, #f2eeff, #c084f5)', liked: false },
  { id: 5, author: 'Omar K.', role: 'MBA student · 8h ago', content: 'IESEG Finance Club is recruiting! Great networking opportunity + real case studies 💼 DM me for info.', tag: 'Clubs', tagColor: C.deepBlue, tagBg: '#e9f0ff', tagBorder: '#c5d4f8', likes: 32, comments: 8, avatarGrad: 'linear-gradient(135deg, #fff0e6, #ff9a62)', liked: false },
];

export default function SocialFeed() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [composing, setComposing] = useState(false);
  const [newPost, setNewPost] = useState('');
  const { user } = useUser();
  const { t } = useLang();

  const authorName = user.name ? user.name.split(' ').map((w, i) => i === 0 ? w : w[0] + '.').join(' ') : 'You';

  const toggleLike = (id: number) => setPosts((prev) => prev.map((p) => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));

  const submitPost = () => {
    if (!newPost.trim()) return;
    setPosts((prev) => [{
      id: Date.now(), author: authorName, role: `${user.program || 'IESEG Student'} · Just now`,
      content: newPost.trim(), tag: 'Campus', tagColor: C.deepBlue, tagBg: '#e9f0ff', tagBorder: '#c5d4f8',
      likes: 0, comments: 0, avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', liked: false,
    }, ...prev]);
    setNewPost('');
    setComposing(false);
  };

  return (
    <div className="flex flex-col" style={{ background: C.iceBlue }}>
      <StatusBar time="10:40" />

      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.campusFeed}</div>
        <button onClick={() => setComposing(!composing)} style={{ width: '32px', height: '32px', borderRadius: '10px', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer' }}>✍️</button>
      </div>

      <div className="px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {composing && (
          <div style={{ background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder={t.shareTip} rows={3} style={{ resize: 'none', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '10px 12px', fontSize: '11px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }} />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button onClick={() => setComposing(false)} style={{ background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '7px 14px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>{t.cancel}</button>
              <button onClick={submitPost} style={{ background: C.deepBlue, color: 'white', border: 'none', borderRadius: '10px', padding: '7px 18px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{t.post}</button>
            </div>
          </div>
        )}

        {posts.map((post) => (
          <div key={post.id} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '9px', background: post.avatarGrad, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy }}>{post.author}</div>
                <div style={{ fontSize: '9px', color: C.coolGray }}>{post.role}</div>
              </div>
            </div>
            <div style={{ fontSize: '12px', color: C.darkNavy, lineHeight: 1.55 }}>{post.content}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ background: post.tagBg, color: post.tagColor, border: `1px solid ${post.tagBorder}`, borderRadius: '999px', padding: '3px 9px', fontSize: '9px', fontWeight: 600 }}>{post.tag}</div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button onClick={() => toggleLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', color: post.liked ? C.coralRed : C.coolGray, fontWeight: 600, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  {post.liked ? '❤️' : '🤍'} {post.likes}
                </button>
                <span style={{ fontSize: '10px', color: C.coolGray, fontWeight: 600 }}>💬 {post.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

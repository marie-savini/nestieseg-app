import { useState } from 'react';
import { useNavigate } from 'react-router';
import { C } from '../../colors';
import { StatusBar } from '../ui/StatusBar';
import { useUser } from '../../context/UserContext';
import { useLang } from '../../context/LangContext';

interface Reply {
  id: number;
  author: string;
  avatarGrad: string;
  text: string;
  time: string;
}

interface ForumPost {
  id: number;
  title: string;
  author: string;
  avatarGrad: string;
  time: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  tagBorder: string;
  pinned?: boolean;
  answered?: boolean;
  replies: Reply[];
  reported?: boolean;
}

const tagStyles: Record<string, { color: string; bg: string; border: string }> = {
  'Answered ✓': { color: '#0fa575', bg: '#e6faf4', border: '#a8ead0' },
  'Food':       { color: '#c27a00', bg: '#fffae6', border: '#fde58a' },
  'Exchange':   { color: '#6040a0', bg: '#f2eeff', border: '#c9b6f0' },
  'Housing':    { color: C.deepBlue, bg: '#e9f0ff', border: '#c5d4f8' },
  'Practical':  { color: '#0fa575', bg: '#e6faf4', border: '#a8ead0' },
  'Transport':  { color: C.deepBlue, bg: '#e9f0ff', border: '#c5d4f8' },
  'Admin':      { color: C.deepBlue, bg: '#e9f0ff', border: '#c5d4f8' },
  'New':        { color: C.brightBlue, bg: '#e9f0ff', border: '#c5d4f8' },
};

const getTagStyle = (tag: string) =>
  tagStyles[tag] || { color: C.brightBlue, bg: '#e9f0ff', border: '#c5d4f8' };

const initialPosts: ForumPost[] = [
  {
    id: 1, title: '🏦 Where to open a student bank account near campus?',
    author: 'Amara D.', avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', time: '2h ago',
    tag: 'Answered ✓', pinned: true, answered: true,
    replies: [
      { id: 1, author: 'Lucas B.', avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', text: 'BNP Paribas has a student account with no fees — just bring your student card and proof of address.', time: '1h ago' },
      { id: 2, author: 'Sofia M.', avatarGrad: 'linear-gradient(135deg, #ffc3c3, #ff8080)', text: 'Boursorama is also great, fully online and free. Takes about a week to set up though.', time: '45min ago' },
    ],
  },
  {
    id: 2, title: '🍽️ Best affordable lunch spots in La Défense?',
    author: 'Kenji W.', avatarGrad: 'linear-gradient(135deg, #f2eeff, #c084f5)', time: '4h ago',
    tag: 'Food',
    replies: [
      { id: 1, author: 'Chiara R.', avatarGrad: 'linear-gradient(135deg, #fff0e6, #ff9a62)', text: 'The CROUS restaurant is unbeatable at 3.30€. Queue early though!', time: '3h ago' },
    ],
  },
  {
    id: 3, title: '🎓 How does credit validation work for exchange students?',
    author: 'Marco F.', avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', time: '5h ago',
    tag: 'Exchange',
    replies: [],
  },
  {
    id: 4, title: '🏠 Tips for finding student housing near Lille campus?',
    author: 'Yuna P.', avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', time: '6h ago',
    tag: 'Housing',
    replies: [
      { id: 1, author: 'Amara D.', avatarGrad: 'linear-gradient(135deg, #a8f0d6, #4dd4a0)', text: 'Check Studapart and Immojeune — both have student-specific listings near Lille.', time: '5h ago' },
    ],
  },
  {
    id: 5, title: '📱 Best mobile plan for international students in France?',
    author: 'Chiara R.', avatarGrad: 'linear-gradient(135deg, #fff0e6, #ff9a62)', time: '8h ago',
    tag: 'Practical', answered: true,
    replies: [
      { id: 1, author: 'Lucas B.', avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)', text: 'Free Mobile at 2€/month is the best deal. Lebara is good for international calls.', time: '7h ago' },
      { id: 2, author: 'Kenji W.', avatarGrad: 'linear-gradient(135deg, #f2eeff, #c084f5)', text: 'Orange has a student plan too, slightly more expensive but better coverage.', time: '6h ago' },
    ],
  },
  {
    id: 6, title: '🚇 How to apply for the student Navigo card discount?',
    author: 'Sofia M.', avatarGrad: 'linear-gradient(135deg, #ffc3c3, #ff8080)', time: 'Yesterday',
    tag: 'Transport', answered: true,
    replies: [],
  },
];

const postCategories = ['Admin', 'Exchange', 'Housing', 'Practical', 'Food', 'Transport', 'Social', 'Other'];
const filterCategories = ['All', 'Admin', 'Exchange', 'Housing', 'Practical', 'Food', 'Transport'];

export default function CommunityForum() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { t } = useLang();

  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [posts, setPosts] = useState<ForumPost[]>(initialPosts);

  // New post compose
  const [composing, setComposing] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [catDropOpen, setCatDropOpen] = useState(false);

  // Expanded threads
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [replyInputs, setReplyInputs] = useState<Record<number, string>>({});

  // Report modal
  const [reportingPost, setReportingPost] = useState<number | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [reportSent, setReportSent] = useState<number | null>(null);

  const authorName = user.name
    ? user.name.split(' ').map((w, i) => (i === 0 ? w : w[0] + '.')).join(' ')
    : 'You';

  const filtered = posts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || p.tag === activeCategory ||
      (activeCategory === 'Admin' && ['Housing', 'Practical', 'Transport'].includes(p.tag)) ||
      (activeCategory === 'Practical' && ['Practical', 'Transport', 'Food'].includes(p.tag));
    return matchSearch && matchCat;
  });

  const submitPost = () => {
    if (!newTitle.trim() || !newCategory) return;
    const style = getTagStyle(newCategory);
    const post: ForumPost = {
      id: Date.now(),
      title: newTitle.trim(),
      author: authorName,
      avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)',
      time: 'Just now',
      tag: newCategory,
      tagColor: style.color,
      tagBg: style.bg,
      tagBorder: style.border,
      replies: [],
    };
    setPosts((prev) => [post, ...prev]);
    setNewTitle('');
    setNewCategory('');
    setComposing(false);
  };

  const submitReply = (postId: number) => {
    const text = replyInputs[postId]?.trim();
    if (!text) return;
    const reply: Reply = {
      id: Date.now(),
      author: authorName,
      avatarGrad: 'linear-gradient(135deg, #aac8ff, #7c9ff5)',
      text,
      time: 'Just now',
    };
    setPosts((prev) => prev.map((p) => p.id === postId ? { ...p, replies: [...p.replies, reply] } : p));
    setReplyInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const sendReport = (postId: number) => {
    if (!reportReason) return;
    setPosts((prev) => prev.map((p) => p.id === postId ? { ...p, reported: true } : p));
    setReportSent(postId);
    setReportingPost(null);
    setReportReason('');
    setTimeout(() => setReportSent(null), 3000);
  };

  return (
    <div className="flex flex-col" style={{ flex: 1, background: C.iceBlue, overflow: 'hidden' }}>
      <StatusBar time="10:45" />

      {/* Top bar */}
      <div style={{ background: C.pureWhite, borderBottom: `1px solid ${C.lightSlate}`, padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: C.deepBlue }}>←</button>
          <div style={{ fontSize: '17px', fontWeight: 800, color: C.deepBlue }}>{t.forumTitle}</div>
        </div>
        <button
          onClick={() => setComposing(!composing)}
          style={{ width: '32px', height: '32px', borderRadius: '10px', background: composing ? C.deepBlue : C.iceBlue, border: `1px solid ${composing ? C.deepBlue : C.lightSlate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer', color: composing ? 'white' : C.darkNavy }}
        >
          ✍️
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

        {/* Compose new post */}
        {composing && (
          <div style={{ background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <textarea
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={t.askQuestion}
              rows={3}
              style={{ resize: 'none', background: C.iceBlue, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '10px 12px', fontSize: '11px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }}
            />
            {/* Category picker */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setCatDropOpen(!catDropOpen)}
                style={{ width: '100%', background: C.iceBlue, border: `1px solid ${newCategory ? C.deepBlue : C.lightSlate}`, borderRadius: catDropOpen ? '10px 10px 0 0' : '10px', padding: '9px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                <span style={{ fontSize: '11px', fontWeight: 600, color: newCategory ? C.deepBlue : C.coolGray }}>
                  {newCategory || t.selectCategory}
                </span>
                <span style={{ fontSize: '10px', color: C.coolGray, transform: catDropOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
              </button>
              {catDropOpen && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: C.pureWhite, border: `1px solid ${C.brightBlue}`, borderTop: 'none', borderRadius: '0 0 10px 10px', zIndex: 20, overflow: 'hidden' }}>
                  {postCategories.map((cat, idx) => {
                    const s = getTagStyle(cat);
                    return (
                      <button
                        key={cat}
                        onClick={() => { setNewCategory(cat); setCatDropOpen(false); }}
                        style={{ width: '100%', padding: '9px 12px', textAlign: 'left', background: newCategory === cat ? C.iceBlue : C.pureWhite, border: 'none', borderTop: idx > 0 ? `1px solid ${C.lightSlate}` : 'none', fontSize: '11px', fontWeight: 600, color: s.color, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        <span style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: '999px', padding: '2px 8px', fontSize: '10px' }}>{cat}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setComposing(false); setNewTitle(''); setNewCategory(''); }} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>{t.cancel}</button>
              <button
                onClick={submitPost}
                disabled={!newTitle.trim() || !newCategory}
                style={{ flex: 1, background: newTitle.trim() && newCategory ? C.deepBlue : C.lightSlate, color: newTitle.trim() && newCategory ? 'white' : C.coolGray, border: 'none', borderRadius: '10px', padding: '8px', fontSize: '11px', fontWeight: 700, cursor: newTitle.trim() && newCategory ? 'pointer' : 'not-allowed', fontFamily: 'inherit' }}
              >{t.post}</button>
            </div>
          </div>
        )}

        {/* Search */}
        <div style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '14px', padding: '11px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px' }}>🔍</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.searchQuestions} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '11px', color: C.darkNavy, fontFamily: 'inherit' }} />
        </div>

        {/* Category filter chips */}
        <div className="flex gap-2 overflow-x-auto" style={{ flexWrap: 'nowrap', paddingBottom: '2px' }}>
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ padding: '6px 13px', borderRadius: '999px', fontSize: '10px', fontWeight: 600, border: `1px solid ${activeCategory === cat ? C.deepBlue : C.lightSlate}`, background: activeCategory === cat ? C.deepBlue : C.pureWhite, color: activeCategory === cat ? 'white' : C.coolGray, cursor: 'pointer', flexShrink: 0, fontFamily: 'inherit' }}
            >
              {cat === 'All' ? t.catAll : cat}
            </button>
          ))}
        </div>

        {/* Report sent toast */}
        {reportSent && (
          <div style={{ background: '#e6faf4', border: '1px solid #a8ead0', borderRadius: '12px', padding: '10px 14px', fontSize: '11px', fontWeight: 700, color: '#0fa575', textAlign: 'center' }}>
            {t.reportSent}
          </div>
        )}

        {/* Post list */}
        <div className="flex flex-col gap-2">
          {filtered.map((post) => {
            const style = getTagStyle(post.tag);
            const isExpanded = expandedPost === post.id;
            return (
              <div key={post.id} style={{ background: C.pureWhite, border: `1px solid ${post.pinned ? '#c5d4f8' : C.lightSlate}`, borderRadius: '14px', overflow: 'hidden' }}>
                {/* Post header */}
                <div style={{ padding: '13px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Author row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '26px', height: '26px', borderRadius: '8px', background: post.avatarGrad, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: C.darkNavy }}>{post.author}</span>
                      <span style={{ fontSize: '10px', color: C.coolGray }}> · {post.time}</span>
                    </div>
                    {/* Report button */}
                    {!post.reported ? (
                      <button
                        onClick={() => setReportingPost(post.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', color: C.coolGray, fontFamily: 'inherit', padding: '2px 6px' }}
                        title={t.report}
                      >
                        ⚑
                      </button>
                    ) : (
                      <span style={{ fontSize: '9px', color: C.coolGray }}>Reported</span>
                    )}
                  </div>

                  {/* Title */}
                  <div style={{ fontSize: '12px', fontWeight: 700, color: C.darkNavy, lineHeight: 1.4 }}>
                    {post.pinned && (
                      <span style={{ fontSize: '9px', background: C.iceBlue, color: C.brightBlue, borderRadius: '4px', padding: '1px 5px', marginRight: '6px', fontWeight: 700, verticalAlign: 'middle' }}>
                        {t.pinned}
                      </span>
                    )}
                    {post.title}
                  </div>

                  {/* Footer row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ background: style.bg, color: style.color, border: `1px solid ${style.border}`, borderRadius: '999px', padding: '3px 9px', fontSize: '9px', fontWeight: 600 }}>
                      {post.tag}
                    </div>
                    <button
                      onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                      style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', color: C.brightBlue, fontWeight: 600, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      💬 {post.replies.length} {t.replies}
                      <span style={{ fontSize: '10px', transition: 'transform 0.2s', transform: isExpanded ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>▾</span>
                    </button>
                  </div>
                </div>

                {/* Expanded replies */}
                {isExpanded && (
                  <div style={{ borderTop: `1px solid ${C.lightSlate}`, background: C.iceBlue, padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {post.replies.length === 0 && (
                      <div style={{ fontSize: '11px', color: C.coolGray, textAlign: 'center', padding: '8px 0' }}>No replies yet — be the first!</div>
                    )}
                    {post.replies.map((reply) => (
                      <div key={reply.id} style={{ background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '12px', padding: '10px 12px', display: 'flex', gap: '8px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '7px', background: reply.avatarGrad, flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'baseline' }}>
                            <span style={{ fontSize: '11px', fontWeight: 700, color: C.darkNavy }}>{reply.author}</span>
                            <span style={{ fontSize: '9px', color: C.coolGray }}>{reply.time}</span>
                          </div>
                          <div style={{ fontSize: '11px', color: C.darkNavy, marginTop: '3px', lineHeight: 1.5 }}>{reply.text}</div>
                        </div>
                      </div>
                    ))}
                    {/* Reply input */}
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <input
                        value={replyInputs[post.id] || ''}
                        onChange={(e) => setReplyInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && submitReply(post.id)}
                        placeholder={t.writeReply}
                        style={{ flex: 1, background: C.pureWhite, border: `1px solid ${C.lightSlate}`, borderRadius: '10px', padding: '8px 12px', fontSize: '11px', color: C.darkNavy, outline: 'none', fontFamily: 'inherit' }}
                      />
                      <button
                        onClick={() => submitReply(post.id)}
                        style={{ background: C.deepBlue, color: 'white', border: 'none', borderRadius: '10px', padding: '8px 14px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 }}
                      >{t.reply}</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Report modal */}
      {reportingPost !== null && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', zIndex: 50 }}>
          <div style={{ background: C.pureWhite, borderRadius: '20px 20px 0 0', padding: '20px 16px', width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: C.darkNavy }}>{t.reportTitle}</div>
            <div style={{ fontSize: '11px', color: C.coolGray }}>{t.reportReason}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {t.reportReasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setReportReason(reason)}
                  style={{ background: reportReason === reason ? '#eef3ff' : C.pureWhite, border: `1.5px solid ${reportReason === reason ? C.deepBlue : C.lightSlate}`, borderRadius: '12px', padding: '10px 14px', textAlign: 'left', fontSize: '12px', fontWeight: reportReason === reason ? 700 : 500, color: reportReason === reason ? C.deepBlue : C.darkNavy, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  {reportReason === reason && '✓ '}{reason}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setReportingPost(null); setReportReason(''); }} style={{ flex: 1, background: 'transparent', border: `1px solid ${C.lightSlate}`, borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', color: C.coolGray, fontFamily: 'inherit' }}>{t.reportCancel}</button>
              <button
                onClick={() => sendReport(reportingPost)}
                disabled={!reportReason}
                style={{ flex: 1, background: reportReason ? C.coralRed : C.lightSlate, color: reportReason ? 'white' : C.coolGray, border: 'none', borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 700, cursor: reportReason ? 'pointer' : 'not-allowed', fontFamily: 'inherit' }}
              >{t.reportSend}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

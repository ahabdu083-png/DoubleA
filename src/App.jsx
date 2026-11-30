import React, { useState } from 'react';
import {
  Home,
  Compass,
  PlusCircle,
  MessageCircle,
  Bell,
  User,
  Users,
  ShoppingBag,
  Heart,
  Share2,
  Send,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const INITIAL_POSTS = [
  {
    id: 1,
    author: 'Amina Yusuf',
    handle: '@aminay',
    badge: true,
    time: '12m',
    content: 'DoubleA interface looks super crisp in royal blue and white! Loving the smooth mobile feel.',
    likes: 48,
    comments: 7,
    liked: false
  },
  {
    id: 2,
    author: 'Ibrahim Musa',
    handle: '@ibrahim_m',
    badge: true,
    time: '35m',
    content: 'Building social connections with clean speed and zero clutter. Who is online in the community today?',
    likes: 63,
    comments: 12,
    liked: true
  },
  {
    id: 3,
    author: 'Zainab Bello',
    handle: '@zainabbello',
    badge: false,
    time: '1h',
    content: 'Sharing quick daily moments and exploring new groups in DoubleA Market.',
    likes: 29,
    comments: 4,
    liked: false
  }
];

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [newPostText, setNewPostText] = useState('');
  const [userName, setUserName] = useState('Abdullahi');
  const [userHandle, setUserHandle] = useState('@abdullahi_da');

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const created = {
      id: Date.now(),
      author: userName || 'Abdullahi',
      handle: userHandle || '@abdullahi_da',
      badge: true,
      time: 'Just now',
      content: newPostText.trim(),
      likes: 1,
      comments: 0,
      liked: true
    };

    setPosts([created, ...posts]);
    setNewPostText('');
    setActiveTab('home');
  };

  if (screen === 'splash') {
    return (
      <div
        onClick={() => setScreen('welcome')}
        className="min-h-screen w-full flex flex-col items-center justify-between p-8 text-white cursor-pointer select-none"
        style={{ background: 'linear-gradient(160deg, #061B55 0%, #0755E8 55%, #18A0FF 100%)' }}
      >
        <div className="w-full flex justify-end pt-2">
          <span className="text-xs font-medium bg-white/15 px-3 py-1 rounded-full tracking-wide">
            v1.0
          </span>
        </div>

        <div className="flex flex-col items-center text-center my-auto">
          <div className="w-24 h-24 rounded-3xl bg-white text-[#0755E8] flex items-center justify-center shadow-2xl mb-5 border-4 border-[#18A0FF]/40">
            <span className="text-4xl font-black tracking-tighter">DA</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">DoubleA</h1>
          <p className="text-sm text-blue-100 mt-2 max-w-xs">
            Connect, share moments, and explore your community in real time.
          </p>
        </div>

        <div className="w-full max-w-xs text-center pb-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-100 bg-white/10 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-[#18A0FF]" />
            Tap to continue
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen w-full bg-white flex flex-col justify-between p-6">
        <div className="pt-6">
          <div className="inline-flex items-center gap-2.5 bg-[#0755E8]/10 text-[#0755E8] px-3.5 py-1.5 rounded-full text-xs font-bold">
            <span className="font-black">D+A</span>
            <span>DoubleA Social</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#061B55] mt-5 leading-tight">
            Your space for moments, groups &amp; updates.
          </h1>
          <p className="text-slate-600 mt-3 text-sm leading-relaxed">
            Enter your display name to jump straight into DoubleA and start sharing posts.
          </p>
        </div>

        <div className="space-y-4 my-auto">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#061B55] mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0755E8] text-slate-900 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#061B55] mb-1.5">
              Username
            </label>
            <input
              type="text"
              value={userHandle}
              onChange={(e) => setUserHandle(e.target.value)}
              placeholder="@username"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0755E8] text-slate-900 font-medium"
            />
          </div>
        </div>

        <div className="space-y-3 pb-2">
          <button
            onClick={() => setScreen('main')}
            className="w-full py-3.5 rounded-xl bg-[#0755E8] hover:bg-[#061B55] text-white font-bold text-base shadow-lg shadow-[#0755E8]/25 transition"
          >
            Enter DoubleA
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col max-w-md mx-auto shadow-xl">
      <header className="sticky top-0 z-20 bg-[#0755E8] text-white px-4 py-3.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white text-[#0755E8] flex items-center justify-center font-black text-sm shadow">
            DA
          </div>
          <div>
            <h1 className="font-extrabold text-lg leading-none">DoubleA</h1>
            <span className="text-[11px] text-blue-100">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('groups')}
            className={`p-2 rounded-full transition ${
              activeTab === 'groups' ? 'bg-white text-[#0755E8]' : 'bg-white/15 text-white'
            }`}
            aria-label="Groups"
          >
            <Users className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveTab('market')}
            className={`p-2 rounded-full transition ${
              activeTab === 'market' ? 'bg-white text-[#0755E8]' : 'bg-white/15 text-white'
            }`}
            aria-label="Market"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`p-2 rounded-full transition ${
              activeTab === 'messages' ? 'bg-white text-[#0755E8]' : 'bg-white/15 text-white'
            }`}
            aria-label="Messages"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 pb-24 space-y-4">
        {activeTab === 'home' && (
          <>
            <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#061B55]">
                  Moments
                </span>
                <span className="text-xs text-[#0755E8] font-semibold">Live</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {['Your Moment', 'Amina', 'Ibrahim', 'Zainab', 'Tariq'].map((person, idx) => (
                  <button
                    key={person}
                    onClick={() => setActiveTab('create')}
                    className="flex flex-col items-center shrink-0 gap-1"
                  >
                    <div
                      className={`w-14 h-14 rounded-full p-0.5 ${
                        idx === 0
                          ? 'bg-slate-200 text-[#0755E8]'
                          : 'bg-gradient-to-tr from-[#0755E8] to-[#18A0FF]'
                      }`}
                    >
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#061B55]">
                        {idx === 0 ? '+' : person.slice(0, 2).toUpperCase()}
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-700">{person}</span>
                  </button>
                ))}
              </div>
            </div>

            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-[#0755E8] text-white font-bold flex items-center justify-center text-sm">
                      {post.author.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-sm text-[#061B55]">{post.author}</span>
                        {post.badge && <CheckCircle2 className="w-3.5 h-3.5 text-[#18A0FF]" />}
                      </div>
                      <p className="text-xs text-slate-500">
                        {post.handle} · {post.time}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">{post.content}</p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-slate-600">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                      post.liked ? 'text-[#0755E8]' : 'text-slate-600 hover:text-[#0755E8]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.liked ? 'fill-[#0755E8]' : ''}`} />
                    <span>{post.likes}</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>

                  <button
                    onClick={() => setActiveTab('messages')}
                    className="flex items-center gap-1.5 text-xs font-semibold hover:text-[#0755E8]"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </article>
            ))}
          </>
        )}

        {activeTab === 'explore' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h2 className="font-extrabold text-base text-[#061B55]">Trending on DoubleA</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { title: 'Mobile Builders', count: '1.4k members' },
                { title: 'Daily Moments', count: '890 posts' },
                { title: 'Tech & Design', count: '2.1k members' },
                { title: 'Local Market', count: '540 listings' }
              ].map((topic) => (
                <div
                  key={topic.title}
                  className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100"
                >
                  <p className="font-bold text-sm text-[#061B55]">{topic.title}</p>
                  <p className="text-xs text-[#0755E8] mt-1 font-medium">{topic.count}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'create' && (
          <form
            onSubmit={handleCreatePost}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4"
          >
            <h2 className="font-extrabold text-base text-[#061B55]">Create a Post</h2>
            <textarea
              rows={4}
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0755E8] text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0755E8] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#061B55] transition"
            >
              <Send className="w-4 h-4" />
              <span>Publish Post</span>
            </button>
          </form>
        )}

        {activeTab === 'messages' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h2 className="font-extrabold text-base text-[#061B55]">Messages</h2>
            {[
              { name: 'Amina Yusuf', msg: 'Welcome to DoubleA! Ready for the launch?' },
              { name: 'Ibrahim Musa', msg: 'Sent you the group details earlier.' }
            ].map((chat) => (
              <div
                key={chat.name}
                className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between"
              >
                <div>
                  <p className="font-bold text-sm text-[#061B55]">{chat.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{chat.msg}</p>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#18A0FF]" />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h2 className="font-extrabold text-base text-[#061B55]">Notifications</h2>
            <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-slate-700">
              <strong className="text-[#061B55]">Ibrahim Musa</strong> liked your recent update.
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
              <strong className="text-[#061B55]">Amina Yusuf</strong> started following you.
            </div>
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h2 className="font-extrabold text-base text-[#061B55]">Groups</h2>
            <div className="p-3.5 rounded-xl border border-slate-200">
              <p className="font-bold text-sm text-[#061B55]">DoubleA Creators</p>
              <p className="text-xs text-slate-500 mt-0.5">Active community · 320 members</p>
            </div>
          </div>
        )}

        {activeTab === 'market' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <h2 className="font-extrabold text-base text-[#061B55]">DoubleA Market</h2>
            <div className="p-3.5 rounded-xl border border-slate-200">
              <p className="font-bold text-sm text-[#061B55]">Featured Digital &amp; Local Items</p>
              <p className="text-xs text-slate-500 mt-0.5">Browse items near your community</p>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-[#0755E8] text-white font-black text-xl flex items-center justify-center mx-auto">
              {(userName || 'DA').slice(0, 2).toUpperCase()}
            </div>
            <h2 className="font-extrabold text-lg text-[#061B55]">{userName}</h2>
            <p className="text-xs text-slate-500">{userHandle}</p>
            <div className="flex justify-center gap-6 pt-3 border-t border-slate-100 text-xs">
              <div>
                <strong className="block text-sm text-[#061B55]">{posts.length}</strong>
                <span className="text-slate-500">Posts</span>
              </div>
              <div>
                <strong className="block text-sm text-[#061B55]">248</strong>
                <span className="text-slate-500">Following</span>
              </div>
              <div>
                <strong className="block text-sm text-[#061B55]">1.2k</strong>
                <span className="text-slate-500">Followers</span>
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-3 py-2 flex items-center justify-around z-20">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'home' ? 'text-[#0755E8]' : 'text-slate-400'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'explore' ? 'text-[#0755E8]' : 'text-slate-400'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Explore</span>
        </button>

        <button
          onClick={() => setActiveTab('create')}
          className="flex flex-col items-center justify-center -mt-4 bg-[#0755E8] text-white w-12 h-12 rounded-full shadow-lg shadow-[#0755E8]/30"
          aria-label="Create Post"
        >
          <PlusCircle className="w-6 h-6" />
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'notifications' ? 'text-[#0755E8]' : 'text-slate-400'
          }`}
        >
          <Bell className="w-5 h-5" />
          <span>Alerts</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === 'profile' ? 'text-[#0755E8]' : 'text-slate-400'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}

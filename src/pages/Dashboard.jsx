import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bot, Send, Sparkles, Pencil } from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS, TRAVEL_MODES } from '../data/mumbai_dummy_data';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 'intro-1', sender: 'bot', text: 'Hi! I am your Compass AI Assistant. Ask me anything about your relocation plan, budget, or expenses.' },
    { id: 'intro-2', sender: 'bot', text: 'Try saying "How much have I spent this month?" or "Suggest ways to save on food".' },
  ]);
  const chatContainerRef = useRef(null);

  const [expenses, setExpenses] = useState([]);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem('mumbai_plan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));
    const savedExpenses = localStorage.getItem('mumbai_expenses');
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const budget = plan ? Number(plan.formData.budget) : 17000;
  const remaining = budget - totalSpent;
  const progressPercent = Math.min((totalSpent / budget) * 100, 100) || 0;
  const circumference = 2 * Math.PI * 40;
  const dashOffset = circumference - (progressPercent / 100) * circumference;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const newMessages = [...messages, { id: Date.now(), sender: 'user', text: chatInput }];
    setMessages(newMessages);
    setChatInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, sender: 'bot', 
        text: "I'm still learning! Soon I'll be able to automatically execute your command. For now, I'm just a beautiful placeholder checking your insights! ✨" 
      }]);
    }, 1000);
  };

  const userName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Student';
  const categoryEmoji = { food: '🍔', travel: '🚆', rent: '🏠', misc: '🛍️' };

  // Resolve current data
  const currentTravelType = plan?.formData?.travel ? TRAVEL_MODES.find(t => t.id === plan.formData.travel) : null;

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary/30 selection:text-primary min-h-screen overflow-x-hidden bg-mesh fixed inset-0 z-[60] overflow-y-auto">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-surface/60 backdrop-blur-xl shadow-[0_0_20px_rgba(186,158,255,0.08)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
            <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center text-primary font-bold font-headline text-lg">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
          <Link to="/" className="text-2xl font-black tracking-tighter text-[#BA9EFF] drop-shadow-[0_0_15px_rgba(186,158,255,0.4)] font-headline hover:opacity-80 transition-opacity">
              COMPASS
          </Link>
        </div>
        <button onClick={handleLogout} className="text-primary font-bold font-headline hover:bg-surface-variant/50 transition-all duration-300 px-5 py-2 rounded-full active:scale-90">
          Logout
        </button>
      </header>

      <main className="pt-24 px-8 max-w-[1400px] mx-auto space-y-8 pb-12 w-full">
        {/* Hero */}
        <section className="space-y-3">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight font-headline text-on-surface">
            Welcome back, <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{userName}!</span>
          </h1>
          <div className="flex items-center gap-2 p-4 rounded-xl bg-surface-container-low border border-primary/10 max-w-2xl">
            <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <p className="text-sm font-medium text-on-surface-variant">
              {remaining >= 0 
                ? <>You are <span className="text-tertiary font-bold">₹{remaining.toLocaleString()}</span> under budget this month. Keep it up!</>
                : <>You are <span className="text-error font-bold">₹{Math.abs(remaining).toLocaleString()}</span> over budget. Time to cut back!</>
              }
            </p>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 w-full">
          
          {/* Left Column (3/5) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Budget Overview */}
              <div className="glass-card rounded-2xl p-6 space-y-4 glow-border transition-all cursor-pointer hover:scale-[1.01]" onClick={() => navigate('/tracker')}>
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant font-label">Budget Overview</h3>
                  <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                </div>
                <div className="relative flex items-center justify-center py-2">
                  <div className="relative w-36 h-36">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle className="text-surface-container-highest" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                      <circle cx="50" cy="50" fill="transparent" r="40" stroke="url(#dashboard-budget-gradient)" strokeDasharray={circumference} strokeDashoffset={dashOffset} strokeLinecap="round" strokeWidth="8" style={{ transition: 'stroke-dashoffset 1s ease' }}></circle>
                      <defs>
                        <linearGradient id="dashboard-budget-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                          <stop offset="0%" style={{ stopColor: '#BA9EFF' }}></stop>
                          <stop offset="100%" style={{ stopColor: '#8FF5FF' }}></stop>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-bold font-headline">₹{totalSpent.toLocaleString()}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase font-label">of ₹{budget.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* My Plans Card — each row navigates to /edit-plan/:category */}
              <div className="glass-card rounded-2xl p-6 space-y-3 glow-border transition-all">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant font-label">My Plans</h3>
                  <button onClick={() => navigate('/onboarding')} className="text-[10px] bg-primary/20 hover:bg-primary/30 text-primary px-3 py-1.5 rounded-full font-bold uppercase tracking-widest transition-colors flex items-center gap-1 shadow-sm">
                    <span className="material-symbols-outlined text-[14px]">add</span> New Plan
                  </button>
                </div>
                
                {/* Housing */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-highest/50 group hover:bg-primary/5 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary">home</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{plan?.housing?.name || 'Not selected'}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase font-label">Accommodation</p>
                  </div>
                  <button onClick={() => navigate('/edit-plan/housing')} className="p-2 rounded-lg text-outline hover:text-primary hover:bg-primary/10 transition-all shrink-0" title="Change accommodation">
                    <Pencil className="w-4 h-4"/>
                  </button>
                </div>

                {/* Food */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-highest/50 group hover:bg-secondary/5 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary">restaurant</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{plan?.food?.name || 'Not selected'}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase font-label">Nutrition</p>
                  </div>
                  <button onClick={() => navigate('/edit-plan/food')} className="p-2 rounded-lg text-outline hover:text-secondary hover:bg-secondary/10 transition-all shrink-0" title="Change food plan">
                    <Pencil className="w-4 h-4"/>
                  </button>
                </div>

                {/* Travel */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-highest/50 group hover:bg-tertiary/5 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-tertiary/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-tertiary">train</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{plan?.travel?.name || currentTravelType?.name || 'Not selected'}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase font-label">Commute</p>
                  </div>
                  <button onClick={() => navigate('/edit-plan/travel')} className="p-2 rounded-lg text-outline hover:text-tertiary hover:bg-tertiary/10 transition-all shrink-0" title="Change travel mode">
                    <Pencil className="w-4 h-4"/>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => navigate('/tracker')} className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:bg-primary/10 glow-border transition-all">
                <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">add_card</span>
                <div className="text-left">
                  <span className="text-sm font-bold text-on-surface block">Log Expense</span>
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Track spending</span>
                </div>
              </button>
              <button onClick={() => navigate('/recommendations')} className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:bg-secondary/10 glow-border transition-all">
                <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">explore</span>
                <div className="text-left">
                  <span className="text-sm font-bold text-on-surface block">Discover</span>
                  <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Browse options</span>
                </div>
              </button>
            </div>

            {/* Recent Activity */}
            <div className="glass-card rounded-2xl p-6 space-y-4 glow-border transition-all">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant font-label">Recent Activity</h3>
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">{expenses.length} logs</span>
              </div>
              {expenses.length === 0 ? (
                <div className="text-center text-on-surface-variant py-8 text-sm font-medium">
                  No expenses logged yet. Start tracking in the Budget Tracker!
                </div>
              ) : (
                <div className="divide-y divide-white/5 max-h-[280px] overflow-y-auto custom-scrollbar pr-1">
                  {expenses.slice(0, 5).map(exp => (
                    <div key={exp.id} className="flex justify-between items-center py-3 first:pt-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-xl border border-outline-variant/20">
                          {categoryEmoji[exp.category] || '📦'}
                        </div>
                        <div>
                          <p className="text-sm font-semibold capitalize">{exp.category}</p>
                          <p className="text-[10px] text-on-surface-variant">{exp.description || 'No description'} · {exp.date}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-error">- ₹{exp.amount}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: AI Chatbot (2/5) */}
          <div className="lg:col-span-2 flex flex-col h-[calc(100vh-12rem)] lg:sticky lg:top-24">
            <div className="glass-card rounded-2xl border border-outline-variant/20 shadow-xl flex flex-col h-full overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="p-5 border-b border-outline-variant/20 bg-surface-container/30 backdrop-blur-sm flex justify-between items-center shrink-0 z-10">
                <div>
                  <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
                    <Bot className="text-primary w-5 h-5" /> AI Assistant
                  </h3>
                  <p className="text-[10px] text-on-surface-variant mt-0.5 pl-7 uppercase tracking-widest">Syncs with your tracker</p>
                </div>
                <div className="flex items-center gap-2 bg-tertiary/20 text-tertiary-fixed border border-tertiary/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
                  </span>
                  Online
                </div>
              </div>
              
              <div ref={chatContainerRef} className="flex-1 p-5 overflow-y-auto space-y-4 custom-scrollbar z-10 flex flex-col">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${
                      msg.sender === 'user' 
                        ? 'purple-gradient text-on-primary-fixed rounded-2xl rounded-tr-sm shadow-[0_5px_15px_rgba(186,158,255,0.1)]' 
                        : 'bg-surface-container/60 border border-outline-variant/30 backdrop-blur-md text-on-surface rounded-2xl rounded-tl-sm'
                    }`}>
                      {msg.sender === 'bot' && <Sparkles className="w-4 h-4 text-secondary mb-1 inline-block mr-2"/>}
                      <span className="whitespace-pre-line font-medium">{msg.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleChatSubmit} className="p-4 bg-surface-container/40 backdrop-blur-md border-t border-outline-variant/20 shrink-0 z-10">
                <div className="relative flex items-center shadow-sm rounded-full bg-surface-container-lowest border border-outline-variant/30">
                  <input type="text" placeholder="Ask me anything..." className="w-full pl-5 pr-14 py-3.5 bg-transparent border-none rounded-full focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline outline-none text-sm transition-all" value={chatInput} onChange={e => setChatInput(e.target.value)} />
                  <button type="submit" className="absolute right-2 p-2.5 bg-primary/20 text-primary hover:bg-primary hover:text-on-primary-fixed hover:scale-105 rounded-full transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-primary/20 disabled:hover:text-primary" disabled={!chatInput.trim()}>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-center mt-2 text-[10px] text-on-surface-variant font-label uppercase tracking-widest">Powered by Compass AI</div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed top-1/4 -right-20 w-64 h-64 bg-primary/10 blur-[100px] pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-1/4 -left-20 w-64 h-64 bg-secondary/10 blur-[100px] pointer-events-none z-[-1]"></div>
    </div>
  );
}

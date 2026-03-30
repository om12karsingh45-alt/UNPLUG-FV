import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Wallet, ArrowRight, Bot, Send, Sparkles, RotateCcw, CalendarClock, Timer } from 'lucide-react';
import { generateInsights } from '../utils/insights';

export default function Tracker() {
  const [plan, setPlan] = useState(null);
  const [expenses, setExpenses] = useState([]);
  
  // New Expense Form State
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [description, setDescription] = useState('');

  // Budget Reset Cycle State
  const [resetDay, setResetDay] = useState(() => {
    const saved = localStorage.getItem('compass_reset_day');
    return saved ? Number(saved) : 1;
  });
  const [showResetSettings, setShowResetSettings] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([]);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem('mumbai_plan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));

    const savedExpenses = localStorage.getItem('mumbai_expenses');
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Update dynamic insights when expenses change
  useEffect(() => {
    if (!plan) return;
    const insights = generateInsights(expenses, plan);
    
    let defaultMessages = [
      { id: 'intro-1', sender: 'bot', text: 'Hi! I am your Mumbai Relocation Assistant. I sync with your budget automatically.' }
    ];

    if (insights.length > 0) {
      insights.forEach((insight, idx) => {
        defaultMessages.push({
          id: `insight-${idx}`,
          sender: 'bot',
          text: `💡 ${insight.title}: ${insight.message}`
        });
      });
    } else {
      defaultMessages.push({ 
        id: 'intro-2', 
        sender: 'bot', 
        text: 'You can tell me things like "Increase my budget by ₹2000" or "I just spent ₹300 on a train ticket".' 
      });
    }
    
    setMessages(prev => {
      const userMessages = prev.filter(m => m.sender === 'user');
      return [...defaultMessages, ...userMessages].sort((a,b) => {
        return 0; // retain order
      });
    });
  }, [expenses, plan]);

  // Auto-scroll chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const budget = plan ? Number(plan.formData.budget) : 0;
  const remaining = budget - totalSpent;
  const progressPercent = Math.min((totalSpent / budget) * 100, 100) || 0;

  // Calculate days until next reset
  const getDaysUntilReset = () => {
    const now = new Date();
    const currentDay = now.getDate();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let nextResetDate;
    if (currentDay < resetDay) {
      // Reset is later this month
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
      const effectiveDay = Math.min(resetDay, daysInMonth);
      nextResetDate = new Date(currentYear, currentMonth, effectiveDay);
    } else {
      // Reset is next month
      const nextMonth = currentMonth + 1;
      const nextYear = nextMonth > 11 ? currentYear + 1 : currentYear;
      const actualNextMonth = nextMonth > 11 ? 0 : nextMonth;
      const daysInNextMonth = new Date(nextYear, actualNextMonth + 1, 0).getDate();
      const effectiveDay = Math.min(resetDay, daysInNextMonth);
      nextResetDate = new Date(nextYear, actualNextMonth, effectiveDay);
    }
    
    const diffTime = nextResetDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilReset();

  const handleResetDayChange = (newDay) => {
    setResetDay(newDay);
    localStorage.setItem('compass_reset_day', String(newDay));
    setShowResetSettings(false);
  };

  const handleResetBudget = () => {
    setExpenses([]);
    localStorage.removeItem('mumbai_expenses');
    setConfirmReset(false);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      description,
      date: new Date().toLocaleDateString()
    };

    const newExpenses = [newExpense, ...expenses];
    setExpenses(newExpenses);
    localStorage.setItem('mumbai_expenses', JSON.stringify(newExpenses));

    setAmount('');
    setDescription('');
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newMsgId = Date.now();
    const newMessages = [...messages, { id: newMsgId, sender: 'user', text: chatInput }];
    
    setMessages(newMessages);
    setChatInput('');
    
    // Simulate bot thinking and replying
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        sender: 'bot', 
        text: "I'm still learning! Soon I'll be able to automatically execute your command. For now, I'm just a beautiful placeholder checking your insights! ✨" 
      }]);
    }, 1000);
  };

  if (!plan) {
    return (
      <div className="min-h-screen p-8 pt-32 flex flex-col items-center text-center">
        <Wallet className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-2xl font-bold text-on-surface mb-2">No active plan found!</h2>
        <p className="text-on-surface-variant mb-8 max-w-sm">You need to build a Mumbai Relocation plan before you can track expenses against it.</p>
        <Link to="/onboarding" className="purple-gradient text-on-primary-fixed font-bold px-8 py-3 rounded-full hover:shadow-[0_0_20px_rgba(186,158,255,0.3)] transition-all inline-flex items-center gap-2">
          Create Plan <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  const categoryEmoji = {
    food: '🍔', travel: '🚆', rent: '🏠', misc: '🛍️'
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-IN', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });

  return (
    <div className="p-4 sm:p-8 pt-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 w-full">
      
      {/* Left Column: AI Assistant Chatbot */}
      <div className="w-full lg:w-1/2 flex flex-col h-auto lg:h-[calc(100vh-8rem)]">
        <div className="glass-card rounded-3xl border border-outline-variant/20 shadow-xl flex flex-col h-full overflow-hidden relative">
          
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-fixed/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Chat Header */}
          <div className="p-5 sm:p-6 border-b border-outline-variant/20 bg-surface-container/30 backdrop-blur-sm flex justify-between items-center shrink-0 z-10">
            <div>
              <h3 className="text-xl font-bold text-on-surface flex items-center gap-2">
                <Bot className="text-primary w-6 h-6" /> AI Budget Assistant
              </h3>
              <p className="text-xs text-on-surface-variant mt-1 pl-8">Syncs automatically with your tracker</p>
            </div>
            <div className="flex items-center gap-2 bg-tertiary/20 text-tertiary-fixed border border-tertiary/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
              </span>
              Online
            </div>
          </div>
          
          {/* Chat Messages */}
          <div ref={chatContainerRef} className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar z-10 flex flex-col pt-8">
            {messages.map(msg => (
              <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'purple-gradient text-on-primary-fixed rounded-2xl rounded-tr-sm shadow-[0_5px_15px_rgba(186,158,255,0.1)]' 
                    : 'bg-surface-container/60 border border-outline-variant/30 backdrop-blur-md text-on-surface rounded-2xl rounded-tl-sm'
                }`}>
                  {msg.sender === 'bot' && <Sparkles className="w-4 h-4 text-secondary mb-2 inline-block mr-2"/>}
                  <span className="whitespace-pre-line font-medium">{msg.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleChatSubmit} className="p-4 sm:p-5 bg-surface-container/40 backdrop-blur-md border-t border-outline-variant/20 shrink-0 z-10">
            <div className="relative flex items-center shadow-sm rounded-full bg-surface-container-lowest border border-outline-variant/30">
              <input 
                type="text" 
                placeholder="Ask me to log an expense or increase budget..."
                className="w-full pl-6 pr-14 py-4 bg-transparent border-none rounded-full focus:ring-2 focus:ring-primary/40 text-on-surface placeholder:text-outline outline-none text-sm transition-all"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-2 p-2.5 bg-primary/20 text-primary hover:bg-primary hover:text-on-primary-fixed hover:scale-105 rounded-full transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-primary/20 disabled:hover:text-primary"
                disabled={!chatInput.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-3 text-[10px] sm:text-xs text-on-surface-variant font-label uppercase tracking-widest">
              Powered by Compass AI
            </div>
          </form>
        </div>
      </div>

      {/* Right Column: Overview and Logging */}
      <div className="w-full lg:w-1/2 space-y-6 flex flex-col">
        
        {/* Progress Card with Reset Cycle */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/20 shadow-xl relative overflow-hidden shrink-0 neon-glow-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"></div>
          
          {/* Header Row: Title + Date */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
            <h2 className="text-2xl font-bold font-headline text-on-surface">Monthly Budget</h2>
            <span className="text-[10px] font-bold font-label uppercase tracking-widest text-on-surface-variant bg-surface-container-highest border border-outline-variant/20 px-3 py-1.5 rounded-lg self-start">
              {formattedDate}
            </span>
          </div>

          {/* Reset Cycle Info Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-3 py-2 rounded-xl text-xs font-bold">
              <Timer className="w-4 h-4" />
              <span>{daysLeft} day{daysLeft !== 1 ? 's' : ''} until reset</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant px-3 py-2 rounded-xl text-xs font-bold">
              <CalendarClock className="w-4 h-4" />
              <span>Resets on day {resetDay} of each month</span>
            </div>
          </div>
          
          <div className="flex justify-between items-end mb-2">
            <div>
              <div className="text-xs font-bold font-label uppercase text-on-surface-variant mb-1 tracking-wider">Spent</div>
              <div className="text-3xl font-extrabold text-on-surface">₹{totalSpent.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold font-label uppercase text-on-surface-variant mb-1 tracking-wider">Remaining</div>
              <div className={`text-xl font-bold ${remaining < 0 ? 'text-error' : 'text-tertiary'}`}>
                ₹{remaining.toLocaleString()}
              </div>
            </div>
          </div>
          
          <div className="h-3 bg-surface-container-highest rounded-full overflow-hidden mt-4 relative border border-outline-variant/20">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                progressPercent > 90 ? 'bg-gradient-to-r from-error to-error-dim' : progressPercent > 70 ? 'bg-gradient-to-r from-secondary to-secondary-dim' : 'purple-gradient'
              }`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-on-surface-variant mt-3 uppercase tracking-wider">
            <span>₹0</span>
            <span>Target: ₹{budget.toLocaleString()}</span>
          </div>

          {/* Reset Actions */}
          <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-outline-variant/20">
            <button 
              onClick={() => setShowResetSettings(!showResetSettings)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant hover:text-primary hover:border-primary/30 transition-all text-xs font-bold uppercase tracking-wider"
            >
              <CalendarClock className="w-4 h-4" /> Set Reset Day
            </button>
            <button 
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-error/10 border border-error/20 text-error hover:bg-error/20 transition-all text-xs font-bold uppercase tracking-wider"
            >
              <RotateCcw className="w-4 h-4" /> Reset Budget
            </button>
          </div>

          {/* Reset Day Picker (conditionally shown) */}
          {showResetSettings && (
            <div className="mt-4 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-xs font-bold font-label uppercase tracking-widest text-on-surface-variant mb-3">
                Budget resets on which day of the month?
              </label>
              <div className="flex flex-wrap gap-2">
                {[1, 5, 10, 15, 20, 25, 28].map(day => (
                  <button
                    key={day}
                    onClick={() => handleResetDayChange(day)}
                    className={`w-12 h-10 rounded-xl text-sm font-bold transition-all duration-200 ${
                      resetDay === day 
                        ? 'purple-gradient text-on-primary-fixed shadow-[0_0_15px_rgba(186,158,255,0.3)]' 
                        : 'bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="1"
                max="28"
                value={resetDay}
                onChange={e => {
                  const val = Math.max(1, Math.min(28, Number(e.target.value)));
                  handleResetDayChange(val);
                }}
                className="mt-3 w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant/20 rounded-xl text-on-surface text-sm focus:ring-2 focus:ring-primary/40 outline-none placeholder:text-outline/50"
                placeholder="Or type a custom day (1-28)"
              />
            </div>
          )}

          {/* Confirm Reset Modal */}
          {confirmReset && (
            <div className="mt-4 p-5 rounded-2xl bg-error/5 border border-error/30 animate-in fade-in slide-in-from-top-2 duration-300">
              <p className="text-sm font-bold text-error mb-1">Are you sure?</p>
              <p className="text-xs text-on-surface-variant mb-4">This will clear all logged expenses for this cycle. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button 
                  onClick={handleResetBudget}
                  className="flex-1 py-2.5 rounded-xl bg-error text-white font-bold text-xs uppercase tracking-wider hover:bg-error-dim transition-colors"
                >
                  Yes, Reset
                </button>
                <button 
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2.5 rounded-xl bg-surface-container-highest border border-outline-variant/20 text-on-surface-variant font-bold text-xs uppercase tracking-wider hover:text-on-surface transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Add Expense Form */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/20 shadow-xl relative overflow-hidden shrink-0">
          <h3 className="text-xl font-bold font-headline text-on-surface mb-6 flex items-center gap-2">
            <IndianRupee className="text-secondary" /> Log Expense
          </h3>
          
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs font-semibold font-label text-on-surface-variant tracking-wider uppercase mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline font-bold">₹</span>
                  <input 
                    type="number" 
                    required min="1"
                    className="w-full pl-8 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface outline-none transition-all placeholder:text-outline/50"
                    value={amount} onChange={e => setAmount(e.target.value)} 
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-semibold font-label text-on-surface-variant tracking-wider uppercase mb-2">Category</label>
                <select 
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface outline-none appearance-none transition-all"
                  value={category} onChange={e => setCategory(e.target.value)}
                >
                  <option value="food">🍔 Food</option>
                  <option value="travel">🚆 Travel</option>
                  <option value="rent">🏠 Rent/Housing</option>
                  <option value="misc">🛍️ Misc</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold font-label text-on-surface-variant tracking-wider uppercase mb-2">Description (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. Train ticket, Groceries"
                className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-primary/40 text-on-surface outline-none transition-all placeholder:text-outline/50"
                value={description} onChange={e => setDescription(e.target.value)} 
              />
            </div>
            <button type="submit" className="w-full purple-gradient text-on-primary-fixed py-4 rounded-xl font-bold uppercase tracking-wide hover:shadow-[0_5px_20px_rgba(186,158,255,0.3)] active:scale-[0.98] transition-all duration-300">
              Add Expense
            </button>
          </form>
        </div>

        {/* Transaction History */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/20 shadow-xl relative overflow-hidden flex-1 min-h-[250px]">
          <h3 className="text-xl font-bold font-headline text-on-surface mb-6 flex items-center justify-between">
            Recent Expenses
            <span className="text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">{expenses.length} logs</span>
          </h3>
          
          {expenses.length === 0 ? (
            <div className="text-center text-on-surface-variant py-6 text-sm font-medium">
              No expenses logged yet this month.
            </div>
          ) : (
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {expenses.map(exp => (
                <div key={exp.id} className="flex justify-between items-center p-4 rounded-2xl bg-surface-container/50 hover:bg-surface-container border border-outline-variant/10 hover:border-outline-variant/30 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl bg-surface-container-lowest w-12 h-12 flex items-center justify-center rounded-xl shadow-sm border border-outline-variant/20">
                      {categoryEmoji[exp.category]}
                    </div>
                    <div>
                      <div className="font-bold text-on-surface capitalize text-sm">{exp.category}</div>
                      <div className="text-xs text-on-surface-variant mt-0.5">{exp.description || 'No description'} · {exp.date}</div>
                    </div>
                  </div>
                  <div className="font-extrabold text-on-surface">
                    -₹{exp.amount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}

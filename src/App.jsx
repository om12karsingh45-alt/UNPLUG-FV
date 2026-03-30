import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Onboarding from './pages/Onboarding';
import Recommendations from './pages/Recommendations';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Tracker from './pages/Tracker';
import Admin from './pages/Admin';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import EditPlan from './pages/EditPlan';
import { LayoutDashboard, MapPin } from 'lucide-react';

function TopNav() {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  
  // Hide TopNav on pages that have their own specialized headers
  const hiddenRoutes = ['/', '/login', '/signup', '/dashboard'];
  if (hiddenRoutes.includes(location.pathname) || location.pathname.startsWith('/edit-plan')) return null;

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0B0E14]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(186,158,255,0.05)]">
      <div className="bg-gradient-to-b from-[#10131A] to-transparent h-2 bg-opacity-0"></div>
      <nav className="flex justify-between items-center w-full px-8 py-4 max-w-full font-headline tracking-tight antialiased">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer active:scale-95 duration-200">
          <div className="text-2xl font-black tracking-tighter text-[#BA9EFF] drop-shadow-[0_0_15px_rgba(186,158,255,0.4)] font-headline">
              COMPASS
          </div>
        </Link>
        <div className="flex items-center gap-4">
          {currentUser && (
            <>
              <Link to="/onboarding" className="p-2 rounded-full bg-surface-container border border-outline-variant/30 text-primary hover:scale-110 transition-transform cursor-pointer" title="New Plan">
                <MapPin className="w-5 h-5" />
              </Link>
              <Link to="/tracker" className="p-2 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-on-surface hover:scale-110 transition-transform cursor-pointer" title="Budget Tracker">
                <LayoutDashboard className="w-5 h-5" />
              </Link>
            </>
          )}
          
          {currentUser ? (
            <div className="bg-surface-container backdrop-blur-md shadow-sm border border-outline-variant/30 rounded-full flex items-center pl-4 pr-2 py-2 gap-3">
              <span className="text-sm font-bold text-on-surface">{currentUser.displayName || currentUser.email}</span>
              <button onClick={logout} className="text-xs bg-surface-bright px-3 py-1 rounded-full font-semibold hover:bg-surface-variant transition-colors text-on-surface">Logout</button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="px-5 py-2 rounded-full font-bold font-headline text-[#A9ABB3] hover:text-white transition-colors">
                Log In
              </Link>
              <Link to="/signup" className="bg-[#BA9EFF] text-[#2c006e] px-6 py-2 rounded-full font-bold font-headline active:scale-95 transition-transform hover:shadow-[0_0_15px_rgba(186,158,255,0.4)]">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

function AppContent() {
  return (
    <div className="relative z-10 min-h-screen flex flex-col w-full">
      <TopNav />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/edit-plan/:category" element={<EditPlan />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="dark min-h-screen font-body selection:bg-primary/30">
          <div className="relative bg-[#0b0e14] text-on-surface min-h-screen transition-colors duration-500 flex flex-col pt-16">
            
            {/* Global Animated Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <div className="absolute inset-0 neon-glow-bg z-20"></div>
            </div>

            {/* Content Foreground */}
            <AppContent />
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

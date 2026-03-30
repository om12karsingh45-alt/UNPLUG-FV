import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertCircle } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      const savedPlan = localStorage.getItem('mumbai_plan');
      if (savedPlan) {
        navigate('/dashboard'); 
      } else {
        navigate('/onboarding');
      }
    } catch (err) {
      setError('Failed to log in: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background text-on-surface font-body min-h-screen relative overflow-x-hidden flex flex-col w-full fixed inset-0 z-[60] overflow-y-auto">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 bg-[#0b0e14]">
        <img alt="Cinematic night cityscape with vibrant purple and blue city lights blurred in the distance" className="w-full h-full object-cover filter blur-sm brightness-[0.2]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAohFS6KunYsY4xH2ZKz8qHTqQZJI-_BgCXqq87MkYqcENSzBbbLw1R7QSGCPF4LngUtj3yf0318iK8HVFii4YYaK7I9CigZOLnYzDfBbPVPJf4LYQZ6WAQ1yjceS8c2RDH3i30pcQTUGeaL7kLMeseMH-aKXZayaQArqnNtg6FgFx1U2LvYKnWQu4gXBguuJKB6SuvPNwLChclxREldiKxVzfLFpPV6uZZihTAkFUgaI77E7onKZN_SAoEPqYLp_ACHilEYy2bW1s" />
        <div className="absolute inset-0 radial-leak-purple"></div>
        <div className="absolute inset-0 radial-leak-pink"></div>
      </div>
      
      {/* Header / Nav Shell */}
      <header className="absolute top-0 w-full z-50 flex items-center justify-between px-8 py-6 bg-transparent">
        <div className="text-2xl font-black tracking-tighter text-[#BA9EFF] drop-shadow-[0_0_15px_rgba(186,158,255,0.4)] font-headline">
            COMPASS
        </div>
        <Link to="/" className="text-on-surface-variant font-label text-[0.75rem] uppercase tracking-[0.05em] hover:text-primary transition-colors">
            Back to Site
        </Link>
      </header>

      {/* Main Content Canvas */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 py-20 w-full">
        <div className="w-full max-w-[480px] glass-morphism neon-glow-border rounded-xl p-8 md:p-12 relative z-20 bg-[#161a21]/80 backdrop-blur-xl">
          {/* Branding & Title */}
          <div className="mb-8 text-center md:text-left">
            <span className="text-secondary font-label text-[0.75rem] uppercase tracking-[0.1em] mb-2 block font-medium">
                Welcome back
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold font-headline tracking-tight text-on-surface">
                Sign in to your <span className="text-primary">dashboard</span>
            </h1>
          </div>

          {error && (
            <div className="bg-error/10 text-error p-4 rounded-xl mb-6 flex items-center gap-2 text-sm font-bold border border-error/20">
              <AlertCircle className="w-5 h-5 shrink-0" /> {error}
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-on-surface-variant font-label text-[0.75rem] uppercase tracking-[0.05em] ml-1">
                  Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-on-surface-variant group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]" data-icon="mail">mail</span>
                </div>
                <input 
                  className="w-full bg-surface-container-lowest border-0 rounded-[12px] py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                  placeholder="student@university.edu" 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-on-surface-variant font-label text-[0.75rem] uppercase tracking-[0.05em] ml-1">
                  Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-on-surface-variant group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]" data-icon="lock">lock</span>
                </div>
                <input 
                  className="w-full bg-surface-container-lowest border-0 rounded-[12px] py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                  placeholder="••••••••" 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer group">
                <input className="w-4 h-4 rounded border-outline-variant bg-surface-container-lowest text-primary focus:ring-primary/20 transition-all" type="checkbox" />
                <span className="ml-2 text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Remember me</span>
              </label>
              <a className="text-sm text-primary hover:text-secondary transition-colors font-medium" href="#">Forgot password?</a>
            </div>

            {/* Sign In Button */}
            <button 
              disabled={loading}
              className="w-full purple-gradient text-on-primary-fixed font-bold py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(186,158,255,0.2)] hover:shadow-[0_10px_40px_rgba(186,158,255,0.3)] transform hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100" 
              type="submit"
            >
                {loading ? 'Signing In...' : 'Sign In'}
                <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-outline-variant/30"></div>
              <span className="flex-shrink mx-4 text-on-surface-variant font-label text-[0.7rem] uppercase tracking-widest">Or continue with</span>
              <div className="flex-grow border-t border-outline-variant/30"></div>
            </div>

            {/* Social Login */}
            <button className="w-full bg-surface-container-highest/40 hover:bg-surface-container-highest/60 border border-outline-variant/20 py-4 rounded-full flex items-center justify-center gap-3 text-on-surface transition-all" type="button">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M12 5.04c1.94 0 3.51.68 4.75 1.83l3.48-3.48C18.21 1.39 15.38 0 12 0 7.31 0 3.25 2.69 1.19 6.63l4.09 3.17C6.21 7.13 8.9 5.04 12 5.04z" fill="#EA4335" />
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31l3.43 2.66c2.01-1.85 3.17-4.57 3.17-7.98z" fill="#FBBC05" />
                <path d="M12 23c3.11 0 5.71-1.03 7.62-2.78l-3.43-2.66c-1.06.71-2.42 1.13-3.83 1.13-2.97 0-5.48-2-6.38-4.69l-4.24 3.29C3.69 20.8 7.54 23 12 23z" fill="#4285F4" />
                <path d="M5.62 14c-.23-.69-.37-1.42-.37-2.18s.14-1.49.37-2.18L1.53 6.47C.55 8.48 0 10.18 0 12s.55 3.52 1.53 5.53L5.62 14z" fill="#34A853" />
              </svg>
              <span className="font-medium">Sign in with Google</span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-on-surface-variant text-sm">
                Don't have an account? 
                <Link className="text-secondary font-bold hover:underline ml-1" to="/signup">Sign Up</Link>
            </p>
          </div>
        </div>
      </main>

      {/* Footer Shell */}
      <footer className="relative z-10 w-full py-8 flex flex-col md:flex-row justify-between items-center px-12 gap-4 bg-transparent mt-auto">
        <div className="text-[#BA9EFF] font-bold font-headline tracking-tighter uppercase text-[0.75rem]">
            © {new Date().getFullYear()} COMPASS URBAN LIVING. ALL RIGHTS RESERVED.
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="font-['Inter'] text-[0.75rem] uppercase tracking-[0.05em] text-[#A9ABB3] hover:text-[#8FF5FF] transition-all" href="#">Privacy Policy</a>
          <a className="font-['Inter'] text-[0.75rem] uppercase tracking-[0.05em] text-[#A9ABB3] hover:text-[#8FF5FF] transition-all" href="#">Terms of Service</a>
          <a className="font-['Inter'] text-[0.75rem] uppercase tracking-[0.05em] text-[#A9ABB3] hover:text-[#8FF5FF] transition-all" href="#">Support</a>
        </div>
      </footer>

      {/* Aesthetic Decorative Elements */}
      <div className="fixed top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-1/4 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </div>
  );
}

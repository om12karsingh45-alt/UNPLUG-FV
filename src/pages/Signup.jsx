import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertCircle } from 'lucide-react';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!agreed) {
        return setError("Please agree to the Terms and Conditions.");
    }
    try {
      setError('');
      setLoading(true);
      await signup(email, password, name);
      navigate('/onboarding');
    } catch (err) {
      setError('Failed to create an account: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 min-h-screen relative overflow-x-hidden flex flex-col w-full fixed inset-0 z-[60] overflow-y-auto">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0B0E14]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(186,158,255,0.05)]">
        <div className="bg-gradient-to-b from-[#10131A] to-transparent h-2 bg-opacity-0"></div>
        <nav className="flex justify-between items-center w-full px-8 py-4 max-w-full font-['Plus_Jakarta_Sans'] tracking-tight antialiased">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer active:scale-95 duration-200">
            <div className="text-2xl font-black tracking-tighter text-[#BA9EFF] drop-shadow-[0_0_15px_rgba(186,158,255,0.4)] font-headline">
                COMPASS
            </div>
          </Link>
          <div className="flex items-center gap-8">
            <Link className="text-[#A9ABB3] font-medium hover:text-[#FF6B9B] hover:drop-shadow-[0_0_10px_rgba(255,107,155,0.4)] transition-all duration-300 active:scale-95" to="/login">Sign In</Link>
          </div>
        </nav>
      </header>

      {/* Main Content Canvas */}
      <main className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-12 overflow-hidden">
        {/* Cinematic Background Image with Overlays */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background z-10"></div>
          <div className="absolute inset-0 neon-glow-bg z-20"></div>
          <img alt="Cinematic night city view" className="w-full h-full object-cover grayscale-[20%] contrast-[110%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo7CNcv7VRwX8eDK85lfmvJoBMRXzRFvqMzQ4ReUDg_20EdVHyqts4Mm_gNCR-VMPpmZ64kipZBtYM7hUFytXVoYpMpa1g6M7lXMtMULnqL2JEoWTl2Yr6bPOvwOSkfqqeZqB7EkHOUjvss3RFBiUSdLrVoSTOn2HNAHmT-gPvmj05qDRC4CUb9fGqIfAnVvgidzniizXiJ6SK8LicY3ZK8y9aeJWXGok02GiQlk-IF9oC017HznnZa1speTWzEFLEQ_4FQ9lbleI" />
        </div>

        {/* Sign-Up Card */}
        <div className="relative w-full max-w-lg px-6">
          <div className="bg-surface-container/40 backdrop-blur-2xl p-8 md:p-12 rounded-lg border border-outline-variant/20 shadow-2xl relative overflow-hidden group">
            {/* Subtle internal glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-700"></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="mb-8">
                <span className="font-label text-secondary text-[0.75rem] uppercase tracking-[0.2em] font-bold mb-2 block">JOIN THE COMMUNITY</span>
                <h1 className="font-headline text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">Create your account</h1>
              </div>

              {error && (
                <div className="bg-error/10 text-error p-4 rounded-xl mb-6 flex items-center gap-2 text-sm font-bold border border-error/20">
                  <AlertCircle className="w-5 h-5 shrink-0" /> {error}
                </div>
              )}

              {/* Form */}
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-on-surface-variant font-label text-xs tracking-wider uppercase ml-1">Full Name</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" data-icon="person">person</span>
                    <input 
                      className="w-full bg-surface-container-lowest border-none rounded-md py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300" 
                      placeholder="Alex Sterling" 
                      type="text" 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-on-surface-variant font-label text-xs tracking-wider uppercase ml-1">Email Address</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" data-icon="mail">mail</span>
                    <input 
                      className="w-full bg-surface-container-lowest border-none rounded-md py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300" 
                      placeholder="name@example.com" 
                      type="email" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="text-on-surface-variant font-label text-xs tracking-wider uppercase ml-1">Create Password</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" data-icon="lock">lock</span>
                    <input 
                      className="w-full bg-surface-container-lowest border-none rounded-md py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300" 
                      placeholder="••••••••••••" 
                      type="password" 
                      minLength="6"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Agreements */}
                <div className="flex items-start gap-3 py-2">
                  <div className="flex items-center h-5">
                    <input 
                      className="w-5 h-5 rounded border-outline-variant bg-surface-container-lowest text-primary focus:ring-primary/30 cursor-pointer" 
                      id="terms" 
                      type="checkbox" 
                      checked={agreed}
                      onChange={e => setAgreed(e.target.checked)}
                    />
                  </div>
                  <label className="text-sm text-on-surface-variant leading-tight cursor-pointer" htmlFor="terms">
                      I agree to the <a className="text-primary hover:text-primary-fixed transition-colors" href="#">Terms and Conditions</a> and the <a className="text-primary hover:text-primary-fixed transition-colors" href="#">Privacy Policy</a>.
                  </label>
                </div>

                {/* Primary Button */}
                <button 
                  disabled={loading || !agreed}
                  className="w-full bg-gradient-to-r from-primary to-primary-dim text-on-primary-container font-bold py-4 rounded-full shadow-[0_10px_30px_rgba(186,158,255,0.3)] hover:shadow-[0_15px_40px_rgba(186,158,255,0.4)] active:scale-[0.98] transition-all duration-300 tracking-wide uppercase disabled:opacity-50 disabled:active:scale-100 disabled:hover:shadow-none" 
                  type="submit"
                >
                    {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
                </button>
              </form>

              {/* Alternative Auth */}
              <div className="mt-8">
                <div className="relative flex items-center justify-center mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-outline-variant/30"></div>
                  </div>
                  <span className="relative bg-transparent px-4 text-xs font-label text-on-surface-variant tracking-[0.2em] uppercase">OR SIGN UP WITH</span>
                </div>
                <button className="w-full flex items-center justify-center gap-3 bg-surface-variant/40 hover:bg-surface-variant/60 border border-outline-variant/20 py-4 rounded-full transition-all duration-300 group">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span className="text-sm font-semibold text-on-surface">Sign up with Google</span>
                </button>
              </div>

              {/* Footer Link */}
              <div className="mt-8 text-center">
                <p className="text-on-surface-variant text-sm">
                    Already have an account? 
                    <Link className="text-secondary font-bold hover:underline transition-all ml-1" to="/login">Sign In</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Ornamentation */}
      <div className="fixed bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-50"></div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary/30 selection:text-primary">
      {/* TopAppBar */}
      <header className="bg-[#0B0E14]/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0_0_20px_rgba(186,158,255,0.08)]">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer active:scale-95 duration-200">
            <div className="text-2xl font-black tracking-tighter text-[#BA9EFF] drop-shadow-[0_0_15px_rgba(186,158,255,0.4)] font-headline">
                COMPASS
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-[#BA9EFF] font-bold font-['Plus_Jakarta_Sans'] hover:text-[#FF6B9B] transition-colors duration-300" href="#">Home</a>
            <a className="text-[#A9ABB3] font-['Plus_Jakarta_Sans'] hover:text-[#FF6B9B] transition-colors duration-300" href="#">Stays</a>
            <a className="text-[#A9ABB3] font-['Plus_Jakarta_Sans'] hover:text-[#FF6B9B] transition-colors duration-300" href="#">Services</a>
            <a className="text-[#A9ABB3] font-['Plus_Jakarta_Sans'] hover:text-[#FF6B9B] transition-colors duration-300" href="#">Community</a>
          </nav>
          <Link to="/login" className="bg-[#BA9EFF] text-[#2c006e] px-6 py-2 rounded-full font-bold font-['Plus_Jakarta_Sans'] active:scale-95 transition-transform hover:shadow-[0_0_15px_rgba(186,158,255,0.4)]">
              Sign In
          </Link>
        </div>
      </header>
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[795px] flex flex-col items-center justify-center px-6 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-surface to-surface"></div>
          <div className="absolute inset-0 -z-20 opacity-40 mix-blend-overlay">
            <img className="w-full h-full object-cover" data-alt="cinematic wide angle shot of Mumbai Marine Drive at night with glowing city lights and hazy neon atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFF20ILZlwkjk11hdRWnlxemnyOW6QWjL3bBI21S_Hog2WzzyFa4QgPE8AJIQJOUDiycTEjz1IhsUR08ozPlEDuCQJuYHU55ws1TrlEAXqVpQxWbli_apF_uZA2ZSiP1H86VNkj5bLBa6l66FQqG7h2OSDZlhp3ZdzDEEb7y2er0fxXil9WF9gl0GIEZNh6xIDXriTOxtwtbnk_jOp3Ik1NcxUXYSbs_9YAreCdOCokOnI8cYY6U1955S2d_SSs8SKPx9snZsoB8Y" alt="" />
          </div>
          <div className="text-center max-w-4xl space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest border border-outline-variant/30 text-primary-fixed font-label text-xs tracking-[0.1em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              Your Mumbai Relocation Partner
            </div>
            <h1 className="font-headline font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-tight">
                Settle in <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Mumbai</span> <br/> Without the Stress
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto font-body">
                Navigating Mumbai’s chaos shouldn't be your first lesson. We find your home, fix your meals, and track your spend.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-primary to-primary-dim text-on-primary-container rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(186,158,255,0.3)] flex justify-center items-center transition-all">
                  Get Started
              </Link>
              <Link to="/onboarding" className="w-full sm:w-auto flex items-center justify-center px-10 py-4 bg-surface-container-highest/50 backdrop-blur-md border border-outline-variant/30 text-on-surface rounded-full font-bold text-lg hover:bg-surface-container-high transition-all">
                  Try Demo
              </Link>
            </div>
          </div>
          
          {/* Quick Search Bar */}
          <div className="mt-20 w-full max-w-5xl glass-card rounded-2xl p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center shadow-2xl">
            {/* Step 1 */}
            <div className="flex items-center gap-4 px-4 md:border-r border-outline-variant/10 last:border-0">
              <div className="w-14 h-14 flex-shrink-0 bg-surface-container-highest/50 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl" data-icon="school">school</span>
              </div>
              <div className="flex flex-col">
                <span className="text-outline font-headline font-bold text-xs uppercase tracking-widest mb-1">Step 1</span>
                <span className="text-on-surface font-headline font-extrabold text-sm md:text-base uppercase tracking-tight whitespace-nowrap">Select your college</span>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex items-center gap-4 px-4 md:border-r border-outline-variant/10 last:border-0">
              <div className="w-14 h-14 flex-shrink-0 bg-surface-container-highest/50 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-2xl" data-icon="account_balance_wallet">account_balance_wallet</span>
              </div>
              <div className="flex flex-col">
                <span className="text-outline font-headline font-bold text-xs uppercase tracking-widest mb-1">Step 2</span>
                <span className="text-on-surface font-headline font-extrabold text-sm md:text-base uppercase tracking-tight whitespace-nowrap">Monthly Budget</span>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex items-center gap-4 px-4 last:border-0 cursor-pointer group">
              <div className="w-14 h-14 flex-shrink-0 bg-surface-container-highest/50 group-hover:bg-primary/20 transition-colors rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-2xl" data-icon="search">search</span>
              </div>
              <div className="flex flex-col">
                <span className="text-outline font-headline font-bold text-xs uppercase tracking-widest mb-1">Step 3</span>
                <span className="text-on-surface font-headline font-extrabold text-sm md:text-base uppercase tracking-tight whitespace-nowrap">Find your options</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-headline font-bold text-3xl md:text-5xl tracking-tight text-on-surface">Premium Services for <br/> <span className="text-secondary">Next-Gen Students</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1000">
            {/* Card 1: Verified Stays */}
            <div className="md:col-span-1 glass-card p-8 flex flex-col justify-between group cursor-pointer hover:border-primary/50 transition-all duration-500 neon-glow-primary tilt-card preserve-3d">
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-3xl" data-icon="verified_user" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors" data-icon="north_east">north_east</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline mb-2">Verified Stays</h3>
                <p className="text-on-surface-variant">No brokerage. No fake photos. Only premium PGs and student apartments vetted by our team.</p>
              </div>
            </div>

            {/* Card 2: Meal Plans */}
            <div className="md:col-span-1 bg-surface-container-high border border-outline-variant/10 p-8 flex flex-col justify-between group cursor-pointer hover:border-secondary/50 transition-all duration-500 neon-glow-secondary tilt-card preserve-3d">
              <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary text-3xl" data-icon="restaurant" style={{fontVariationSettings: "'FILL' 1"}}>restaurant</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-headline mb-2">Meal Plans</h3>
                <p className="text-on-surface-variant text-sm">Hygienic dabba services curated for student palettes.</p>
              </div>
            </div>

            {/* Card 3: Cost Calculator */}
            <div className="md:col-span-1 glass-card p-8 flex flex-col justify-between border-tertiary/20 cursor-pointer hover:border-tertiary/50 transition-all duration-500 neon-glow-tertiary tilt-card preserve-3d">
              <div className="flex flex-col gap-6">
                <div className="w-14 h-14 bg-tertiary/20 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="calculate" style={{fontVariationSettings: "'FILL' 1"}}>calculate</span>
                </div>
                <h3 className="text-2xl font-bold font-headline">Living Cost Calculator</h3>
                <p className="text-on-surface-variant">Estimate your total monthly spend across different Mumbai neighborhoods in seconds.</p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary w-3/4"></div>
                </div>
                <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/2"></div>
                </div>
              </div>
            </div>

            {/* Card 4: Budget Tracker */}
            <div className="md:col-span-1 glass-card p-8 flex flex-col justify-between gap-6 group cursor-pointer hover:border-primary-dim/50 transition-all duration-500 neon-glow-primary tilt-card preserve-3d">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center border border-outline-variant/20 relative">
                <span className="material-symbols-outlined text-3xl text-on-surface group-hover:scale-110 transition-transform" data-icon="monitoring">monitoring</span>
                <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-secondary text-on-secondary text-[10px] font-bold rounded-full">LIVE</div>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline mb-2">Smart Budget Tracker</h3>
                <p className="text-on-surface-variant">Keep track of rent, travel, and food expenses with automated alerts for overspending.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Preview Section */}
        <section className="py-32 bg-surface-container-low/30 relative">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm">CONTROL CENTER</div>
              <h2 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight">Your entire move, <span className="text-primary-dim">one dashboard.</span></h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                  Say goodbye to messy WhatsApp groups and lost receipts. Manage documents, pay rent, and schedule move-ins directly from your Compass portal.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary" data-icon="check_circle">check_circle</span>
                  <span className="font-medium">Digital lease signing &amp; storage</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary" data-icon="check_circle">check_circle</span>
                  <span className="font-medium">One-click utility activation</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-tertiary" data-icon="check_circle">check_circle</span>
                  <span className="font-medium">24/7 Concierge support</span>
                </li>
              </ul>
            </div>
            {/* Mockup Dashboard */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-3xl group-hover:opacity-40 transition-opacity"></div>
              <div className="relative glass-card rounded-2xl overflow-hidden border-outline-variant/30 shadow-2xl">
                <div className="bg-surface-container-highest px-6 py-4 flex items-center justify-between border-b border-outline-variant/20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-error"></div>
                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                    <div className="w-3 h-3 rounded-full bg-tertiary"></div>
                  </div>
                  <div className="bg-surface-container-lowest px-4 py-1 rounded-full text-xs text-on-surface-variant">compass.app/dashboard/mumbai</div>
                </div>
                <div className="p-8 space-y-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-on-surface-variant text-sm">Welcome back,</p>
                      <p className="text-2xl font-bold">Ishan Malhotra</p>
                    </div>
                    <div className="text-right">
                      <p className="text-on-surface-variant text-sm">Relocation Progress</p>
                      <p className="text-xl font-bold text-secondary">85% Complete</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container rounded-xl p-4 border border-outline-variant/10">
                      <p className="text-xs text-on-surface-variant mb-1 uppercase">Stay Status</p>
                      <p className="font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        Bandra PG-4
                      </p>
                    </div>
                    <div className="bg-surface-container rounded-xl p-4 border border-outline-variant/10">
                      <p className="text-xs text-on-surface-variant mb-1 uppercase">Next Meal</p>
                      <p className="font-bold flex items-center gap-2 text-tertiary">
                        <span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span>
                        12:30 PM
                      </p>
                    </div>
                  </div>
                  <div className="h-32 bg-surface-container-highest rounded-xl border border-dashed border-outline-variant/30 flex items-center justify-center">
                    <img className="w-full h-full object-cover opacity-20 absolute rounded-xl" data-alt="abstract tech visualization of a user dashboard with charts and interface elements in dark neon theme" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKzZJb4UjMu2G4Spyn4FhL0KcwF0ooO1WPl1MJnjrbPo0VnHP9L04zZrM25myMQ3gWCVUpQnVMPxXH-mXFS4eAL1vQUhSx-xtUJ9GmzZk-kGmU1G_r_QFlae5IItVZyH62PCQQAThjCvr4TBuTMLAhZkws4UQe7DvaEf8AX85jKIIw6F07ubVJFBSeL_MxN7mXi81AwAiMVS-xL7v_Zq-e4FDelUO2dZ3akxvYVy4p-j7F3ROLNzYVixR2c7sbAgzruRU9xkX6tRo" alt="" />
                    <div className="relative flex flex-col items-center">
                      <span className="material-symbols-outlined text-4xl text-outline mb-2" data-icon="cloud_upload">cloud_upload</span>
                      <p className="text-sm font-bold text-outline">Upload KYC Documents</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-32 px-6 max-w-5xl mx-auto text-center">
          <div className="space-y-6">
            <span className="font-label text-secondary tracking-widest uppercase font-bold">Why Choose Compass</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
                Designed to bridge the gap between academic dreams and urban reality.
            </h2>
            <p className="text-on-surface-variant text-xl leading-relaxed max-w-3xl mx-auto">
                Mumbai is a city of dreams, but finding a place to sleep shouldn't be a nightmare. We built Compass because we were students once, lost in the city's sprawl. Now, we use data and design to make your transition seamless.
            </p>
            <div className="pt-8 flex flex-wrap justify-center gap-12 grayscale opacity-50 contrast-125">
              <div className="text-2xl font-black italic">IIT Bombay</div>
              <div className="text-2xl font-black italic">TISS</div>
              <div className="text-2xl font-black italic">St. Xaviers</div>
              <div className="text-2xl font-black italic">NMIMS</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0E14] w-full border-t border-[#22262F]/30">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 gap-6 w-full max-w-7xl mx-auto">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-bold text-[#BA9EFF] font-['Plus_Jakarta_Sans']">Compass Relocation</span>
            <p className="text-[#A9ABB3] font-['Inter'] text-sm tracking-wide">© {new Date().getFullYear()} Compass Relocation. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-[#A9ABB3] font-['Inter'] text-sm tracking-wide hover:text-[#8FF5FF] transition-all opacity-80 hover:opacity-100" href="#">About Us</a>
            <a className="text-[#A9ABB3] font-['Inter'] text-sm tracking-wide hover:text-[#8FF5FF] transition-all opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
            <a className="text-[#A9ABB3] font-['Inter'] text-sm tracking-wide hover:text-[#8FF5FF] transition-all opacity-80 hover:opacity-100" href="#">Terms</a>
            <a className="text-[#A9ABB3] font-['Inter'] text-sm tracking-wide hover:text-[#8FF5FF] transition-all opacity-80 hover:opacity-100" href="#">Contact</a>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-[#22262F] flex items-center justify-center hover:border-[#BA9EFF] cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-sm" data-icon="share">share</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-[#22262F] flex items-center justify-center hover:border-[#BA9EFF] cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-sm" data-icon="mail">mail</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, IndianRupee, Home, Utensils, Train,
  ChevronRight, ChevronLeft, Sparkles, CheckCircle, AlertCircle, Search, GraduationCap
} from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS, TRAVEL_MODES } from '../data/mumbai_dummy_data';

const MUMBAI_COLLEGES = [
  "St. Xavier's College Mumbai",
  "Jai Hind College",
  "Mithibai College",
  "HR College of Commerce and Economics",
  "KC College",
  "Wilson College",
  "Ramnarain Ruia College",
  "Indian Institute of Technology Bombay",
  "Veermata Jijabai Technological Institute",
  "Sardar Patel College of Engineering",
  "KJ Somaiya College of Engineering",
  "Thadomal Shahani Engineering College",
  "Dwarkadas J. Sanghvi College of Engineering",
  "Indian Institute of Management Mumbai",
  "SP Jain Institute of Management and Research",
  "Jamnalal Bajaj Institute of Management Studies",
  "NMIMS University",
  "Institute of Chemical Technology",
  "Tata Institute of Social Sciences",
  "University of Mumbai",
  "Grant Medical College",
  "Seth GS Medical College",
  "Lokmanya Tilak Municipal Medical College",
  "Government Law College Mumbai",
  "Sir JJ School of Art",
  "Fr. Conceicao Rodrigues College of Engineering"
];

const STEPS = [
  { id: 1, title: 'Basics', icon: <MapPin className="w-5 h-5" /> },
  { id: 2, title: 'Housing', icon: <Home className="w-5 h-5" /> },
  { id: 3, title: 'Food', icon: <Utensils className="w-5 h-5" /> },
  { id: 4, title: 'Travel', icon: <Train className="w-5 h-5" /> }
];

export default function Onboarding() {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(() => {
    return (location.state?.collegeLocation && location.state?.budget) ? 2 : 1;
  });
  const [formData, setFormData] = useState({
    college: location.state?.college || '',
    customCollegeName: '',
    customCollegeAddress: '',
    budget: location.state?.budget || '',
    accommodation: '',
    food: '',
    travel: ''
  });
  const [collegeSearch, setCollegeSearch] = useState('');
  const [showCollegeList, setShowCollegeList] = useState(false);

  const filteredColleges = useMemo(() => {
    if (!collegeSearch.trim()) return MUMBAI_COLLEGES;
    const q = collegeSearch.toLowerCase();
    return MUMBAI_COLLEGES.filter(c => c.toLowerCase().includes(q));
  }, [collegeSearch]);
  const [error, setError] = useState('');

  const nextStep = () => {
    setError('');
    
    if (step === 1 && (!formData.college || !formData.budget)) {
      setError('Please select your college and set a Target Budget.');
      return;
    }
    if (step === 1 && formData.college === 'other' && (!formData.customCollegeName.trim() || !formData.customCollegeAddress.trim())) {
      setError('Please enter your college name and address.');
      return;
    }
    if (step === 2 && !formData.accommodation) {
      setError('Please select your preferred housing option.');
      return;
    }
    if (step === 3 && !formData.food) {
      setError('Please select your preferred food plan.');
      return;
    }
    if (step === 4 && !formData.travel) {
      setError('Please select your preferred commute option.');
      return;
    }

    if (step < STEPS.length) {
      setStep(step + 1);
    } else {
      submitForm();
    }
  };

  const prevStep = () => {
    setError('');
    if (step > 1) setStep(step - 1);
  };

  const submitForm = () => {
    navigate('/recommendations', { state: { formData } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-body text-on-surface transition-colors duration-500 w-full pt-8 pb-12">
      <div className="w-full max-w-2xl glass-morphism rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden border border-outline-variant/30 flex flex-col pt-0 neon-glow-border">
        
        {/* Header */}
        <div className="purple-gradient p-8 text-on-primary-fixed text-center relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-90 text-white" />
          <h1 className="text-3xl font-extrabold tracking-tight mb-2 font-headline drop-shadow-sm text-white">Welcome to Mumbai</h1>
          <p className="text-white/80 font-medium tracking-wide">Let's plan your perfect student life.</p>
        </div>

        {/* Progress Timeline */}
        <div className="flex justify-between items-center px-10 py-6 border-b border-outline-variant/20 bg-surface-container-lowest/40 shrink-0">
          {STEPS.map((s, idx) => (
            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10 w-full">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm z-20 ${
                step >= s.id 
                  ? 'bg-gradient-to-tr from-primary to-primary-dim text-on-primary border-none scale-110 shadow-[0_0_15px_rgba(186,158,255,0.4)]' 
                  : 'bg-surface-container-lowest text-outline border border-outline-variant'
              }`}>
                {step > s.id ? <CheckCircle className="w-5 h-5 text-on-primary" /> : s.icon}
              </div>
              <span className={`text-xs font-bold font-label uppercase tracking-widest ${step >= s.id ? 'text-primary' : 'text-outline'}`}>
                {s.title}
              </span>
              {/* Connector Line */}
              {idx < STEPS.length - 1 && (
                <div className={`absolute top-5 left-1/2 w-full h-[2px] transition-colors duration-300 -z-10 ${
                  step > s.id ? 'bg-primary shadow-[0_0_10px_rgba(186,158,255,0.5)]' : 'bg-outline-variant/30'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Form Body */}
        <div className="p-8 sm:p-12 min-h-[360px] flex-1 relative flex flex-col justify-center">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold font-headline mb-6 text-on-surface">The Basics</h2>
              <div className="space-y-6">
                {/* College Selection */}
                <div>
                  <label className="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">Your College</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-[18px] text-outline w-5 h-5 z-10 pointer-events-none" />
                    <input 
                      type="text" 
                      placeholder="Search for your college..."
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border border-outline-variant/20 rounded-2xl focus:ring-2 focus:ring-primary/40 focus:border-primary/50 text-on-surface placeholder-outline/50 transition-all outline-none shadow-inner"
                      value={formData.college === 'other' ? 'Other (Custom)' : (showCollegeList ? collegeSearch : formData.college)}
                      onFocus={() => { setShowCollegeList(true); setCollegeSearch(formData.college === 'other' ? '' : formData.college); }}
                      onChange={e => { setCollegeSearch(e.target.value); setShowCollegeList(true); setError(''); }}
                      readOnly={formData.college === 'other' && !showCollegeList}
                    />
                    {formData.college && !showCollegeList && (
                      <button 
                        onClick={() => { setFormData({...formData, college: '', customCollegeName: '', customCollegeAddress: ''}); setCollegeSearch(''); setShowCollegeList(true); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-error transition-colors text-xs font-bold uppercase tracking-wider"
                      >
                        Change
                      </button>
                    )}
                  </div>

                  {/* Dropdown List */}
                  {showCollegeList && (
                    <div className="mt-2 max-h-[220px] overflow-y-auto custom-scrollbar bg-surface-container-lowest border border-outline-variant/20 rounded-2xl shadow-xl">
                      {filteredColleges.map(college => (
                        <button
                          key={college}
                          onClick={() => { setFormData({...formData, college, customCollegeName: '', customCollegeAddress: ''}); setCollegeSearch(''); setShowCollegeList(false); setError(''); }}
                          className={`w-full text-left px-5 py-3 flex items-center gap-3 hover:bg-primary/10 transition-colors border-b border-outline-variant/10 last:border-b-0 ${
                            formData.college === college ? 'bg-primary/10 text-primary' : 'text-on-surface'
                          }`}
                        >
                          <GraduationCap className={`w-4 h-4 shrink-0 ${formData.college === college ? 'text-primary' : 'text-outline'}`} />
                          <span className="text-sm font-medium truncate">{college}</span>
                          {formData.college === college && <CheckCircle className="w-4 h-4 text-primary shrink-0 ml-auto" />}
                        </button>
                      ))}
                      {/* Other Option */}
                      <button
                        onClick={() => { setFormData({...formData, college: 'other'}); setCollegeSearch(''); setShowCollegeList(false); setError(''); }}
                        className={`w-full text-left px-5 py-3 flex items-center gap-3 hover:bg-secondary/10 transition-colors ${
                          formData.college === 'other' ? 'bg-secondary/10 text-secondary' : 'text-on-surface'
                        }`}
                      >
                        <MapPin className={`w-4 h-4 shrink-0 ${formData.college === 'other' ? 'text-secondary' : 'text-outline'}`} />
                        <span className="text-sm font-bold">Other (Not listed above)</span>
                        {formData.college === 'other' && <CheckCircle className="w-4 h-4 text-secondary shrink-0 ml-auto" />}
                      </button>
                    </div>
                  )}
                </div>

                {/* Custom College Fields (shown only when "Other" is selected) */}
                {formData.college === 'other' && (
                  <div className="space-y-4 p-4 rounded-2xl border border-secondary/20 bg-secondary/5 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div>
                      <label className="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">College Name</label>
                      <input 
                        type="text" 
                        placeholder="Enter your college name"
                        className="w-full px-4 py-3.5 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary/50 text-on-surface placeholder-outline/50 transition-all outline-none"
                        value={formData.customCollegeName}
                        onChange={e => { setFormData({...formData, customCollegeName: e.target.value}); setError(''); }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">College Address / Area</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Bandra West, Mumbai"
                        className="w-full px-4 py-3.5 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary/50 text-on-surface placeholder-outline/50 transition-all outline-none"
                        value={formData.customCollegeAddress}
                        onChange={e => { setFormData({...formData, customCollegeAddress: e.target.value}); setError(''); }}
                      />
                    </div>
                  </div>
                )}

                {/* Budget */}
                <div>
                  <label className="block text-xs font-bold font-label uppercase tracking-wider text-on-surface-variant mb-2">Monthly Target Budget</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                    <input 
                      type="number" 
                      placeholder="e.g. 25000"
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border border-outline-variant/20 rounded-2xl focus:ring-2 focus:ring-primary/40 focus:border-primary/50 text-on-surface placeholder-outline/50 transition-all outline-none shadow-inner"
                      value={formData.budget}
                      onChange={e => { setFormData({...formData, budget: e.target.value}); setError(''); }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Housing */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold font-headline mb-6 text-on-surface">Where will you live?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACCOMMODATION_TYPES.map(acc => (
                  <label 
                    key={acc.id} 
                    className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(255,107,155,0.3)] ${
                      formData.accommodation === acc.id 
                        ? 'border-secondary bg-secondary/10 shadow-[0_0_15px_rgba(255,107,155,0.2)] transform scale-[1.02]' 
                        : 'border-outline-variant/30 bg-surface-container-low hover:border-secondary/50'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="accommodation" 
                      value={acc.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, accommodation: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-on-surface mb-1 flex items-center justify-between">
                      {acc.name}
                      {formData.accommodation === acc.id && <CheckCircle className="w-4 h-4 text-secondary" />}
                    </div>
                    <div className="text-xs text-on-surface-variant leading-relaxed">{acc.description}</div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Food */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold font-headline mb-6 text-on-surface">What's your food plan?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOOD_PREFS.map(food => (
                  <label 
                    key={food.id} 
                    className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(0,238,252,0.3)] flex flex-col justify-between ${
                      formData.food === food.id 
                        ? 'border-tertiary-fixed bg-tertiary-fixed/10 shadow-[0_0_15px_rgba(0,238,252,0.2)] transform scale-[1.02]' 
                        : 'border-outline-variant/30 bg-surface-container-low hover:border-tertiary-fixed/50'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="food" 
                      value={food.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, food: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-on-surface mb-3 flex items-center justify-between">
                      {food.name}
                      {formData.food === food.id && <CheckCircle className="w-4 h-4 text-tertiary-fixed" />}
                    </div>
                    <div className="text-[10px] font-bold tracking-widest uppercase self-start px-3 py-1.5 bg-surface-container-highest border border-outline-variant/30 rounded-full text-tertiary-fixed">
                      EST: ₹{food.costPerMonth} /mo
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Travel */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold font-headline mb-6 text-on-surface">How will you commute?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRAVEL_MODES.map(travel => (
                  <label 
                    key={travel.id} 
                    className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(186,158,255,0.3)] flex flex-col justify-between ${
                      formData.travel === travel.id 
                        ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(186,158,255,0.2)] transform scale-[1.02]' 
                        : 'border-outline-variant/30 bg-surface-container-low hover:border-primary/50'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="travel" 
                      value={travel.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, travel: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-on-surface mb-3 flex justify-between items-center">
                      {travel.name}
                      {formData.travel === travel.id && <CheckCircle className="w-4 h-4 text-primary" />}
                    </div>
                    <div className="text-[10px] uppercase font-bold tracking-widest flex items-center justify-between w-full">
                      <span className="text-on-surface-variant">Base: ₹{travel.costPerMonth}</span>
                      <span className="bg-primary/20 text-primary border border-primary/30 px-2.5 py-1 rounded-md">
                        Time: {travel.timeMultiplier}x
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Note */}
          {step > 1 && (
            <div className="mt-8 p-4 rounded-2xl bg-surface-container/50 border border-outline-variant/30 flex items-start gap-3 animate-in fade-in duration-700">
              <AlertCircle className="w-5 h-5 text-tertiary-fixed mt-0.5 shrink-0" />
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                <strong className="text-tertiary-fixed mb-0.5 block">Note on Pricing:</strong> 
                The stated prices on these pages are average estimations and may vary depending on your specific college location and accommodation location.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-8 py-6 bg-surface-container-lowest/60 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between rounded-b-3xl items-center gap-4 shrink-0 backdrop-blur-md">
          
          <button 
            onClick={prevStep}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-200 w-full sm:w-auto justify-center ${
              step === 1 ? 'opacity-0 pointer-events-none' : 'text-on-surface-variant hover:text-white hover:bg-surface-variant/50'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          
          {error ? (
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-error bg-error-dim/10 border border-error/20 px-4 py-3 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          ) : (
            <div className="flex gap-2 order-first sm:order-none">
              {STEPS.map(s => (
                <div key={s.id} className={`h-1.5 rounded-full transition-all duration-500 ${
                  step === s.id ? 'bg-primary shadow-[0_0_8px_rgba(186,158,255,0.6)] w-8' : 'bg-outline-variant/40 w-2 h-1.5'
                }`}></div>
              ))}
            </div>
          )}

          <button 
            onClick={nextStep}
            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3.5 rounded-full font-bold text-[13px] tracking-widest uppercase bg-surface-bright border border-outline-variant/50 text-white hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 active:scale-95"
          >
            {step === STEPS.length ? 'Build My Plan' : 'Continue'}
            {step !== STEPS.length && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

      </div>
    </div>
  );
}

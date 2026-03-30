import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ChevronRight, IndianRupee, Star, Clock, Info, Navigation, TrendingUp, Award, Loader2 } from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS, TRAVEL_MODES } from '../data/mumbai_dummy_data';
import { MUMBAI_HOSTELS } from '../data/hostel_data';
import { COLLEGE_COORDINATES, MUMBAI_DEFAULT_COORDS } from '../data/college_coordinates';
import { getDistanceMatrix, calculateRecommendationScore } from '../services/orsService';

const CATEGORY_CONFIG = {
  housing: {
    title: 'Change Accommodation',
    subtitle: 'Pick your preferred housing type',
    icon: 'home',
    accentColor: 'primary',
    stepOneLabel: 'Housing Type',
    stepTwoLabel: 'Available Listings',
  },
  food: {
    title: 'Change Nutrition Plan',
    subtitle: 'Pick your preferred food plan',
    icon: 'restaurant',
    accentColor: 'secondary',
    stepOneLabel: 'Food Plan',
    stepTwoLabel: 'Available Options',
  },
  travel: {
    title: 'Change Commute',
    subtitle: 'Pick your preferred travel mode',
    icon: 'train',
    accentColor: 'tertiary',
    stepOneLabel: 'Travel Mode',
    stepTwoLabel: 'Confirm Selection',
  },
};

export default function EditPlan() {
  const { category } = useParams(); // 'housing' | 'food' | 'travel'
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [step, setStep] = useState(1); // 1 = pick type, 2 = pick listing
  const [selectedType, setSelectedType] = useState(null);
  const [viewingDetails, setViewingDetails] = useState(null);

  const config = CATEGORY_CONFIG[category];

  useEffect(() => {
    const savedPlan = localStorage.getItem('mumbai_plan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));
  }, []);

  if (!config) {
    navigate('/dashboard');
    return null;
  }

  const accentBg = `bg-${config.accentColor}/10`;
  const accentBorder = `border-${config.accentColor}`;
  const accentText = `text-${config.accentColor}`;
  const accentShadow = config.accentColor === 'primary' 
    ? 'shadow-[0_0_15px_rgba(186,158,255,0.2)]' 
    : config.accentColor === 'secondary' 
      ? 'shadow-[0_0_15px_rgba(255,107,155,0.2)]' 
      : 'shadow-[0_0_15px_rgba(0,238,252,0.2)]';

  // ---------- HOUSING FLOW (uses real hostel data) ----------
  const [hostelDistances, setHostelDistances] = useState(null);
  const [loadingDistances, setLoadingDistances] = useState(false);

  // Fetch ORS distances when housing step 2 is shown
  useEffect(() => {
    if (step === 2 && category === 'housing' && !hostelDistances) {
      const collegeName = plan?.formData?.college;
      const collegeCoords = (collegeName && collegeName !== 'other')
        ? (COLLEGE_COORDINATES[collegeName] || MUMBAI_DEFAULT_COORDS)
        : MUMBAI_DEFAULT_COORDS;

      setLoadingDistances(true);
      const destinations = MUMBAI_HOSTELS.map(h => ({ lat: h.lat, lng: h.lng }));
      getDistanceMatrix(collegeCoords, destinations).then(results => {
        const distMap = {};
        MUMBAI_HOSTELS.forEach((h, i) => { distMap[h.id] = results[i]; });
        setHostelDistances(distMap);
      }).catch(err => console.error(err))
        .finally(() => setLoadingDistances(false));
    }
  }, [step, category, hostelDistances, plan]);

  const scoredHostels = useMemo(() => {
    if (!hostelDistances) return MUMBAI_HOSTELS.map(h => ({ ...h, score: 0, distanceKm: null, durationMin: null }));
    const maxDist = Math.max(...Object.values(hostelDistances).map(d => d.distanceKm), 1);
    const maxDur = Math.max(...Object.values(hostelDistances).map(d => d.durationMin), 1);
    return MUMBAI_HOSTELS
      .map(h => {
        const d = hostelDistances[h.id] || { distanceKm: 0, durationMin: 0 };
        return { ...h, distanceKm: d.distanceKm, durationMin: d.durationMin, score: calculateRecommendationScore(h.rating, d.distanceKm, d.durationMin, maxDist, maxDur) };
      })
      .sort((a, b) => b.score - a.score);
  }, [hostelDistances]);

  const handleSelectHousingListing = (listing) => {
    const updatedPlan = { ...plan, housing: { id: listing.id, name: listing.name, price: listing.price, rating: listing.rating, distance: listing.distanceKm ? `${listing.distanceKm} km` : 'N/A', description: listing.description }, formData: { ...plan.formData, accommodation: selectedType?.id || plan?.formData?.accommodation } };
    localStorage.setItem('mumbai_plan', JSON.stringify(updatedPlan));
    navigate('/dashboard');
  };

  // ---------- FOOD FLOW ----------
  const generateFoodListings = (foodType) => [
    { id: 1, name: `Mom's Kitchen ${foodType.name}`, price: foodType.costPerMonth, rating: 4.9, tags: ['Veg Only', 'Home Delivery'], description: `Delicious home-cooked style ${foodType.name.toLowerCase()} delivered to your door.` },
    { id: 2, name: `Student Special ${foodType.name}`, price: Math.round(foodType.costPerMonth * 0.8), rating: 4.3, tags: ['Affordable', 'Bulk Discount'], description: `Cost-effective ${foodType.name.toLowerCase()} designed for student appetites and budgets.` },
  ];

  const handleSelectFoodListing = (listing) => {
    const updatedPlan = { ...plan, food: listing, formData: { ...plan.formData, food: selectedType.id } };
    localStorage.setItem('mumbai_plan', JSON.stringify(updatedPlan));
    navigate('/dashboard');
  };

  // ---------- TRAVEL FLOW (single step — select and save directly) ----------
  const handleSelectTravel = (travel) => {
    const updatedPlan = { ...plan, travel: { id: travel.id, name: travel.name, costPerMonth: travel.costPerMonth, timeMultiplier: travel.timeMultiplier }, formData: { ...plan.formData, travel: travel.id } };
    localStorage.setItem('mumbai_plan', JSON.stringify(updatedPlan));
    navigate('/dashboard');
  };

  // ---------- DETAIL VIEW ----------
  if (viewingDetails) {
    const item = viewingDetails;
    return (
      <div className="min-h-screen p-6 sm:p-8 pt-8 max-w-3xl mx-auto flex flex-col gap-6 w-full">
        <button onClick={() => setViewingDetails(null)} className="self-start flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Back to Options
        </button>

        <div className="glass-card rounded-3xl p-8 md:p-10 border border-outline-variant/20 shadow-2xl relative overflow-hidden neon-glow-border">
          <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] -z-10 opacity-20 ${category === 'housing' ? 'bg-primary' : 'bg-secondary'}`}></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold font-headline text-on-surface tracking-tight flex items-center gap-3">
              <span className={`material-symbols-outlined ${category === 'housing' ? 'text-primary' : 'text-secondary'} text-3xl`}>{config.icon}</span>
              {item.name}
            </h1>
            <div className={`px-5 py-2.5 rounded-2xl text-lg font-bold font-headline flex items-center gap-1 border border-outline-variant/20 ${category === 'housing' ? 'bg-primary/5 text-primary' : 'bg-secondary/5 text-secondary'}`}>
              <IndianRupee className="w-5 h-5" /> {item.price.toLocaleString()}<span className="text-sm opacity-60">/mo</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-8 text-on-surface-variant font-medium">
            <div className="flex items-center gap-1.5 bg-surface-container-highest border border-outline-variant/20 px-3 py-1.5 rounded-lg text-xs font-bold">
              <Star className="w-3.5 h-3.5 text-[#ffc107] fill-current" /> {item.rating}
            </div>
            {item.distance && (
              <div className="flex items-center gap-1.5 bg-surface-container-highest border border-outline-variant/20 px-3 py-1.5 rounded-lg text-xs font-bold">
                <Clock className="w-3.5 h-3.5 text-outline" /> {item.distance}
              </div>
            )}
            {item.tags && item.tags.map(tag => (
              <div key={tag} className="bg-surface-container-highest border border-outline-variant/20 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">{tag}</div>
            ))}
          </div>

          <div className="mb-10">
            <h3 className="text-xs font-bold font-label uppercase text-on-surface-variant mb-3 tracking-widest flex items-center gap-2 border-b border-outline-variant/20 pb-2">
              <Info className="w-4 h-4 text-outline" /> Description
            </h3>
            <p className="text-on-surface/90 leading-relaxed text-base">{item.description}</p>
          </div>

          <button 
            onClick={() => category === 'housing' ? handleSelectHousingListing(item) : handleSelectFoodListing(item)}
            className="w-full py-4 rounded-2xl font-bold font-headline tracking-widest uppercase text-sm flex items-center justify-center gap-3 transition-all duration-300 shadow-xl bg-surface-bright text-white border border-outline-variant hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.01]"
          >
            <CheckCircle className="w-5 h-5 opacity-70" /> Select this option
          </button>
        </div>
      </div>
    );
  }

  // ---------- STEP 2: LISTINGS ----------
  if (step === 2 && selectedType) {
    if (category === 'housing') {
      return (
        <div className="min-h-screen p-6 sm:p-8 pt-8 max-w-3xl mx-auto flex flex-col gap-6 w-full">
          <button onClick={() => { setStep(1); setSelectedType(null); }} className="self-start flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Types
          </button>
          <div>
            <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight mb-1">
              Real Hostels <span className="text-primary">Near You</span>
              {loadingDistances && <Loader2 className="w-5 h-5 text-primary animate-spin inline ml-3" />}
            </h1>
            <p className="text-on-surface-variant text-sm">Choose a hostel. Sorted by our recommendation score. Your food and travel plans remain unchanged.</p>
          </div>
          <div className="space-y-4">
            {scoredHostels.map((item, idx) => (
              <div key={item.id} className="glass-card rounded-2xl p-5 border border-outline-variant/20 glow-border transition-all group cursor-pointer hover:-translate-y-1" onClick={() => setViewingDetails(item)}>
                <div className="flex gap-4">
                  <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container-highest relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                    {idx < 3 && (
                      <div className="absolute top-0.5 left-0.5 bg-amber-500/90 text-black px-1 py-0.5 rounded text-[8px] font-bold flex items-center gap-0.5">
                        <Award className="w-2 h-2" /> Top
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors font-headline text-sm truncate pr-2">{item.name}</h3>
                      <div className="bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 shrink-0">
                        <IndianRupee className="w-2.5 h-2.5" /> {item.price?.toLocaleString()}/night
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-on-surface-variant mb-2">
                      <span className="flex items-center gap-1 text-amber-500"><Star className="w-3 h-3 fill-current" /> {item.rating}</span>
                      {item.distanceKm != null && <span className="flex items-center gap-1 text-blue-400"><Navigation className="w-3 h-3" /> {item.distanceKm} km</span>}
                      {item.durationMin != null && <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-outline" /> {item.durationMin} min</span>}
                      {item.score != null && (
                        <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          item.score >= 70 ? 'bg-emerald-500/20 text-emerald-400' : item.score >= 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-surface-container-highest text-on-surface-variant'
                        }`}>
                          <TrendingUp className="w-2.5 h-2.5" /> {item.score}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (category === 'food') {
      const listings = generateFoodListings(selectedType);
      return (
        <div className="min-h-screen p-6 sm:p-8 pt-8 max-w-3xl mx-auto flex flex-col gap-6 w-full">
          <button onClick={() => { setStep(1); setSelectedType(null); }} className="self-start flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Types
          </button>
          <div>
            <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight mb-1">
              Available <span className="text-secondary">{selectedType.name}</span> Plans
            </h1>
            <p className="text-on-surface-variant text-sm">Choose a specific plan. Your housing and travel remain unchanged.</p>
          </div>
          <div className="space-y-4">
            {listings.map(item => (
              <div key={item.id} className="glass-card rounded-2xl p-5 border border-outline-variant/20 glow-border transition-all group cursor-pointer hover:-translate-y-1" onClick={() => setViewingDetails(item)}>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-on-surface group-hover:text-secondary transition-colors font-headline text-base pr-4">{item.name}</h3>
                  <div className="bg-secondary/10 border border-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shrink-0">
                    <IndianRupee className="w-3 h-3" /> {item.price.toLocaleString()}/mo
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-on-surface-variant mb-3">
                  <span className="flex items-center gap-1 text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /> {item.rating}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="w-full bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant py-3 rounded-xl font-bold uppercase tracking-widest text-[11px] text-center group-hover:bg-secondary/10 group-hover:border-secondary/30 group-hover:text-secondary transition-colors flex items-center justify-center gap-2">
                  View Details <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }

  // ---------- STEP 1: PICK TYPE ----------
  return (
    <div className="min-h-screen p-6 sm:p-8 pt-8 max-w-3xl mx-auto flex flex-col gap-6 w-full">
      <button onClick={() => navigate('/dashboard')} className="self-start flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors font-bold text-xs uppercase tracking-widest">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-headline text-on-surface tracking-tight flex items-center gap-3 mb-1">
          <span className={`material-symbols-outlined ${accentText} text-3xl`}>{config.icon}</span>
          {config.title}
        </h1>
        <p className="text-on-surface-variant text-sm">{config.subtitle}. Your other plan options remain unchanged.</p>
      </div>

      <div className="space-y-3">
        {category === 'housing' && ACCOMMODATION_TYPES.map(acc => (
          <button
            key={acc.id}
            onClick={() => { setSelectedType(acc); setStep(2); }}
            className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all text-left group hover:-translate-y-0.5 ${
              plan?.formData?.accommodation === acc.id
                ? 'border-primary bg-primary/10 ' + accentShadow
                : 'border-outline-variant/20 glass-card glow-border'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary">home</span>
              </div>
              <div>
                <p className="text-base font-bold text-on-surface group-hover:text-primary transition-colors">{acc.name}</p>
                <p className="text-xs text-on-surface-variant mt-0.5">{acc.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {plan?.formData?.accommodation === acc.id && <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded-md">Current</span>}
              <ChevronRight className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
            </div>
          </button>
        ))}

        {category === 'food' && FOOD_PREFS.map(food => (
          <button
            key={food.id}
            onClick={() => { setSelectedType(food); setStep(2); }}
            className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all text-left group hover:-translate-y-0.5 ${
              plan?.formData?.food === food.id
                ? 'border-secondary bg-secondary/10 ' + accentShadow
                : 'border-outline-variant/20 glass-card glow-border'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-secondary">restaurant</span>
              </div>
              <div>
                <p className="text-base font-bold text-on-surface group-hover:text-secondary transition-colors">{food.name}</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Est. ₹{food.costPerMonth.toLocaleString()}/month</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {plan?.formData?.food === food.id && <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary/10 border border-secondary/20 px-2 py-1 rounded-md">Current</span>}
              <ChevronRight className="w-5 h-5 text-outline group-hover:text-secondary transition-colors" />
            </div>
          </button>
        ))}

        {category === 'travel' && TRAVEL_MODES.map(travel => (
          <button
            key={travel.id}
            onClick={() => handleSelectTravel(travel)}
            className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all text-left group hover:-translate-y-0.5 ${
              plan?.formData?.travel === travel.id
                ? 'border-tertiary bg-tertiary/10 shadow-[0_0_15px_rgba(0,238,252,0.2)]'
                : 'border-outline-variant/20 glass-card glow-border'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-tertiary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-tertiary">train</span>
              </div>
              <div>
                <p className="text-base font-bold text-on-surface group-hover:text-tertiary transition-colors">{travel.name}</p>
                <p className="text-xs text-on-surface-variant mt-0.5">₹{travel.costPerMonth.toLocaleString()}/mo · Speed: {travel.timeMultiplier}x</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {plan?.formData?.travel === travel.id && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary bg-tertiary/10 border border-tertiary/20 px-2 py-1 rounded-md">Current</span>
              )}
              {plan?.formData?.travel === travel.id 
                ? <CheckCircle className="w-5 h-5 text-tertiary" /> 
                : <ChevronRight className="w-5 h-5 text-outline group-hover:text-tertiary transition-colors" />
              }
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

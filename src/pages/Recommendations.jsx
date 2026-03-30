import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Navigate, useNavigate } from 'react-router-dom';
import { 
  IndianRupee, MapPin, Clock, ArrowLeft, Building, Utensils, Star, Sparkles, 
  AlertCircle, TrendingUp, CheckCircle, Info, Filter, ArrowUpDown, Award, 
  Navigation, Loader2, ExternalLink, Wifi, Car, Coffee, Wind, X
} from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS } from '../data/mumbai_dummy_data';
import { MUMBAI_HOSTELS } from '../data/hostel_data';
import { COLLEGE_COORDINATES, MUMBAI_DEFAULT_COORDS } from '../data/college_coordinates';
import { getDistanceMatrix, calculateRecommendationScore } from '../services/orsService';

// Amenity icon mapping
const AMENITY_ICONS = {
  'Free Wi-Fi': Wifi, 'Wi-Fi': Wifi,
  'Free parking': Car, 'Air-conditioned': Wind,
  'Free breakfast': Coffee, 'Breakfast': Coffee,
  'Basic amenities': CheckCircle
};

export default function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData;
  
  const [selectedHousingId, setSelectedHousingId] = useState(null);
  const [selectedFoodId, setSelectedFoodId] = useState(null);
  const [viewingDetails, setViewingDetails] = useState(null);

  // ORS data
  const [hostelDistances, setHostelDistances] = useState(null);
  const [loadingDistances, setLoadingDistances] = useState(true);
  const [orsError, setOrsError] = useState(false);

  // Filters
  const [sortBy, setSortBy] = useState('score'); // 'score' | 'rating' | 'distance' | 'time' | 'price'
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  
  if (!formData) {
    return <Navigate to="/onboarding" replace />;
  }

  const { collegeLocation, accommodation, food, budget } = formData;
  const collegeName = formData.college;
  
  const accDetails = ACCOMMODATION_TYPES.find(a => a.id === accommodation) || { name: 'Accommodation' };
  const foodDetails = FOOD_PREFS.find(f => f.id === food) || { name: 'Food Service' };

  // Get college coordinates
  const collegeCoords = useMemo(() => {
    if (collegeName && collegeName !== 'other') {
      return COLLEGE_COORDINATES[collegeName] || MUMBAI_DEFAULT_COORDS;
    }
    return MUMBAI_DEFAULT_COORDS;
  }, [collegeName]);

  // Fetch distances from ORS on mount
  useEffect(() => {
    async function fetchDistances() {
      setLoadingDistances(true);
      setOrsError(false);
      try {
        const destinations = MUMBAI_HOSTELS.map(h => ({ lat: h.lat, lng: h.lng }));
        const results = await getDistanceMatrix(collegeCoords, destinations);
        const distanceMap = {};
        MUMBAI_HOSTELS.forEach((hostel, i) => {
          distanceMap[hostel.id] = results[i];
        });
        setHostelDistances(distanceMap);
      } catch (err) {
        console.error('Failed to fetch distances:', err);
        setOrsError(true);
      } finally {
        setLoadingDistances(false);
      }
    }
    fetchDistances();
  }, [collegeCoords]);

  // Compute scored hostels
  const scoredHostels = useMemo(() => {
    if (!hostelDistances) return MUMBAI_HOSTELS.map(h => ({ ...h, score: 0, distanceKm: null, durationMin: null }));

    const maxDist = Math.max(...Object.values(hostelDistances).map(d => d.distanceKm), 1);
    const maxDur = Math.max(...Object.values(hostelDistances).map(d => d.durationMin), 1);

    return MUMBAI_HOSTELS.map(hostel => {
      const dist = hostelDistances[hostel.id] || { distanceKm: 0, durationMin: 0 };
      const score = calculateRecommendationScore(
        hostel.rating, dist.distanceKm, dist.durationMin, maxDist, maxDur
      );
      return {
        ...hostel,
        distanceKm: dist.distanceKm,
        durationMin: dist.durationMin,
        score
      };
    });
  }, [hostelDistances]);

  // Filter & sort
  const filteredHostels = useMemo(() => {
    let list = scoredHostels.filter(h => h.rating >= minRating);
    
    switch (sortBy) {
      case 'score':
        list.sort((a, b) => b.score - a.score);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        list.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
        break;
      case 'time':
        list.sort((a, b) => (a.durationMin ?? 999) - (b.durationMin ?? 999));
        break;
      case 'price':
        list.sort((a, b) => a.price - b.price);
        break;
      default:
        break;
    }
    return list;
  }, [scoredHostels, sortBy, minRating]);

  // Top 3 for badge
  const top3Ids = useMemo(() => {
    const sorted = [...scoredHostels].sort((a, b) => b.score - a.score);
    return new Set(sorted.slice(0, 3).map(h => h.id));
  }, [scoredHostels]);

  // Mock food data
  const mockFood = [
    { id: 1, name: `Mom's Kitchen ${foodDetails.name}`, price: 3500, rating: 4.9, tags: ['Veg Only', 'Home Delivery'], description: 'Delicious home-cooked style meals delivered right to your door. Fresh, healthy, and hygienic options rotating daily to keep you from missing home.' },
    { id: 2, name: `Student Special ${foodDetails.name}`, price: 2800, rating: 4.3, tags: ['Affordable', 'Bulk Discount'], description: 'Cost-effective and filling meals designed specifically for student appetites and budgets. No frills, just good food.' },
  ];

  // --- DETAILS VIEW ---
  if (viewingDetails) {
    const isHousing = viewingDetails.type === 'housing';
    const item = viewingDetails.item;
    const isSelected = isHousing ? selectedHousingId === item.id : selectedFoodId === item.id;
    const isTopPick = isHousing && top3Ids.has(item.id);

    return (
      <div className="min-h-screen p-8 pt-24 max-w-4xl mx-auto flex flex-col gap-6 relative w-full">
        <button 
          onClick={() => setViewingDetails(null)}
          className="self-start flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors mb-2 font-bold tracking-wider uppercase text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Options
        </button>

        <div className="glass-morphism rounded-3xl p-8 md:p-12 border border-outline-variant/30 shadow-2xl relative overflow-hidden neon-glow-border">
          <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] -z-10 opacity-30 ${isHousing ? 'bg-secondary' : 'bg-tertiary-fixed'}`}></div>
          
          {/* Hostel Image */}
          {isHousing && item.image && (
            <div className="relative rounded-2xl overflow-hidden mb-8 h-48 md:h-64">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              {isTopPick && (
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-amber-500/90 backdrop-blur-sm text-black px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  <Award className="w-3.5 h-3.5" /> Top Pick
                </div>
              )}
              {item.score != null && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> {item.score}/100
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold font-headline text-on-surface tracking-tight flex items-center gap-4">
              {isHousing ? <Building className="text-secondary w-9 h-9 shrink-0" /> : <Utensils className="text-tertiary-fixed w-9 h-9 shrink-0" />}
              {item.name}
            </h1>
            <div className={`px-6 py-3 rounded-2xl text-xl font-bold font-headline flex items-center gap-1 shadow-inner border border-outline-variant/20 ${isHousing ? 'bg-secondary-fixed/5 text-secondary-fixed border-secondary-fixed/30' : 'bg-tertiary-fixed/5 text-tertiary-fixed border-tertiary-fixed/30'}`}>
              <IndianRupee className="w-6 h-6" /> {item.price?.toLocaleString()}<span className="text-sm opacity-60">/month</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-8 text-on-surface-variant font-medium">
            <div className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
              <Star className="w-4 h-4 text-[#ffc107] fill-current" /> {item.rating} <span className="text-xs opacity-60">({item.reviewCount})</span>
            </div>
            {isHousing && item.distanceKm != null && (
              <>
                <div className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
                  <Navigation className="w-4 h-4 text-blue-400" /> {item.distanceKm} km
                </div>
                <div className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
                  <Clock className="w-4 h-4 text-outline" /> {item.durationMin} min drive
                </div>
              </>
            )}
            {isHousing && item.type && (
              <div className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm">
                {item.type}
              </div>
            )}
            {!isHousing && item.tags?.map(tag => (
              <div key={tag} className="flex items-center gap-2 bg-surface-container-highest border border-outline-variant/20 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm">
                {tag}
              </div>
            ))}
          </div>

          {/* Amenities */}
          {isHousing && item.amenities && item.amenities.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs font-bold font-label uppercase text-on-surface-variant mb-3 tracking-widest flex items-center gap-2 border-b border-outline-variant/20 pb-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Amenities
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.amenities.map(amenity => {
                  const Icon = AMENITY_ICONS[amenity] || CheckCircle;
                  return (
                    <span key={amenity} className="flex items-center gap-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                      <Icon className="w-3.5 h-3.5" /> {amenity}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mb-10">
            <h3 className="text-sm font-bold font-label uppercase text-on-surface-variant mb-4 flex items-center gap-2 tracking-widest border-b border-outline-variant/20 pb-2">
              <Info className="w-4 h-4 text-outline" /> Description
            </h3>
            <p className="text-on-surface/90 leading-relaxed text-lg font-body">
              {item.description}
            </p>
          </div>

          {/* Google Maps Link */}
          {isHousing && item.mapsUrl && (
            <a
              href={item.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 mb-4 rounded-2xl font-bold text-sm uppercase tracking-widest border border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-all"
            >
              <ExternalLink className="w-4 h-4" /> View on Google Maps
            </a>
          )}

          <button 
            onClick={() => {
              if (isHousing) {
                setSelectedHousingId(item.id);
              } else {
                setSelectedFoodId(item.id);
              }
              setViewingDetails(null);
            }}
            className={`w-full py-5 rounded-2xl font-bold font-headline tracking-widest uppercase text-[15px] flex items-center justify-center gap-3 transition-all duration-300 shadow-xl ${
              isSelected 
                ? 'bg-[linear-gradient(135deg,#005e64_0%,#003f43_100%)] text-tertiary shadow-[0_5px_30px_rgba(0,238,252,0.2)] border border-tertiary-fixed/30' 
                : 'bg-surface-bright text-white border border-outline-variant hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.01]'
            }`}
          >
            {isSelected ? (
              <><CheckCircle className="w-6 h-6" /> Option Selected</>
            ) : (
              <><CheckCircle className="w-6 h-6 opacity-50" /> Select this option</>
            )}
          </button>
        </div>
      </div>
    );
  }

  const handleCreatePlan = () => {
    const selectedHostel = filteredHostels.find(h => h.id === selectedHousingId);
    const selectedFood = mockFood.find(f => f.id === selectedFoodId);

    const newPlan = {
      formData,
      housing: selectedHostel ? {
        id: selectedHostel.id,
        name: selectedHostel.name,
        price: selectedHostel.price,
        rating: selectedHostel.rating,
        distance: selectedHostel.distanceKm ? `${selectedHostel.distanceKm} km` : 'N/A',
        distanceKm: selectedHostel.distanceKm,
        durationMin: selectedHostel.durationMin,
        description: selectedHostel.description
      } : null,
      food: selectedFood || null
    };

    localStorage.setItem('mumbai_plan', JSON.stringify(newPlan));
    navigate('/tracker');
  };

  // --- MAIN LISTINGS VIEW ---
  return (
    <div className="min-h-screen p-6 sm:p-8 pt-16 max-w-7xl mx-auto flex flex-col gap-8 relative w-full">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start border-b border-outline-variant/30 pb-8 mt-4 relative">
        <div className="max-w-3xl">
          <button 
            onClick={() => navigate('/onboarding')}
            className="flex items-center gap-2 text-outline hover:text-primary transition-colors mb-6 font-bold text-xs uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Edit Preferences
          </button>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-headline tracking-tight text-on-surface flex items-center gap-4 mb-4">
            <Sparkles className="text-primary w-10 h-10" />
            Your Custom Setup
          </h1>
          <p className="text-on-surface-variant text-lg">
            Real hostels near <strong className="text-white border-b border-white/30 pb-0.5">{collegeName || 'your college'}</strong> plus <strong className="text-tertiary-fixed font-black">{foodDetails.name}</strong> options — within ₹{budget} budget.
          </p>
        </div>
        
        <button 
          onClick={handleCreatePlan}
          disabled={!selectedHousingId || !selectedFoodId}
          className="mt-6 lg:mt-0 purple-gradient text-on-primary-fixed px-8 py-3.5 rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_5px_20px_rgba(186,158,255,0.2)] hover:shadow-[0_10px_30px_rgba(186,158,255,0.4)] disabled:opacity-40 disabled:hover:shadow-none transition-all active:scale-[0.98] lg:self-end shrink-0"
        >
          {selectedHousingId && selectedFoodId ? "Launch Tracker >" : "Select Options First"}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 lg:gap-14 pb-12 w-full">
        
        {/* Housing Listings Section */}
        <div className="space-y-5 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold font-headline text-on-surface flex items-center gap-3">
              <Building className="text-secondary w-7 h-7" />
              Hostels Near You
              {loadingDistances && (
                <Loader2 className="w-5 h-5 text-secondary animate-spin" />
              )}
            </h2>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border ${
                showFilters 
                  ? 'bg-secondary/20 border-secondary/40 text-secondary' 
                  : 'bg-surface-container-highest border-outline-variant/30 text-on-surface-variant hover:border-secondary/40 hover:text-secondary'
              }`}
            >
              <Filter className="w-3.5 h-3.5" /> {showFilters ? 'Hide' : 'Filters'}
            </button>
          </div>

          {/* Filter Bar */}
          {showFilters && (
            <div className="glass-morphism rounded-2xl p-5 border border-outline-variant/30 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              {/* Sort By */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Sort By</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: 'score', label: '⭐ Best Match', icon: TrendingUp },
                    { value: 'rating', label: 'Rating', icon: Star },
                    { value: 'distance', label: 'Distance', icon: Navigation },
                    { value: 'time', label: 'Time', icon: Clock },
                    { value: 'price', label: 'Price', icon: IndianRupee }
                  ].map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        sortBy === opt.value
                          ? 'bg-secondary/20 border-secondary/40 text-secondary shadow-[0_0_10px_rgba(255,107,155,0.15)]'
                          : 'bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-secondary/30'
                      }`}
                    >
                      <opt.icon className="w-3 h-3" /> {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min Rating */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                  Minimum Rating: <span className="text-amber-500">{minRating > 0 ? `${minRating}+` : 'Any'}</span>
                </label>
                <div className="flex gap-2">
                  {[0, 3.0, 3.5, 4.0, 4.5].map(val => (
                    <button
                      key={val}
                      onClick={() => setMinRating(val)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        minRating === val
                          ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                          : 'bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-amber-500/30'
                      }`}
                    >
                      {val === 0 ? 'Any' : `${val}+`}
                    </button>
                  ))}
                </div>
              </div>

              {filteredHostels.length === 0 && (
                <div className="flex items-center gap-2 text-xs text-error font-bold bg-error/10 border border-error/20 px-4 py-3 rounded-xl">
                  <AlertCircle className="w-4 h-4" /> No hostels match your filters. Try lowering the minimum rating.
                </div>
              )}
            </div>
          )}

          {/* Loading Skeleton */}
          {loadingDistances && !hostelDistances && (
            <div className="space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="glass-morphism rounded-2xl p-5 border border-outline-variant/30 animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-24 h-20 bg-surface-container-highest rounded-xl shrink-0" />
                    <div className="flex-1 space-y-3">
                      <div className="h-4 bg-surface-container-highest rounded w-3/4" />
                      <div className="h-3 bg-surface-container-highest rounded w-1/2" />
                      <div className="h-3 bg-surface-container-highest rounded w-1/3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Hostel Cards */}
          <div className="space-y-4">
            {filteredHostels.map((item, idx) => {
              const isSelected = selectedHousingId === item.id;
              const isTopPick = top3Ids.has(item.id);
              return (
                <div 
                  key={item.id} 
                  onClick={() => setViewingDetails({ type: 'housing', item })}
                  className={`cursor-pointer glass-morphism p-5 rounded-2xl shadow-lg transition-all duration-300 group relative overflow-hidden ${
                    isSelected ? 'border-secondary shadow-[0_0_20px_rgba(255,107,155,0.15)] ring-1 ring-secondary scale-[1.01]' : 'border-outline-variant/30 hover:border-secondary/50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1'
                  }`}
                >
                  {isSelected && <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none"></div>}
                  
                  <div className="flex gap-4 relative z-10">
                    {/* Thumbnail */}
                    <div className="w-24 h-20 md:w-28 md:h-24 rounded-xl overflow-hidden shrink-0 bg-surface-container-highest relative">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => { e.target.src = ''; e.target.className = 'hidden'; }}
                      />
                      {isTopPick && (
                        <div className="absolute top-1 left-1 flex items-center gap-1 bg-amber-500/90 backdrop-blur-sm text-black px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shadow">
                          <Award className="w-2.5 h-2.5" /> Top
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Name & Score */}
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-base text-on-surface group-hover:text-secondary transition-colors flex items-center gap-2 font-headline truncate pr-2">
                          {item.name}
                          {isSelected && <CheckCircle className="text-secondary w-4 h-4 shrink-0" />}
                        </h3>
                        {item.score != null && (
                          <div className={`shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            item.score >= 70 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                            item.score >= 50 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                            'bg-surface-container-highest text-on-surface-variant border border-outline-variant/30'
                          }`}>
                            <TrendingUp className="w-3 h-3" /> {item.score}
                          </div>
                        )}
                      </div>

                      {/* Metadata row */}
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                        <span className="flex items-center gap-1 bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded-md">
                          <IndianRupee className="w-3 h-3" /> {item.price?.toLocaleString()}/month
                        </span>
                        <span className="flex items-center gap-1 bg-surface-container-lowest px-2 py-0.5 rounded-md text-amber-500">
                          <Star className="w-3 h-3 fill-current" /> {item.rating} ({item.reviewCount})
                        </span>
                        {item.distanceKm != null && (
                          <span className="flex items-center gap-1 bg-surface-container-lowest px-2 py-0.5 rounded-md text-blue-400">
                            <Navigation className="w-3 h-3" /> {item.distanceKm} km
                          </span>
                        )}
                        {item.durationMin != null && (
                          <span className="flex items-center gap-1 bg-surface-container-lowest px-2 py-0.5 rounded-md">
                            <Clock className="w-3 h-3 text-outline" /> {item.durationMin} min
                          </span>
                        )}
                      </div>

                      {/* Amenities preview */}
                      <div className="flex flex-wrap gap-1.5">
                        {item.amenities.slice(0, 3).map(amenity => (
                          <span key={amenity} className="text-[9px] font-bold tracking-wider uppercase border border-outline-variant/30 bg-surface-container-highest text-on-surface-variant px-2 py-0.5 rounded">
                            {amenity}
                          </span>
                        ))}
                        {item.amenities.length > 3 && (
                          <span className="text-[9px] font-bold tracking-wider text-outline px-1">
                            +{item.amenities.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredHostels.length > 0 && (
            <p className="text-center text-[10px] text-on-surface-variant uppercase tracking-widest font-bold opacity-60 pt-2">
              Showing {filteredHostels.length} of {MUMBAI_HOSTELS.length} hostels
            </p>
          )}
        </div>

        {/* Food Listings Section */}
        <div className="space-y-6 w-full">
          <h2 className="text-2xl font-bold font-headline text-on-surface flex items-center gap-3">
            <Utensils className="text-tertiary-fixed w-7 h-7" />
            Recommended Food
          </h2>
          <div className="space-y-5">
            {mockFood.map(item => {
              const isSelected = selectedFoodId === item.id;
              return (
                <div 
                  key={item.id} 
                  onClick={() => setViewingDetails({ type: 'food', item })}
                  className={`cursor-pointer glass-morphism p-6 rounded-3xl shadow-lg transition-all duration-300 group relative overflow-hidden ${
                    isSelected ? 'border-tertiary-fixed shadow-[0_0_20px_rgba(0,238,252,0.15)] ring-1 ring-tertiary-fixed scale-[1.01]' : 'border-outline-variant/30 hover:border-tertiary-fixed/50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1'
                  }`}
                >
                  {isSelected && <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-fixed/10 rounded-full blur-2xl pointer-events-none"></div>}
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <h3 className="font-bold text-lg text-on-surface group-hover:text-tertiary-fixed transition-colors flex items-center gap-3 pr-4 font-headline">
                      {item.name}
                      {isSelected && <CheckCircle className="text-tertiary-fixed w-5 h-5 shrink-0 shadow-[0_0_10px_rgba(0,238,252,0.5)] rounded-full" />}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant relative z-10 mb-4">
                    <div className="bg-surface-container-highest border border-outline-variant/30 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-tertiary-fixed">
                      <IndianRupee className="w-3.5 h-3.5" /> {item.price}/mo
                    </div>
                    <span className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-lg text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /> {item.rating}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-widest border border-outline-variant/40 bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="w-full bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant py-3.5 rounded-2xl font-bold uppercase tracking-widest text-[11px] text-center group-hover:bg-tertiary-fixed/10 group-hover:border-tertiary-fixed/30 group-hover:text-tertiary-fixed transition-colors relative z-10">
                    View Details
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      
    </div>
  );
}

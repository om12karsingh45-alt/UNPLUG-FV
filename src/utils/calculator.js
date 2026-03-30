import { fetchMumbaiAreas } from '../services/dataService';
import { ACCOMMODATION_TYPES, FOOD_PREFS, TRAVEL_MODES } from '../data/mumbai_dummy_data';

// Add Google Maps Distance Matrix Stub
export async function getLiveCommute(origin, destination) {
  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!API_KEY) {
    // Graceful fallback to static estimation if no key exists
    return null; 
  }

  try {
    const res = await fetch(`https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&mode=transit&key=${API_KEY}`);
    const data = await res.json();
    if(data.rows[0].elements[0].status === "OK") {
      return Math.round(data.rows[0].elements[0].duration.value / 60);
    }
  } catch (err) {
    console.error("GMaps API Failed", err);
  }
  return null;
}

// Update calculateCosts to be async and take collegeLocation for GMaps
export async function calculateCosts(budget, accId, foodId, travelId, collegeLocation = "Mumbai") {
  // Fetch from Firebase (or fallback to dummy)
  const MUMBAI_AREAS = await fetchMumbaiAreas();

  const acc = ACCOMMODATION_TYPES.find(a => a.id === accId);
  const food = FOOD_PREFS.find(f => f.id === foodId);
  const travel = TRAVEL_MODES.find(t => t.id === travelId);

  const budgetNum = Number(budget);
  
  const results = await Promise.all(MUMBAI_AREAS.map(async (area) => {
    const rent = Math.round(acc.basePrice * area.rentMultiplier);
    const foodCost = food.costPerMonth;
    const travelCost = travel.costPerMonth;
    const total = rent + foodCost + travelCost;
    
    // Simulate real-time API call mapping Area -> College (if Key configured)
    let liveCommute = null;
    if(collegeLocation) {
        liveCommute = await getLiveCommute(area.name + ", Mumbai", collegeLocation + ", Mumbai");
    }

    const commuteMinsPerDay = liveCommute 
        ? Math.round(liveCommute * 2 * travel.timeMultiplier) // Round trip
        : Math.round(area.baseCommuteMins * travel.timeMultiplier);
    
    return {
      ...area,
      costs: {
        rent,
        food: foodCost,
        travel: travelCost,
        total,
        daily: Math.round(total / 30)
      },
      liveCommuteActive: !!liveCommute,
      commuteMinsPerDay,
      isAffordable: total <= budgetNum,
      savings: budgetNum - total
    };
  }));

  return results.sort((a, b) => {
    if (a.isAffordable !== b.isAffordable) return a.isAffordable ? -1 : 1;
    return a.commuteMinsPerDay - b.commuteMinsPerDay;
  });
}

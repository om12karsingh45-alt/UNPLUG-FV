export const MUMBAI_AREAS = [
  {
    id: 'andheri',
    name: 'Andheri',
    description: 'Bustling western suburb, great connectivity',
    costMultiplier: 1.5,
    rentMultiplier: 1.5,
    averageRentPG: 15000,
    averageRentFlat: 35000,
    commuteToSouthMumbai: 45,
    baseCommuteMins: 45
  },
  {
    id: 'dadar',
    name: 'Dadar',
    description: 'Central hub, premium pricing',
    costMultiplier: 1.8,
    rentMultiplier: 1.8,
    averageRentPG: 20000,
    averageRentFlat: 45000,
    commuteToSouthMumbai: 20,
    baseCommuteMins: 20
  },
  {
    id: 'navi_mumbai',
    name: 'Navi Mumbai',
    description: 'Planned satellite city, spacious but farther',
    costMultiplier: 0.9,
    rentMultiplier: 0.9,
    averageRentPG: 8000,
    averageRentFlat: 18000,
    commuteToSouthMumbai: 75,
    baseCommuteMins: 75
  },
  {
    id: 'thane',
    name: 'Thane',
    description: 'Scenic and more affordable than proper Mumbai',
    costMultiplier: 1.0,
    rentMultiplier: 1.0,
    averageRentPG: 10000,
    averageRentFlat: 20000,
    commuteToSouthMumbai: 60,
    baseCommuteMins: 60
  }
];

export const ACCOMMODATION_TYPES = [
  { id: 'pg', name: 'PG/Guest House', description: 'Includes basic amenities and sometimes food.', basePrice: 10000 },
  { id: 'hostel', name: 'Student Hostel', description: 'Budget-friendly, mostly shared rooms.', basePrice: 6000 },
  { id: 'shared_flat', name: 'Shared Flat', description: 'Rent an apartment with friends.', basePrice: 15000 },
  { id: 'rental_room', name: 'Independent Room', description: 'Total privacy, higher cost.', basePrice: 20000 }
];

export const FOOD_PREFS = [
  { id: 'mess', name: 'Mess/Canteen', costPerMonth: 4000 },
  { id: 'tiffin', name: 'Tiffin Service', costPerMonth: 3500 },
  { id: 'self_cooking', name: 'Self Cooking', costPerMonth: 2500 },
  { id: 'eating_out', name: 'Eating Out', costPerMonth: 8000 }
];

export const TRAVEL_MODES = [
  { id: 'walking', name: 'Walking', costPerMonth: 0, timeMultiplier: 2.5 },
  { id: 'public_transport', name: 'Public Transport', costPerMonth: 800, timeMultiplier: 1.2 },
  { id: 'private_vehicle', name: 'Private Vehicle', costPerMonth: 3000, timeMultiplier: 0.7 },
  { id: 'cab_auto', name: 'Cab or Auto', costPerMonth: 5000, timeMultiplier: 0.8 }
];

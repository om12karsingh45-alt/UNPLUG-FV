// OpenRouteService API integration
// Uses the Matrix API to calculate distance + duration from college to hostels

const ORS_API_KEY = import.meta.env.VITE_ORS_API_KEY;
const ORS_BASE_URL = 'https://api.openrouteservice.org';

/**
 * Calculate distance and duration from a college to multiple hostels
 * using the ORS Matrix API (driving-car profile).
 *
 * @param {{ lat: number, lng: number }} origin - College coordinates
 * @param {Array<{ lat: number, lng: number }>} destinations - Hostel coordinates
 * @returns {Promise<Array<{ distanceKm: number, durationMin: number }>>}
 */
export async function getDistanceMatrix(origin, destinations) {
  try {
    // ORS Matrix API expects [lng, lat] format
    const locations = [
      [origin.lng, origin.lat],
      ...destinations.map(d => [d.lng, d.lat])
    ];

    const response = await fetch(`${ORS_BASE_URL}/v2/matrix/driving-car`, {
      method: 'POST',
      headers: {
        'Authorization': ORS_API_KEY,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        locations,
        sources: [0], // only the college is the source
        destinations: destinations.map((_, i) => i + 1), // all hostels are destinations
        metrics: ['distance', 'duration']
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('ORS API error:', response.status, errorText);
      throw new Error(`ORS API returned ${response.status}`);
    }

    const data = await response.json();

    // data.distances[0] = array of distances from college to each hostel (in meters)
    // data.durations[0] = array of durations from college to each hostel (in seconds)
    const distances = data.distances[0];
    const durations = data.durations[0];

    return destinations.map((_, i) => ({
      distanceKm: parseFloat((distances[i] / 1000).toFixed(1)),
      durationMin: Math.round(durations[i] / 60)
    }));
  } catch (error) {
    console.warn('ORS API failed, falling back to Haversine calculation:', error.message);
    return destinations.map(dest => haversineDistance(origin, dest));
  }
}

/**
 * Haversine formula fallback — calculates straight-line distance
 * and estimates driving time at ~25 km/h average city speed.
 */
function haversineDistance(origin, dest) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(dest.lat - origin.lat);
  const dLng = toRad(dest.lng - origin.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(origin.lat)) * Math.cos(toRad(dest.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = parseFloat((R * c).toFixed(1));
  // Estimate time: Mumbai average city driving ~25 km/h, add 20% for traffic routing
  const durationMin = Math.round((distanceKm / 25) * 60 * 1.2);

  return { distanceKm, durationMin };
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Calculate a recommendation score for a hostel (0-100).
 * 
 * Formula:
 *   score = (normalizedRating × 40) + (normalizedProximity × 30) + (normalizedSpeed × 30)
 *
 * @param {number} rating - Hostel rating (0-5)
 * @param {number} distanceKm - Distance from college in km
 * @param {number} durationMin - Travel time in minutes
 * @param {number} maxDistance - Max distance among all hostels
 * @param {number} maxDuration - Max duration among all hostels
 * @returns {number} Score 0-100
 */
export function calculateRecommendationScore(rating, distanceKm, durationMin, maxDistance, maxDuration) {
  const normalizedRating = rating / 5.0;
  const normalizedProximity = maxDistance > 0 ? 1 - (distanceKm / maxDistance) : 1;
  const normalizedSpeed = maxDuration > 0 ? 1 - (durationMin / maxDuration) : 1;

  const score = (normalizedRating * 40) + (normalizedProximity * 30) + (normalizedSpeed * 30);
  return Math.round(Math.min(100, Math.max(0, score)));
}

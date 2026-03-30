import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { MUMBAI_AREAS } from '../data/mumbai_dummy_data'; // Fallback

export async function fetchMumbaiAreas() {
  // Forced to return dummy data for testing purposes
  return MUMBAI_AREAS;
}

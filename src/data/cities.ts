import type { City } from '../types/huntmyshow';

/**
 * Illustrative Indian cities catalog for C03 City Selection.
 * Venue counts & metro coverage are illustrative placeholders pending founder launch rollout.
 */
export const ILLUSTRATIVE_CITIES: City[] = [
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', popular: true, venueCount: 68 },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', popular: true, venueCount: 94 },
  { id: 'delhi-ncr', name: 'Delhi NCR', state: 'Delhi', popular: true, venueCount: 112 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', popular: true, venueCount: 61 },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', popular: true, venueCount: 54 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', popular: true, venueCount: 47 },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', popular: true, venueCount: 42 },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', popular: true, venueCount: 38 },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', popular: false, venueCount: 24 },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', popular: false, venueCount: 29 },
  { id: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh', popular: false, venueCount: 22 },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', popular: false, venueCount: 12 },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', popular: false, venueCount: 19 },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', popular: false, venueCount: 26 },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', popular: false, venueCount: 18 },
  { id: 'surat', name: 'Surat', state: 'Gujarat', popular: false, venueCount: 21 },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', popular: false, venueCount: 15 },
];

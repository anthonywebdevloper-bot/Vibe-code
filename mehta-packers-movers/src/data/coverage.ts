export interface CoverageArea {
  id: number;
  city: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface City {
  id: number;
  name: string;
  lat: number;
  lng: number;
}

export const coverageAreas: CoverageArea[] = [
  { id: 1, city: 'Delhi', state: 'Delhi', coordinates: { lat: 28.7041, lng: 77.1025 } },
  { id: 2, city: 'Mumbai', state: 'Maharashtra', coordinates: { lat: 19.0760, lng: 72.8777 } },
  { id: 3, city: 'Bengaluru', state: 'Karnataka', coordinates: { lat: 12.9716, lng: 77.5946 } },
  { id: 4, city: 'Hyderabad', state: 'Telangana', coordinates: { lat: 17.3850, lng: 78.4867 } },
  { id: 5, city: 'Chennai', state: 'Tamil Nadu', coordinates: { lat: 13.0827, lng: 80.2707 } },
  { id: 6, city: 'Kolkata', state: 'West Bengal', coordinates: { lat: 22.5726, lng: 88.3639 } },
  { id: 7, city: 'Pune', state: 'Maharashtra', coordinates: { lat: 18.5204, lng: 73.8567 } },
  { id: 8, city: 'Ahmedabad', state: 'Gujarat', coordinates: { lat: 23.0225, lng: 72.5714 } },
  { id: 9, city: 'Jaipur', state: 'Rajasthan', coordinates: { lat: 26.9124, lng: 75.7873 } },
  { id: 10, city: 'Lucknow', state: 'Uttar Pradesh', coordinates: { lat: 26.8467, lng: 80.9462 } },
  { id: 11, city: 'Kanpur', state: 'Uttar Pradesh', coordinates: { lat: 26.4499, lng: 80.3319 } },
  { id: 12, city: 'Noida', state: 'Uttar Pradesh', coordinates: { lat: 28.5355, lng: 77.3910 } },
  { id: 13, city: 'Gurugram', state: 'Haryana', coordinates: { lat: 28.4595, lng: 77.0266 } },
  { id: 14, city: 'Chandigarh', state: 'Chandigarh', coordinates: { lat: 30.7333, lng: 76.7794 } },
  { id: 15, city: 'Surat', state: 'Gujarat', coordinates: { lat: 21.1702, lng: 72.8311 } },
  { id: 16, city: 'Nagpur', state: 'Maharashtra', coordinates: { lat: 21.1458, lng: 79.0882 } },
];

export const majorCities: City[] = [
  { id: 1, name: 'Delhi', lat: 28.7041, lng: 77.1025 },
  { id: 2, name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { id: 3, name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { id: 4, name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
  { id: 5, name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 6, name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { id: 7, name: 'Pune', lat: 18.5204, lng: 73.8567 },
  { id: 8, name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
];

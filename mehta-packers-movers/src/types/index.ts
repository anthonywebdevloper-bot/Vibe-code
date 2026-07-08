export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  review: string;
  image: string;
  date: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface City {
  id: number;
  name: string;
  lat: number;
  lng: number;
}

export interface QuoteFormData {
  fullName: string;
  mobile: string;
  email: string;
  pickupCity: string;
  destinationCity: string;
  houseSize: string;
  movingDate: string;
  message: string;
}

export interface TrackingStatus {
  id: number;
  status: string;
  description: string;
  date: string;
  time: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: any;
}

export interface Stat {
  id: number;
  number: string;
  label: string;
  icon: any;
}

export interface CoverageArea {
  id: number;
  city: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

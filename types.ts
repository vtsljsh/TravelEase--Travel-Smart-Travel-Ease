
export interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
}

export interface TravelPackage {
  id: string;
  destination: string;
  title: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  tags: string[];
  itinerary: ItineraryDay[];
}

export interface GroupPackage {
  id: string;
  destination: string;
  title: string;
  price: number;
  originalPrice: number;
  duration: string;
  image: string;
  inclusions: string[];
  nextDate: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  category: string;
  excerpt: string;
  content: string; 
  author: string;
  readTime: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CustomTripItem {
  dest: string;
  nights: number;
}

export interface TravelerDetails {
  name: string;
  phone: string;
  email: string;
  comment: string;
}

export interface CarHireDetails {
  fromLocation: string;
  toLocation: string;
  date: string;
  time: string;
  passengers: number;
  carClass: 'Sedan' | 'SUV' | 'Luxury' | 'Tempo Traveller';
  name: string;
  phone: string;
  email: string;
}

export interface SuccessStory {
  id: number;
  name: string;
  location: string;
  image: string;
  story: string;
}

export interface MarketTrend {
  destination: string;
  demandLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  multiplier: number;
  reason: string; // e.g., "Christmas Week", "Monsoon Sale"
}

export interface DynamicPrice {
  original: number;
  current: number;
  factors: string[]; // ["Peak Season", "High Demand"]
  trend: 'up' | 'down' | 'stable';
}


import { TravelPackage, BlogPost, SuccessStory, GroupPackage } from './types';

export const BRAND = { 
  name: "travelEase", 
  tagline: "Premium Experiences. Affordable Luxury.",
  email: "vatsal@gmx.com",
  phone: "+91 7069995601"
};

// Month indices (0 = Jan, 11 = Dec)
export const PEAK_SEASONS: Record<string, number[]> = {
  Goa: [10, 11, 0, 1], // Nov, Dec, Jan, Feb
  Andaman: [9, 10, 11, 0, 1, 2, 3], // Oct - Apr
  Kashmir: [3, 4, 5, 11, 0], // Apr-Jun (Summer), Dec-Jan (Snow)
  Kerala: [8, 9, 10, 11, 0, 1, 2], // Sep - Mar
  Rajasthan: [9, 10, 11, 0, 1, 2], // Oct - Mar
  Himachal: [3, 4, 5, 11, 0], // Summer & Winter
  Gujarat: [9, 10, 11, 0, 1], // Winter (Rann Utsav)
  Varanasi: [9, 10, 11, 0, 1, 2], // Winter
  Amritsar: [9, 10, 11, 0, 1, 2], // Winter
  Rishikesh: [2, 3, 4, 5, 8, 9, 10], // Mar-Jun, Sep-Nov
  Manali: [4, 5, 11, 0],
  Kasol: [3, 4, 5],
  McLeodGanj: [3, 4, 5],
  Jaipur: [9, 10, 11, 0, 1, 2],
  Udaipur: [9, 10, 11, 0, 1, 2],
  Pondicherry: [9, 10, 11, 0, 1, 2],
  Coorg: [9, 10, 11, 0, 1, 2, 3, 4, 5],
  Spiti: [5, 6, 7, 8], // Jun-Sep
  Sikkim: [2, 3, 4, 9, 10, 11]
};

// Base images for Destinations - CURATED HIGH END
export const IMAGES = {
  Hero: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2070", // Vibrant Jodhpur/Jaipur Architecture
  About: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2070", // Iconic Taj Mahal
  
  // Destinations - Specific & Realistic
  Goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2070", // Palm trees & beach
  Andaman: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=2070", // Clear blue water
  Kashmir: "https://images.unsplash.com/photo-1566838318109-18c290a6e0df?q=80&w=2070", // Snow/Mountain
  Kerala: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070", // Backwaters boat
  Rajasthan: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070", // Forts
  Himachal: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070", // Mountains/Valleys
  Gujarat: "https://images.unsplash.com/photo-1667849357659-4d373e04362a?q=80&w=2070", // Rann of Kutch - White Desert (Corrected)
  Varanasi: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=2070", // Ghats
  Amritsar: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?q=80&w=2070", // Golden Temple
  Rishikesh: "https://images.unsplash.com/photo-1565354972458-7dc339d62d29?q=80&w=2070", // Suspension Bridge/Ganga
  
  // Blog Images
  Blog1: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070",
  Blog2: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2070",
  Blog3: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070",
  Blog4: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=2070",
  Blog5: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=2070",
  Blog6: "https://images.unsplash.com/photo-1565354972458-7dc339d62d29?q=80&w=2070"
};

export const DESTINATIONS_LIST = ["Goa", "Andaman", "Kashmir", "Kerala", "Rajasthan", "Himachal", "Gujarat", "Varanasi", "Amritsar", "Rishikesh"];

// Updated Group Packages with Exclusive Images
export const GROUP_PACKAGES: GroupPackage[] = [
  {
    id: 'gp1', destination: 'Manali', title: 'Manali Youth Trek & Party', price: 5999, originalPrice: 12000, duration: '4N/5D', 
    image: "https://images.unsplash.com/photo-1593183577558-450f612d5d83?q=80&w=2070", 
    inclusions: ['Volvo Bus', '3 Star Stay', 'DJ Night', 'Bonfire', 'Trek Guide'], nextDate: 'Every Friday'
  },
  {
    id: 'gp2', destination: 'Kasol', title: 'Kasol & Kheerganga Vibes', price: 4999, originalPrice: 9000, duration: '3N/4D', 
    image: "https://images.unsplash.com/photo-1626127117822-7776483cb601?q=80&w=2070", 
    inclusions: ['AC Transfer', 'Riverside Camp', 'Hot Springs', 'Meals', 'Music'], nextDate: 'Every Thursday'
  },
  {
    id: 'gp3', destination: 'Goa', title: 'Goa Backpackers Unite', price: 8999, originalPrice: 15000, duration: '4N/5D', 
    image: "https://images.unsplash.com/photo-1587922546307-776227941871?q=80&w=2070", 
    inclusions: ['Train/Bus', 'Pool Resort', 'Scooty Rental Assistance', 'Club Entry', 'Breakfast'], nextDate: 'Every Wednesday'
  },
  {
    id: 'gp4', destination: 'Rishikesh', title: 'Rafting & Jungle Camp', price: 3499, originalPrice: 7000, duration: '2N/3D', 
    image: "https://images.unsplash.com/photo-1627894006066-b4578b8686d6?q=80&w=2070", 
    inclusions: ['River Rafting 16KM', 'Luxury Tents', 'All Meals', 'Cliff Jumping', 'Bonfire'], nextDate: 'Every Weekend'
  },
  {
    id: 'gp5', destination: 'McLeodGanj', title: 'Triund Trek Weekend', price: 4499, originalPrice: 8500, duration: '2N/3D', 
    image: "https://images.unsplash.com/photo-1610996884641-471249e0b1d3?q=80&w=2070", 
    inclusions: ['Volvo', 'Camping at Top', 'Guide', 'Meals', 'Stargazing'], nextDate: 'Every Friday'
  },
  {
    id: 'gp6', destination: 'Jaipur', title: 'Pink City Royal Group', price: 5499, originalPrice: 11000, duration: '2N/3D', 
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2070", 
    inclusions: ['Heritage Hotel', 'Chokhi Dhani Dinner', 'Fort Tours', 'Guide', 'Transfers'], nextDate: 'Every Saturday'
  },
  {
    id: 'gp7', destination: 'Udaipur', title: 'Lakes & Palaces Budget', price: 6499, originalPrice: 13000, duration: '3N/4D', 
    image: "https://images.unsplash.com/photo-1595262295551-3d2371941655?q=80&w=2070", 
    inclusions: ['Lake View Stay', 'Boat Ride', 'City Palace Ticket', 'Group Dinner', 'Transfers'], nextDate: 'Every Friday'
  },
  {
    id: 'gp8', destination: 'Pondicherry', title: 'French Colony & Beach', price: 7999, originalPrice: 16000, duration: '3N/4D', 
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=2070", 
    inclusions: ['Bangalore Transfer', 'Boutique Stay', 'Cycle Tour', 'Cafe Hopping', 'Scooty'], nextDate: 'Every Thursday'
  },
  {
    id: 'gp9', destination: 'Coorg', title: 'Coffee & Hills Escape', price: 6999, originalPrice: 14000, duration: '3N/4D', 
    image: "https://images.unsplash.com/photo-1550953683-16781226021d?q=80&w=2070", 
    inclusions: ['Plantation Stay', 'Jeep Safari', 'Waterfall Trek', 'Bonfire', 'All Meals'], nextDate: 'Every Friday'
  },
  {
    id: 'gp10', destination: 'Spiti', title: 'Spiti Winter Expedition', price: 16999, originalPrice: 25000, duration: '6N/7D', 
    image: "https://images.unsplash.com/photo-1620921092135-c3359d9c8789?q=80&w=2070", 
    inclusions: ['4x4 SUV', 'Homestays', 'Monastery Tours', 'Oxygen Cylinders', 'Experienced Captain'], nextDate: 'Monthly Batch'
  },
  // Casino Specials
  {
    id: 'gp11', destination: 'Goa', title: 'Casino Royale High Roller', price: 12999, originalPrice: 25000, duration: '3N/4D', 
    image: "https://images.unsplash.com/photo-1605218427368-35b0185e3d72?q=80&w=2070", 
    inclusions: ['5 Star Stay', 'Big Daddy Casino Entry', 'Unlimited Drinks (Casino)', 'Airport Pickup', 'VIP Access'], nextDate: 'On Demand'
  },
  {
    id: 'gp12', destination: 'Sikkim', title: 'Deltin Denzong Gangtok', price: 15999, originalPrice: 30000, duration: '4N/5D', 
    image: "https://images.unsplash.com/photo-1570701564993-e00652af8aa7?q=80&w=2070", 
    inclusions: ['Mountain View Hotel', 'Casino Chips (2k)', 'Nathula Pass Permit', 'Dinner', 'Transfer'], nextDate: 'On Demand'
  }
];

// Updated Packages with Exclusive, Realistic Images
export const PACKAGES: TravelPackage[] = [
  // --- GOA (5 Packages) ---
  { 
    id: 'g1', destination: 'Goa', title: 'Susegad State of Mind', price: 18999, duration: '3N/4D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2070", tags: ["Luxury", "Beach"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Private transfer to 4-star beach resort.' }, { day: 2, title: 'Heritage', desc: 'Old Goa churches & spice farm lunch.' }, { day: 3, title: 'Relaxation', desc: 'Spa day & sunset cruise.' }, { day: 4, title: 'Departure', desc: 'Transfer to airport.' }] 
  },
  { 
    id: 'g2', destination: 'Goa', title: 'North Goa Party Capital', price: 14500, duration: '3N/4D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1572569028738-411a5b89d43d?q=80&w=2070", tags: ["Party", "Adrenaline"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Check-in at lively Anjuna hotel.' }, { day: 2, title: 'Nightlife', desc: 'Entry to top beach club.' }, { day: 3, title: 'Beach Day', desc: 'Watersports combo at Baga.' }, { day: 4, title: 'Departure', desc: 'Recovery breakfast & drop.' }] 
  },
  { 
    id: 'g3', destination: 'Goa', title: 'Latin Quarter Heritage', price: 16500, duration: '3N/4D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1582236873105-0818e95088f1?q=80&w=2070", tags: ["History", "Culture"], 
    itinerary: [{ day: 1, title: 'Fontainhas', desc: 'Stay in a heritage Portuguese home.' }, { day: 2, title: 'Walk', desc: 'Guided cultural walk & Feni tasting.' }, { day: 3, title: 'South Goa', desc: 'Quiet beaches of Palolem.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'g4', destination: 'Goa', title: 'Dudhsagar Jungle Trek', price: 13500, duration: '2N/3D', rating: 4.5, 
    image: "https://images.unsplash.com/photo-1579975096649-e773152b04cb?q=80&w=2070", tags: ["Adventure", "Nature"], 
    itinerary: [{ day: 1, title: 'Jungle Stay', desc: 'Eco-resort near Mollem.' }, { day: 2, title: 'The Falls', desc: 'Jeep safari & trek to waterfalls.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'g5', destination: 'Goa', title: 'Romantic Sunset Sails', price: 28000, duration: '4N/5D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1592345279419-95a17a26b47c?q=80&w=2070", tags: ["Honeymoon", "Romantic"], 
    itinerary: [{ day: 1, title: 'Welcome', desc: 'Private villa with pool.' }, { day: 2, title: 'Yacht', desc: 'Private sunset yacht charter.' }, { day: 3, title: 'Dining', desc: 'Candlelight dinner on the beach.' }, { day: 4, title: 'Leisure', desc: 'Couple spa session.' }, { day: 5, title: 'Departure', desc: 'Luxury transfer.' }] 
  },

  // --- ANDAMAN (5 Packages) ---
  {
    id: 'a1', destination: 'Andaman', title: 'Havelock Island Bliss', price: 32000, duration: '5N/6D', rating: 4.9,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070", tags: ["Luxury", "Beach"],
    itinerary: [{ day: 1, title: 'Port Blair', desc: 'Arrival and Cellular Jail Light & Sound.' }, { day: 2, title: 'Havelock', desc: 'Ferry to Radhanagar Beach resort.' }, { day: 3, title: 'Leisure', desc: 'Beach picnic and sunset.' }, { day: 4, title: 'Neil Island', desc: 'Day trip to Neil.' }, { day: 5, title: 'Port Blair', desc: 'Shopping and return.' }, { day: 6, title: 'Departure', desc: 'Transfer.' }]
  },
  {
    id: 'a2', destination: 'Andaman', title: 'Deep Blue Dive', price: 28500, duration: '5N/6D', rating: 4.8,
    image: "https://images.unsplash.com/photo-1582967788606-a171f1080ca8?q=80&w=2070", tags: ["Adventure", "Water Sports"],
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Port Blair check-in.' }, { day: 2, title: 'Havelock', desc: 'Transfer to dive resort.' }, { day: 3, title: 'Scuba', desc: 'Scuba dive at Elephant Beach.' }, { day: 4, title: 'Snorkel', desc: 'Guided snorkeling session.' }, { day: 5, title: 'Relax', desc: 'Massage and leisure.' }, { day: 6, title: 'Departure', desc: 'Transfer.' }]
  },
  {
    id: 'a3', destination: 'Andaman', title: 'Colonial History Trail', price: 21000, duration: '4N/5D', rating: 4.5,
    image: "https://images.unsplash.com/photo-1584346747372-f1d227b61d36?q=80&w=2070", tags: ["History", "Culture"],
    itinerary: [{ day: 1, title: 'Port Blair', desc: 'Cellular Jail extensive tour.' }, { day: 2, title: 'Ross Island', desc: 'Ruins of British capital.' }, { day: 3, title: 'Museums', desc: 'Anthropological and Naval museums.' }, { day: 4, title: 'Local Life', desc: 'Aberdeen Bazaar walk.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }]
  },
  {
    id: 'a4', destination: 'Andaman', title: 'Neil Island Solitude', price: 26000, duration: '4N/5D', rating: 4.7,
    image: "https://images.unsplash.com/photo-1619118335342-632298c4d125?q=80&w=2070", tags: ["Honeymoon", "Nature"],
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Direct transfer to Neil Island.' }, { day: 2, title: 'Beaches', desc: 'Laxmanpur and Bharatpur beaches.' }, { day: 3, title: 'Natural Bridge', desc: 'Sunrise walk to rock formations.' }, { day: 4, title: 'Havelock', desc: 'Overnight in Havelock.' }, { day: 5, title: 'Departure', desc: 'Ferry and flight.' }]
  },
  {
    id: 'a5', destination: 'Andaman', title: 'Island Hopping Budget', price: 34000, duration: '6N/7D', rating: 4.6,
    image: "https://images.unsplash.com/photo-1590013330461-464858db194a?q=80&w=2070", tags: ["Adventure"],
    itinerary: [{ day: 1, title: 'Welcome', desc: 'Port Blair arrival.' }, { day: 2, title: 'Island 1', desc: 'Explore uninhabited islands.' }, { day: 3, title: 'Fishing', desc: 'Local fishing experience.' }, { day: 4, title: 'Baratang', desc: 'Limestone caves tour.' }, { day: 5, title: 'Rangat', desc: 'Mangrove walkways.' }, { day: 6, title: 'Port Blair', desc: 'Dinner.' }, { day: 7, title: 'Departure', desc: 'Transfer.' }]
  },

  // --- KASHMIR (5 Packages) ---
  { 
    id: 'k1', destination: 'Kashmir', title: 'Paradise Regained', price: 24500, duration: '5N/6D', rating: 5.0, 
    image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=2070", tags: ["Honeymoon", "Romantic"], 
    itinerary: [{ day: 1, title: 'Srinagar', desc: 'Houseboat check-in.' }, { day: 2, title: 'Sonmarg', desc: 'Meadow of Gold day trip.' }, { day: 3, title: 'Gulmarg', desc: 'Gondola ride.' }, { day: 4, title: 'Pahalgam', desc: 'Saffron fields.' }, { day: 5, title: 'Leisure', desc: 'Private picnic.' }, { day: 6, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'k2', destination: 'Kashmir', title: 'Gulmarg Ski Adventure', price: 29000, duration: '5N/6D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1615645733857-4148405523df?q=80&w=2070", tags: ["Adventure", "Snow"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Transfer to Gulmarg.' }, { day: 2, title: 'Skiing', desc: 'Skiing lessons.' }, { day: 3, title: 'Apharwat', desc: 'Peak excursion.' }, { day: 4, title: 'Srinagar', desc: 'Return to city.' }, { day: 5, title: 'Shopping', desc: 'Pashmina shopping.' }, { day: 6, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'k3', destination: 'Kashmir', title: 'Houseboat Experience', price: 16000, duration: '3N/4D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1562602737-0836511d7311?q=80&w=2070", tags: ["Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Welcome', desc: 'Welcome Kahwa on Nigeen Lake.' }, { day: 2, title: 'Floating Market', desc: 'Early morning vegetable market.' }, { day: 3, title: 'Gardens', desc: 'Mughal Gardens tour.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'k4', destination: 'Kashmir', title: 'Spiritual Yatra', price: 19500, duration: '4N/5D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f9998e2?q=80&w=2070", tags: ["Spiritual", "History"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Srinagar check-in.' }, { day: 2, title: 'Shankaracharya', desc: 'Hilltop temple visit.' }, { day: 3, title: 'Kheer Bhawani', desc: 'Temple excursion.' }, { day: 4, title: 'Old City', desc: 'Jamia Masjid and shrines.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'k5', destination: 'Kashmir', title: 'Great Lakes Trek', price: 22000, duration: '6N/7D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1518331483807-f6adc0e1ad6b?q=80&w=2070", tags: ["Adventure", "Nature"], 
    itinerary: [{ day: 1, title: 'Base Camp', desc: 'Sonmarg arrival.' }, { day: 2, title: 'Nichnai', desc: 'Trek begins.' }, { day: 3, title: 'Vishansar', desc: 'Lake camping.' }, { day: 4, title: 'Gadsar', desc: 'Pass crossing.' }, { day: 5, title: 'Satsar', desc: 'Seven lakes.' }, { day: 6, title: 'Gangabal', desc: 'Twin lakes.' }, { day: 7, title: 'Departure', desc: 'Transfer.' }] 
  },

  // --- KERALA (5 Packages) ---
  { 
    id: 'kr1', destination: 'Kerala', title: 'Backwater Romance', price: 21000, duration: '4N/5D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=2070", tags: ["Romantic", "Luxury"], 
    itinerary: [{ day: 1, title: 'Cochin', desc: 'Colonial Fort Kochi tour.' }, { day: 2, title: 'Kumarakom', desc: 'Lake resort stay.' }, { day: 3, title: 'Alleppey', desc: 'Private houseboat cruise.' }, { day: 4, title: 'Marari', desc: 'Beach relaxation.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'kr2', destination: 'Kerala', title: 'Munnar Tea Trails', price: 15500, duration: '3N/4D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=2070", tags: ["Nature", "Mountains"], 
    itinerary: [{ day: 1, title: 'Munnar', desc: 'Drive through waterfalls.' }, { day: 2, title: 'Estates', desc: 'Tea museum and tasting.' }, { day: 3, title: 'Trek', desc: 'Meesapulimala trek.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'kr3', destination: 'Kerala', title: 'Ayurveda Rejuvenation', price: 35000, duration: '7N/8D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1512641406448-6574e777bec6?q=80&w=2070", tags: ["Wellness", "Luxury"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Consultation with Vaidya.' }, { day: 2, title: 'Therapy', desc: 'Abhyanga massage.' }, { day: 3, title: 'Yoga', desc: 'Sunrise yoga and diet.' }, { day: 4, title: 'Shirodhara', desc: 'Oil treatment.' }, { day: 5, title: 'Meditation', desc: 'Mindfulness session.' }, { day: 6, title: 'Detox', desc: 'Herbal baths.' }, { day: 7, title: 'Rest', desc: 'Leisure.' }, { day: 8, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'kr4', destination: 'Kerala', title: 'Thekkady Wilderness', price: 14000, duration: '3N/4D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1579621319766-3d3f9746d03d?q=80&w=2070", tags: ["Wildlife", "Adventure"], 
    itinerary: [{ day: 1, title: 'Periyar', desc: 'Jungle lodge check-in.' }, { day: 2, title: 'Safari', desc: 'Boat safari and bamboo rafting.' }, { day: 3, title: 'Spice Walk', desc: 'Plantation tour.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'kr5', destination: 'Kerala', title: 'Varkala Cliff Hanger', price: 12500, duration: '3N/4D', rating: 4.5, 
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2070", tags: ["Beach", "Party"], 
    itinerary: [{ day: 1, title: 'Varkala', desc: 'Cliff-top resort.' }, { day: 2, title: 'Beach', desc: 'Surfing lessons.' }, { day: 3, title: 'Cafes', desc: 'Explore hippie cafes.' }, { day: 4, title: 'Departure', desc: 'Trivandrum drop.' }] 
  },

  // --- RAJASTHAN (5 Packages) ---
  { 
    id: 'r1', destination: 'Rajasthan', title: 'Udaipur Lake Romance', price: 26000, duration: '3N/4D', rating: 5.0, 
    image: "https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=2070", tags: ["Luxury", "Romantic", "Honeymoon"], 
    itinerary: [{ day: 1, title: 'Lake Pichola', desc: 'Boat ride to Jagmandir.' }, { day: 2, title: 'City Palace', desc: 'Museum tour.' }, { day: 3, title: 'Dinner', desc: 'Rooftop dinner overlooking lake.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'r2', destination: 'Rajasthan', title: 'Jaisalmer Desert Nights', price: 16500, duration: '3N/4D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1605658661642-1e7d2d05779a?q=80&w=2070", tags: ["Adventure", "Culture"], 
    itinerary: [{ day: 1, title: 'Jaisalmer', desc: 'Golden Fort tour.' }, { day: 2, title: 'Dunes', desc: 'Jeep safari to Sam Dunes.' }, { day: 3, title: 'Camping', desc: 'Swiss tent stay with folk dance.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'r3', destination: 'Rajasthan', title: 'Ranthambore Tiger Trail', price: 24000, duration: '3N/4D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1627552245715-77d79bbf6fe2?q=80&w=2070", tags: ["Wildlife", "Nature"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Resort check-in.' }, { day: 2, title: 'Safari', desc: 'Morning and evening tiger safaris.' }, { day: 3, title: 'Fort', desc: 'Ranthambore Fort hike.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'r4', destination: 'Rajasthan', title: 'Jaipur Pink City', price: 14000, duration: '3N/4D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1524230659092-07f99a75c013?q=80&w=2070", tags: ["History", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Pink City', desc: 'Hawa Mahal and bazaars.' }, { day: 2, title: 'Amber', desc: 'Fort visit.' }, { day: 3, title: 'Astronomy', desc: 'Jantar Mantar tour.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'r5', destination: 'Rajasthan', title: 'Blue City Memoirs', price: 17000, duration: '3N/4D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1534234527848-831d68374a8d?q=80&w=2070", tags: ["Culture", "History"], 
    itinerary: [{ day: 1, title: 'Jodhpur', desc: 'Heritage hotel welcome.' }, { day: 2, title: 'Mehrangarh', desc: 'Fort tour.' }, { day: 3, title: 'Bishnoi', desc: 'Village safari.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },

  // --- HIMACHAL (5 Packages) ---
  { 
    id: 'hm1', destination: 'Himachal', title: 'Shimla Colonial Charm', price: 13500, duration: '3N/4D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1562649846-ab413c9e66fd?q=80&w=2070", tags: ["History", "Mountains"], 
    itinerary: [{ day: 1, title: 'Mall Road', desc: 'Evening stroll.' }, { day: 2, title: 'Heritage', desc: 'Viceregal Lodge tour.' }, { day: 3, title: 'Nature', desc: 'Jakhu Temple hike.' }, { day: 4, title: 'Departure', desc: 'Toy train ride.' }] 
  },
  { 
    id: 'hm2', destination: 'Himachal', title: 'Manali Snow Adventure', price: 15500, duration: '4N/5D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070", tags: ["Adventure", "Snow"], 
    itinerary: [{ day: 1, title: 'Manali', desc: 'Old Manali cafes.' }, { day: 2, title: 'Solang', desc: 'Paragliding and ATV.' }, { day: 3, title: 'Rohtang', desc: 'Snow point visit.' }, { day: 4, title: 'Relax', desc: 'Vashisht hot springs.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'hm3', destination: 'Himachal', title: 'Spiti Valley Expedition', price: 23000, duration: '7N/8D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=2070", tags: ["Adventure", "Nature"], 
    itinerary: [{ day: 1, title: 'Shimla', desc: 'Start point.' }, { day: 2, title: 'Kalpa', desc: 'Kinnaur Kailash view.' }, { day: 3, title: 'Tabo', desc: 'Oldest monastery.' }, { day: 4, title: 'Kaza', desc: 'Key monastery.' }, { day: 5, title: 'Langza', desc: 'Fossil hunting.' }, { day: 6, title: 'Chandratal', desc: 'Lake camping.' }, { day: 7, title: 'Manali', desc: 'Pass crossing.' }, { day: 8, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'hm4', destination: 'Himachal', title: 'Dharamshala Spiritual', price: 12000, duration: '3N/4D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1576487248866-ea2b79b8a0a6?q=80&w=2070", tags: ["Spiritual", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'McLeod Ganj', desc: 'Tibetan market.' }, { day: 2, title: 'Temple', desc: 'Dalai Lama Temple.' }, { day: 3, title: 'Trek', desc: 'Triund trek.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'hm5', destination: 'Himachal', title: 'Dalhousie Quietude', price: 14000, duration: '3N/4D', rating: 4.5, 
    image: "https://images.unsplash.com/photo-1605649487215-285f33880651?q=80&w=2070", tags: ["Nature", "Romantic"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Colonial bungalow stay.' }, { day: 2, title: 'Khajjiar', desc: 'Mini Switzerland picnic.' }, { day: 3, title: 'Chamera', desc: 'Lake boating.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },

  // --- GUJARAT (5 Packages) ---
  { 
    id: 'gj1', destination: 'Gujarat', title: 'Rann Utsav Joy', price: 18500, duration: '3N/4D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1667849357659-4d373e04362a?q=80&w=2070", tags: ["Culture", "Festival"], // White Desert
    itinerary: [{ day: 1, title: 'Tent City', desc: 'Royal tent check-in.' }, { day: 2, title: 'White Desert', desc: 'Moonlight camel safari.' }, { day: 3, title: 'Crafts', desc: 'Nirona village art.' }, { day: 4, title: 'Departure', desc: 'Bhuj transfer.' }] 
  },
  { 
    id: 'gj2', destination: 'Gujarat', title: 'Gir Lion Kingdom', price: 16000, duration: '2N/3D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1615456569109-0d31e9c9dc66?q=80&w=2070", tags: ["Wildlife", "Nature"], // Lions
    itinerary: [{ day: 1, title: 'Jungle Lodge', desc: 'Resort stay.' }, { day: 2, title: 'Safari', desc: 'Morning lion safari.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'gj3', destination: 'Gujarat', title: 'Statue of Unity', price: 11000, duration: '2N/3D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1592350702888-2921966a0149?q=80&w=2070", tags: ["Modern", "History", "Budget"], 
    itinerary: [{ day: 1, title: 'Arrival', desc: 'Tent city stay.' }, { day: 2, title: 'Statue', desc: 'Viewing gallery and laser show.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'gj4', destination: 'Gujarat', title: 'Somnath & Dwarka', price: 14500, duration: '4N/5D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1582556361250-13f50875080e?q=80&w=2070", tags: ["Spiritual", "History"], 
    itinerary: [{ day: 1, title: 'Dwarka', desc: 'Dwarkadhish temple.' }, { day: 2, title: 'Bet Dwarka', desc: 'Island ferry.' }, { day: 3, title: 'Porbandar', desc: 'Gandhi Kirti Mandir.' }, { day: 4, title: 'Somnath', desc: 'Jyotirlinga darshan.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'gj5', destination: 'Gujarat', title: 'Ahmedabad Heritage', price: 9000, duration: '2N/3D', rating: 4.5, 
    image: "https://images.unsplash.com/photo-1593365825000-02559ccb7804?q=80&w=2070", tags: ["Culture", "Food", "Budget"], 
    itinerary: [{ day: 1, title: 'Old City', desc: 'Heritage walk.' }, { day: 2, title: 'Textiles', desc: 'Calico Museum.' }, { day: 3, title: 'Departure', desc: 'Food tasting and drop.' }] 
  },

  // --- VARANASI (5 Packages) ---
  { 
    id: 'sp1', destination: 'Varanasi', title: 'Ganga Aarti Experience', price: 9500, duration: '2N/3D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=2070", tags: ["Spiritual", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Evening', desc: 'Private boat for Aarti.' }, { day: 2, title: 'Morning', desc: 'Sunrise boat ride and temple tour.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'sp2', destination: 'Varanasi', title: 'Sarnath Buddhist Trail', price: 8500, duration: '2N/3D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1571595293294-6b2158862f92?q=80&w=2070", tags: ["History", "Spiritual", "Budget"], 
    itinerary: [{ day: 1, title: 'Sarnath', desc: 'Dhamek Stupa and museum.' }, { day: 2, title: 'Varanasi', desc: 'City tour.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'sp3', destination: 'Varanasi', title: 'Luxury River Cruise', price: 28000, duration: '3N/4D', rating: 5.0, 
    image: "https://images.unsplash.com/photo-1592635196013-70f99335f63d?q=80&w=2070", tags: ["Luxury", "Romantic"], 
    itinerary: [{ day: 1, title: 'Boarding', desc: 'Luxury cruise check-in.' }, { day: 2, title: 'Sailing', desc: 'Views of the Ghats from water.' }, { day: 3, title: 'Villages', desc: 'Rural excursion.' }, { day: 4, title: 'Departure', desc: 'Disembark.' }] 
  },
  { 
    id: 'sp4', destination: 'Varanasi', title: 'Culinary Streets', price: 7500, duration: '2N/3D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=2070", tags: ["Food", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Kachori Gali', desc: 'Breakfast food walk.' }, { day: 2, title: 'Sweets', desc: 'Malaiyyo and Rabri tasting.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'sp5', destination: 'Varanasi', title: 'Akhada & Music', price: 10500, duration: '2N/3D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1604505432098-b649514e820a?q=80&w=2070", tags: ["Culture", "History"], 
    itinerary: [{ day: 1, title: 'Wrestlers', desc: 'Visit traditional wrestling Akhada.' }, { day: 2, title: 'Music', desc: 'Classical music concert.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },

  // --- AMRITSAR (5 Packages) ---
  { 
    id: 'am1', destination: 'Amritsar', title: 'Golden Temple Solace', price: 8000, duration: '2N/3D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?q=80&w=2070", tags: ["Spiritual", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Darshan', desc: 'Golden Temple visit.' }, { day: 2, title: 'Seva', desc: 'Community kitchen service.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'am2', destination: 'Amritsar', title: 'Wagah Border VIP', price: 7500, duration: '2N/3D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1610444583626-444a83857503?q=80&w=2070", tags: ["History", "Patriotism", "Budget"], 
    itinerary: [{ day: 1, title: 'Border', desc: 'VIP seats for ceremony.' }, { day: 2, title: 'War Memorial', desc: 'Museum visit.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'am3', destination: 'Amritsar', title: 'Punjab Farm Life', price: 11000, duration: '2N/3D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1596483547466-419b7ce2b4d9?q=80&w=2070", tags: ["Nature", "Culture"], 
    itinerary: [{ day: 1, title: 'Farm Stay', desc: 'Stay in a farmhouse.' }, { day: 2, title: 'Activities', desc: 'Tractor ride and cooking.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'am4', destination: 'Amritsar', title: 'Partition History', price: 6500, duration: '2N/3D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1582236353846-9a22f462553e?q=80&w=2070", tags: ["History", "Education", "Budget"], 
    itinerary: [{ day: 1, title: 'Museum', desc: 'Partition Museum tour.' }, { day: 2, title: 'Jallianwala', desc: 'Bagh visit.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'am5', destination: 'Amritsar', title: 'Amritsar Food Safari', price: 7000, duration: '2N/3D', rating: 5.0, 
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=2070", tags: ["Food", "Culture", "Budget"], 
    itinerary: [{ day: 1, title: 'Kulcha', desc: 'Famous Kulcha lunch.' }, { day: 2, title: 'Fish', desc: 'Amritsari fish fry dinner.' }, { day: 3, title: 'Departure', desc: 'Lassi and leave.' }] 
  },

  // --- RISHIKESH (5 Packages) ---
  { 
    id: 'ri1', destination: 'Rishikesh', title: 'Yoga & Salvation', price: 12000, duration: '4N/5D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070", tags: ["Wellness", "Spiritual"], 
    itinerary: [{ day: 1, title: 'Ashram', desc: 'Check-in and meditation.' }, { day: 2, title: 'Yoga', desc: 'Sunrise yoga by Ganges.' }, { day: 3, title: 'Aarti', desc: 'Evening ceremony.' }, { day: 4, title: 'Detox', desc: 'Sattvic diet.' }, { day: 5, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'ri2', destination: 'Rishikesh', title: 'White Water Thrills', price: 9000, duration: '2N/3D', rating: 4.9, 
    image: "https://images.unsplash.com/photo-1530263628469-659779df30dc?q=80&w=2070", tags: ["Adventure", "Water Sports", "Budget"], 
    itinerary: [{ day: 1, title: 'Camp', desc: 'Riverside camp.' }, { day: 2, title: 'Rafting', desc: '16km rapid run.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'ri3', destination: 'Rishikesh', title: 'Adrenaline Rush', price: 11000, duration: '2N/3D', rating: 4.8, 
    image: "https://images.unsplash.com/photo-1506422748879-887454c9cd59?q=80&w=2070", tags: ["Adventure", "Adrenaline"], 
    itinerary: [{ day: 1, title: 'Jumpin Heights', desc: 'Bungee jumping.' }, { day: 2, title: 'Flying Fox', desc: 'Zipline tour.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'ri4', destination: 'Rishikesh', title: 'Luxury Glamping', price: 18000, duration: '3N/4D', rating: 4.7, 
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070", tags: ["Luxury", "Nature"], 
    itinerary: [{ day: 1, title: 'Glamp', desc: 'AC Luxury tent.' }, { day: 2, title: 'Spa', desc: 'Ayurvedic massage.' }, { day: 3, title: 'Music', desc: 'Bonfire and live music.' }, { day: 4, title: 'Departure', desc: 'Transfer.' }] 
  },
  { 
    id: 'ri5', destination: 'Rishikesh', title: 'Beatles & Cafes', price: 8500, duration: '2N/3D', rating: 4.6, 
    image: "https://images.unsplash.com/photo-1605658661642-1e7d2d05779a?q=80&w=2070", tags: ["Culture", "History", "Budget"], 
    itinerary: [{ day: 1, title: 'Ashram', desc: 'Beatles Ashram tour.' }, { day: 2, title: 'Cafes', desc: 'Cafe hopping in Tapovan.' }, { day: 3, title: 'Departure', desc: 'Transfer.' }] 
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 1,
    title: "The Unseen Beauty of Kashmir in Winter",
    date: "Dec 15, 2024",
    image: IMAGES.Blog1,
    category: "Nature",
    excerpt: "Discover why winter in Kashmir is a magical experience beyond just skiing in Gulmarg.",
    content: "Kashmir in winter is a wonderland. The Dal Lake freezes partially, creating a mesmerizing view...",
    author: "Aditi Sharma",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Goa Beyond Beaches: A Cultural Dive",
    date: "Jan 10, 2025",
    image: IMAGES.Blog2,
    category: "Culture",
    excerpt: "Explore the Portuguese heritage, fontainhas, and the spice plantations of Goa.",
    content: "While Goa is famous for its beaches, the real soul lies in its villages...",
    author: "Rohan Mehta",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Rajasthan's Forts: A Walk Through History",
    date: "Feb 05, 2025",
    image: IMAGES.Blog3,
    category: "History",
    excerpt: "From Amber to Mehrangarh, a journey through the majestic forts of Rajasthan.",
    content: "Rajasthan is the land of kings, and nothing speaks of its grandeur more than its forts...",
    author: "Sanya Gupta",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Spiritual Awakening in Varanasi",
    date: "Mar 12, 2025",
    image: IMAGES.Blog4,
    category: "Spiritual",
    excerpt: "Experiencing the Ganga Aarti and the timeless streets of Kashi.",
    content: "Varanasi is not just a city; it's an experience that changes you...",
    author: "Vikram Singh",
    readTime: "5 min read"
  },
  {
    id: 5,
    title: "Kerala's Backwaters: A Serene Escape",
    date: "Apr 20, 2025",
    image: IMAGES.Blog5,
    category: "Relaxation",
    excerpt: "Living on a houseboat in Alleppey is the ultimate detox for the soul.",
    content: "The silence of the backwaters is broken only by the chirping of birds...",
    author: "Meera Nair",
    readTime: "4 min read"
  },
  {
    id: 6,
    title: "Adventure in Rishikesh",
    date: "May 15, 2025",
    image: IMAGES.Blog6,
    category: "Adventure",
    excerpt: "Rafting, Bungee Jumping, and Camping by the Ganga.",
    content: "For adrenaline junkies, Rishikesh is the ultimate playground...",
    author: "Arjun Kapoor",
    readTime: "5 min read"
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 1,
    name: "Anjali & Rahul",
    location: "Kashmir Honeymoon",
    image: "https://images.unsplash.com/photo-1623594028682-140bece2478d?q=80&w=2070",
    story: "The houseboat stay in Srinagar was magical. travelEase arranged everything perfectly, from the shikara ride to the candlelit dinner. Truly a memorable honeymoon."
  },
  {
    id: 2,
    name: "The Mehta Family",
    location: "Rajasthan Tour",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070",
    story: "Traveling with kids can be tough, but the team made it seamless. The car was comfortable, and the hotels were kid-friendly. We loved the desert camp in Jaisalmer!"
  },
  {
    id: 3,
    name: "Sneha P.",
    location: "Goa Girls Trip",
    image: "https://images.unsplash.com/photo-1526463997232-a567639f72db?q=80&w=2070",
    story: "Best budget trip ever! We got a luxury villa at a steal price. The concierge helped us with club bookings and scooty rentals. Highly recommended."
  }
];

const tourPackages = [
  {
    id: 'coorg-3n4d',
    title: 'Coorg Coffee Trail',
    state: 'karnataka',
    duration: '3N/4D',
    price: 12999,
    themeClass: 'bg-dest-coorg',
    image: 'https://images.unsplash.com/photo-1596700021671-897b20eb38eb?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1596700021671-897b20eb38eb?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Misty hills, coffee estates & waterfalls',
    itinerary: {
      '3N/4D': [
        { day: 1, title: 'Arrival & Madikeri', desc: 'Arrive in Coorg and check-in to your resort. Evening at Raja\'s Seat.' },
        { day: 2, title: 'Abbey Falls & Coffee Plantation', desc: 'Visit the stunning Abbey Falls and take a guided coffee estate tour.' },
        { day: 3, title: 'Dubare Elephant Camp', desc: 'Spend time with elephants and enjoy river rafting.' },
        { day: 4, title: 'Departure', desc: 'Check-out after breakfast and head back home.' }
      ]
    },
    inclusions: ['Luxury Resort stay', 'Guided plantation tour', 'Private AC vehicle', 'Breakfast & Dinner'],
    exclusions: ['Airfare/Train', 'Jeep Safari fees', 'Personal expenses'],
    whatToCarry: ['Comfortable walking shoes', 'Light woolens (Dec-Feb)', 'Umbrella/Raincoat', 'Flashlight', 'Sunscreen'],
    whatNotToCarry: ['Heavy luggage', 'Plastic bags', 'Loud speakers', 'Cigarettes/Alcohol in restricted areas']
  },
  {
    id: 'wayanad-wild-2n3d',
    title: 'Wayanad Wild',
    state: 'kerala',
    duration: '2N/3D',
    price: 11000,
    themeClass: 'bg-dest-munnar',
    image: 'https://images.unsplash.com/photo-1549487961-46bbced9ea96?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1549487961-46bbced9ea96?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Nature, Caves & Waterfalls',
    itinerary: {
      '2N/3D': [
        { day: 1, title: 'Arrival', desc: 'Check-in. Visit Pookode Lake and Lakkidi Viewpoint.' },
        { day: 2, title: 'Edakkal & Soochipara', desc: 'Trek to Edakkal Caves and enjoy Soochipara Waterfalls.' },
        { day: 3, title: 'Departure', desc: 'Visit Banasura Sagar Dam and depart.' }
      ]
    },
    inclusions: ['Hotel stay', 'Breakfast', 'Transport'],
    exclusions: ['Jeep safari', 'Meals'],
    whatToCarry: ['Trekking shoes', 'Insect repellent', 'Water bottle', 'ID Proof'],
    whatNotToCarry: ['Expensive jewelry', 'Large radios']
  },
  {
    id: 'munnar-magic-3n4d',
    title: 'Munnar Magic',
    state: 'kerala',
    duration: '3N/4D',
    price: 14500,
    themeClass: 'bg-dest-munnar',
    image: 'https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Tea Gardens & Misty Valleys',
    itinerary: {
      '3N/4D': [
        { day: 1, title: 'Cochin to Munnar', desc: 'Scenic drive with stops at Cheeyappara and Valara waterfalls.' },
        { day: 2, title: 'Munnar Sightseeing', desc: 'Eravikulam National Park, Mattupetty Dam, and Echo Point.' },
        { day: 3, title: 'Tea Estate Trail', desc: 'Visit Tea Museum and stroll through local markets.' },
        { day: 4, title: 'Departure', desc: 'Drive back to Cochin.' }
      ]
    },
    inclusions: ['Accommodation', 'Breakfast', 'AC Transport'],
    exclusions: ['Entry tickets'],
    whatToCarry: ['Warm clothes', 'Camera', 'Cotton wear for day', 'Power bank'],
    whatNotToCarry: ['Heavy suitcases', 'Pets']
  },
  {
    id: 'alleppey-houseboat-1n2d',
    title: 'Backwater Bliss',
    state: 'kerala',
    duration: '1N/2D',
    price: 8999,
    themeClass: 'bg-dest-alleppey',
    image: 'https://images.unsplash.com/photo-1589982840479-78836ecb2478?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1589982840479-78836ecb2478?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Overnight Houseboat Cruise in Alleppey',
    itinerary: {
      '1N/2D': [
        { day: 1, title: 'Board Houseboat', desc: 'Check-in at 12 PM. Cruise through Vembanad Lake. Traditional Kerala lunch.' },
        { day: 2, title: 'Morning Cruise & Checkout', desc: 'Breakfast on board. Disembark at 9 AM.' }
      ]
    },
    inclusions: ['Exclusive Houseboat', 'All meals', 'AC in bedroom'],
    exclusions: ['Transfers to Alleppey'],
    whatToCarry: ['Light summer clothes', 'Mosquito repellent', 'Sunglasses'],
    whatNotToCarry: ['Valuables', 'Plastics']
  },
  {
    id: 'hampi-heritage-2n3d',
    title: 'Hampi Heritage',
    state: 'karnataka',
    duration: '2N/3D',
    price: 12000,
    themeClass: 'bg-dest-hampi',
    image: 'https://images.unsplash.com/photo-1620619767323-b95a8998defa?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1620619767323-b95a8998defa?auto=format&fit=crop&w=1600&q=80',
    tagline: 'Ruins of Vijayanagara',
    itinerary: {
      '2N/3D': [
        { day: 1, title: 'Arrival', desc: 'Visit Virupaksha Temple and sunset at Hemakuta Hill.' },
        { day: 2, title: 'Ruins Exploration', desc: 'Vittala Temple, Stone Chariot, Lotus Mahal, Elephant Stables.' },
        { day: 3, title: 'Departure', desc: 'Visit Tungabhadra Dam and depart.' }
      ]
    },
    inclusions: ['Hotel', 'Breakfast', 'Local Transport'],
    exclusions: ['Entry tickets'],
    whatToCarry: ['Sun hat', 'Sturdy walking shoes', 'Cotton clothes', 'Electrolytes'],
    whatNotToCarry: ['Drone (without permit)', 'Alcohol']
  },
  {
    id: 'kodaikanal-retreat-3n4d',
    title: 'Kodaikanal Retreat',
    state: 'tamilnadu',
    duration: '3N/4D',
    price: 13500,
    themeClass: 'bg-dest-ooty',
    image: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=1600&q=80',
    tagline: 'The Princess of Hill Stations',
    itinerary: {
      '3N/4D': [
        { day: 1, title: 'Arrival', desc: 'Arrive in Kodaikanal. Boating at Kodai Lake.' },
        { day: 2, title: 'Pine Forest & Pillars', desc: 'Visit Pine Forest, Pillar Rocks, and Coaker\'s Walk.' },
        { day: 3, title: 'Berijam Lake', desc: 'Excursion to the serene Berijam Lake.' },
        { day: 4, title: 'Departure', desc: 'Return journey.' }
      ]
    },
    inclusions: ['Hotel accommodation', 'Breakfast', 'Transport'],
    exclusions: ['Entry fees'],
    whatToCarry: ['Sweaters/Jackets', 'Boating attire', 'Personal medicines'],
    whatNotToCarry: ['Throwaway plastics', 'Loud horns']
  }
];

if (typeof window !== 'undefined') {
  window.tourPackages = tourPackages;
}

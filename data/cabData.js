const cabData = {
  mini: [
    { name: 'Maruti Swift Dzire', seats: 4, type: 'Hatchback • AC', price: '₹12/km', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80', description: 'Perfect for local city drives and couples.' },
    { name: 'Toyota Glanza', seats: 4, type: 'Hatchback • AC', price: '₹12/km', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80', description: 'Reliable and fuel-efficient for short weekend trips.' }
  ],
  sedan: [
    { name: 'Toyota Etios', seats: 4, type: 'Sedan • AC', price: '₹14/km', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80', description: 'Comfortable seating with ample boot space for luggage.' },
    { name: 'Honda Amaze', seats: 4, type: 'Sedan • AC', price: '₹14/km', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80', description: 'Smooth ride for intercity travel and small families.' }
  ],
  suv: [
    { name: 'Toyota Innova Crysta', seats: 7, type: 'SUV • AC', price: '₹18/km', image: 'https://images.unsplash.com/photo-1549880303-91fa9c020812?auto=format&fit=crop&w=800&q=80', description: 'Premium comfort for family trips and long routes.' },
    { name: 'Mahindra XUV700', seats: 7, type: 'SUV • AC', price: '₹17/km', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80', description: 'Rugged and powerful for hill station drives.' }
  ],
  traveller: [
    { name: 'Force Traveller 12-Seater', seats: 12, type: 'Traveller • AC', price: '₹22/km', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80', description: 'Ideal for large families or corporate group outings.' },
    { name: 'Force Traveller 17-Seater', seats: 17, type: 'Traveller • AC', price: '₹26/km', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80', description: 'Spacious mini-bus for big groups and tours.' }
  ],
  airport: [
    { name: 'Airport Sedan Drop', seats: 4, type: 'Fixed Rate', price: '₹999', image: 'https://images.unsplash.com/photo-1506012733851-00f6b7044c01?auto=format&fit=crop&w=800&q=80', description: 'One-way drop to Kempegowda International Airport.' },
    { name: 'Airport SUV Pickup', seats: 7, type: 'Fixed Rate', price: '₹1499', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80', description: 'Spacious pickup with meet & greet at arrivals.' }
  ]
};

if (typeof window !== 'undefined') {
  window.cabData = cabData;
}

import { Hotel } from './types';

export const POPULAR_DESTINATIONS = [
  { name: 'Maui', country: 'United States', count: 12, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Tokyo', country: 'Japan', count: 18, image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80' },
  { name: 'Paris', country: 'France', count: 24, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
  { name: 'Bali', country: 'Indonesia', count: 15, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80' },
  { name: 'Cape Town', country: 'South Africa', count: 9, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&q=80' },
  { name: 'New York', country: 'United States', count: 32, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80' },
];

export const MOCK_HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'The Ritz-Carlton Reserve, Maui',
    city: 'Maui',
    country: 'United States',
    address: '1 Ritz Carlton Dr, Kapalua, HI 96761',
    rating: 4.9,
    reviewCount: 312,
    description: 'Immerse yourself in a luxurious tropical sanctuary where pristine beaches meet lush, volcanic landscapes. Offering unparalleled ocean views, private terraces, world-class golf courses, a premium local-ingredient spa, and signature Hawaiian fine dining experiences. Ideal for travelers seeking tranquility, ultimate relaxation, and bespoke island adventures.',
    basePrice: 580,
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    amenities: ['Ocean View', 'Private Beach', 'Infinity Pool', 'In-room Spa', 'Golf Course', 'Free Wi-Fi', 'Complimentary Valet', 'Bespoke Concierge'],
    coordinates: { lat: 21.0024, lng: -156.6548 },
    reviews: [
      {
        id: 'r1',
        guestName: 'Eleanor Vance',
        rating: 5,
        date: '2026-05-12',
        comment: 'Absolutely breathtaking. The ocean breeze suite was spectacular and the service is unmatched. Every single room detail was thought of.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'
      },
      {
        id: 'r2',
        guestName: 'Marcus Aurelius',
        rating: 4.8,
        date: '2026-04-20',
        comment: 'Incredibly relaxing environment. The golf course is state-of-the-art and the local seafood grid was remarkable. Will return.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r1-1',
        name: 'Oceanfront King Garden Suite',
        type: 'suite',
        pricePerNight: 580,
        capacity: 2,
        size: 780,
        bedType: '1 King Bed',
        amenities: ['Ocean View', 'Private Lanai Terrace', 'Espresso Machine', 'Marble Bathroom', 'Soaking Tub'],
        images: [
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Wake up to the gentle roar of the Pacific. This exquisite suite features a private Hawaiian Lanai opening onto landscaped gardens with panoramic ocean horizons.',
        available: true,
      },
      {
        id: 'r1-2',
        name: 'Presidential Ocean Vista Master Penthouse',
        type: 'penthouse',
        pricePerNight: 1250,
        capacity: 4,
        size: 1650,
        bedType: '2 King Beds',
        amenities: ['Panoramic Seaview', 'Private Dipping Pool', 'Personal Butler Service', 'Premium Bar', 'Separate Living Room', 'L’Occitane Toiletries'],
        images: [
          'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'The pinnacle of Hawaiian luxury. Perched on the highest floor with unobstructed infinite turquoise views, a vast private deck, plunge pool, and dedicated butler.',
        available: true,
      }
    ]
  },
  {
    id: 'h2',
    name: 'Aman Tokyo Hotel',
    city: 'Tokyo',
    country: 'Japan',
    address: 'The Otemachi Tower, 1-5-6 Otemachi, Chiyoda-ku, Tokyo 100-0004',
    rating: 4.95,
    reviewCount: 247,
    description: 'An elegant high-altitude urban sanctuary that masterfully blends traditional Japanese aesthetic principles (shoji, rock gardens, washi paper) with sleek, towering modern design. Located steps from the Imperial Palace, Aman Tokyo offers peerless views of Mount Fuji on a clear day, an expansive 2,500 square meter wellness retreat, and world-class culinary architecture.',
    basePrice: 720,
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    amenities: ['Skyline Views', 'Traditional Spa Centers', 'Indoor Heated Pool', 'Michelin Culinary', 'Centrally Located', 'Valet', 'Tea Lounge', 'Personal Guide Desk'],
    coordinates: { lat: 35.6853, lng: 139.7634 },
    reviews: [
      {
        id: 'r3',
        guestName: 'Satoshi Tanaka',
        rating: 5,
        date: '2026-06-01',
        comment: 'Mindblowing attention to detail. Reading a book in their vast lobby atrium with the traditional paper screens was a spiritual event.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r2-1',
        name: 'Deluxe Suite Chiyoda Forest View',
        type: 'deluxe',
        pricePerNight: 720,
        capacity: 2,
        size: 850,
        bedType: '1 Japanese Premium King',
        amenities: ['Furo Soaking Tub', 'Shoji Paper Screen Dividers', 'Floor-to-Ceiling Windows', 'Bose Audios', 'Complimentary Minibar'],
        images: [
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'A minimalist masterpiece featuring traditional large stone furo tubs, light wood paneling, and broad vistas looking directly onto the Imperial Palace gardens.',
        available: true,
      },
      {
        id: 'r2-2',
        name: 'The Aman Sky Suite - Panoramic Tokyo Tower',
        type: 'penthouse',
        pricePerNight: 1450,
        capacity: 3,
        size: 1510,
        bedType: '1 Extra-Large King Bed',
        amenities: ['Panoramic Tokyo Skyline View', 'Private Dining Kitchenette', 'Traditional Sake Bar', 'Custom High-Floor Furo Tub', 'VIP airport transfers'],
        images: [
          'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Positioned at the apex of the hotel block. Features fully panoramic windows showcasing the glowing Tokyo Tower and urban horizon, accompanied by exclusive luxury hospitality.',
        available: true,
      }
    ]
  },
  {
    id: 'h3',
    name: 'Hotel Plaza Athénée, Paris',
    city: 'Paris',
    country: 'France',
    address: '25 Avenue Montaigne, 75008 Paris',
    rating: 4.88,
    reviewCount: 420,
    description: 'The epitome of Parisian haute couture and historical charm. Nestled on the prestigious Avenue Montaigne, framed by iconic red awnings and geranium flowers. Just minutes from the Eiffel Tower, the hotel boasts historic French-classical interiors alongside magnificent Art Deco styles, featuring dining curated by master chefs and a Dior Institut spa.',
    basePrice: 650,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    amenities: ['Eiffel Tower View', 'Dior Spa', 'Courtyard Garden Café', 'Haute Cuisine', 'Chauffeur Service', 'Pet Friendly', 'Free Wi-Fi', '24h Room Dining'],
    coordinates: { lat: 48.8661, lng: 2.3023 },
    reviews: [
      {
        id: 'r4',
        guestName: 'Sophia Loren',
        rating: 4.9,
        date: '2026-05-30',
        comment: 'Waking up to the Eiffel Tower lined in morning dew is something I will never forget. True Paris elegance!',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r3-1',
        name: 'Superior Classical Room',
        type: 'standard',
        pricePerNight: 655,
        capacity: 2,
        size: 410,
        bedType: '1 Queen Bed',
        amenities: ['Regency Period Furniture', 'Carrara Marble Bath', 'Courtyard View', 'French Silk Linens'],
        images: [
          'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Meticulously restored to evoke 18th-century French royal aesthetics, with views over our calm, ivy-walled inner courtyard.',
        available: true,
      },
      {
        id: 'r3-2',
        name: 'The Eiffel Signature Royal Suite',
        type: 'suite',
        pricePerNight: 1100,
        capacity: 3,
        size: 970,
        bedType: '1 Emperor Size Bed',
        amenities: ['Direct Eiffel Tower View', 'Private Living Area', 'Fresh Red Flowers Daily', 'Complimentary Champagne Basket'],
        images: [
          'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Immerse yourself directly in Paris dreaming. A legendary room offering an completely uninterrupted, centered view of the Eiffel Tower from high grand windows.',
        available: true,
      }
    ]
  },
  {
    id: 'h4',
    name: 'Mandapa, a Ritz-Carlton Reserve',
    city: 'Bali',
    country: 'Indonesia',
    address: 'Jalan Kedewatan, Banjar Kedewatan, Ubud, Bali, 80571',
    rating: 4.97,
    reviewCount: 189,
    description: 'Set along the mystical, swift waters of the Ayung River in Ubud, Mandapa is an exclusive retreat enveloped by emerald rice paddies and historic tropical rainforests. Mandapa means "temple" in Sanskrit, offering an intimate wellness-focused hotel experience with individual river villas, premium bamboo yoga shalas, organic farm tours, and deep traditional Balinese physical therapy.',
    basePrice: 510,
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    amenities: ['Riverfront Pool', 'Organic Farm Dining', 'Private Butler (Patih)', 'Daily Yoga Classes', 'Holistic Wellness Spa', 'Jungle View', 'Free Parking', 'Shuttle to Ubud Centre'],
    coordinates: { lat: -8.4832, lng: 115.2443 },
    reviews: [
      {
        id: 'r5',
        guestName: 'Liam Henderson',
        rating: 5,
        date: '2026-06-10',
        comment: 'This is paradise on Earth. The patih (butler) was incredibly responsive and taught my kids about traditional rice planting. Exceptional stay.',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r4-1',
        name: 'Deluxe Ricefield Suite',
        type: 'deluxe',
        pricePerNight: 510,
        capacity: 2,
        size: 1100,
        bedType: '1 Premium King Bed',
        amenities: ['Ricefield Vista', 'Sun Deck Daybed', 'Rain Shower', 'Local Artisan Woodwork'],
        images: [
          'https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Spacious high-ceiling suites with deep Balinese hand-carved teak finishings and glass doors opening directly onto private vistas of functional organic rice terraces.',
        available: true,
      },
      {
        id: 'r4-2',
        name: 'Riverfront Secret Villa with Private Lagoon Pool',
        type: 'suite',
        pricePerNight: 980,
        capacity: 4,
        size: 2100,
        bedType: '2 King Beds',
        amenities: ['Ayung River Sounds', 'Private swimming pool', 'Enclosed Balinese garden', 'Alfresco Outdoor Rain shower'],
        images: [
          'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Let the dynamic hum of the Ayung River lull you to sleep. A vast, totally enclosed jungle villa with an expansive private swimming lagoon pool and custom outdoor bathing gardens.',
        available: true,
      }
    ]
  },
  {
    id: 'h5',
    name: 'The Silo Hotel, Cape Town',
    city: 'Cape Town',
    country: 'South Africa',
    address: 'Silo Square, V&A Waterfront, Cape Town 8001',
    rating: 4.82,
    reviewCount: 154,
    description: 'A striking industrial-modern architectural masterpiece towering above the historic Victoria & Alfred Waterfront. Constructed in the grain elevator portion of a historic silo complex directly above the Zeitz Museum of Contemporary Art Africa, this hotel features stunning, custom puffing geometric multi-faceted glass window installations framing unparalleled views of Table Mountain and the dynamic ocean shipping lanes.',
    basePrice: 420,
    images: [
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    amenities: ['Sky Rooftop Bar', 'Glass-walled Pool', 'Art Gallery Access', 'Harbor Vistas', 'Gym & Health Club', 'Valet', 'Free Wi-Fi'],
    coordinates: { lat: -33.9085, lng: 18.4239 },
    reviews: [
      {
        id: 'r6',
        guestName: 'Diana Prince',
        rating: 4.7,
        date: '2026-05-15',
        comment: 'Amazing visual art environment and outstanding architecture. Every single corner is filled with curated modern museum-grade African art pieces. Recommended!',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r5-1',
        name: 'Silo Harbor Room',
        type: 'standard',
        pricePerNight: 420,
        capacity: 2,
        size: 450,
        bedType: '1 Extra-Length Queen Bed',
        amenities: ['Harbor View', 'Geometric Floor-To-Ceiling Windows', 'Egyptian Cotton Sheets', 'Handmade Craft Rugs'],
        images: [
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Featuring Cape Town Waterfront views framed by Thomas Heatherwick’s iconic 5.5-meter tall puffing geometric glass windows, this double-volume hotel chamber is spectacular.',
        available: true,
      },
      {
        id: 'r5-2',
        name: 'The Table Mountain Luxury Suite',
        type: 'suite',
        pricePerNight: 750,
        capacity: 2,
        size: 920,
        bedType: '1 King Bed',
        amenities: ['Premium Table Mountain View', 'Two Private Glass Balconies', 'Curated Art Collection', 'Large Walk-in Wardrobe', 'Stone Bath'],
        images: [
          'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Behold the incredible flat peak of Table Mountain directly from your pillow. Features dual glass balconies, curated modern sculptures, and a breathtaking open marble bath.',
        available: true,
      }
    ]
  },
  {
    id: 'h6',
    name: 'The Beekman, A Thompson Hotel',
    city: 'New York',
    country: 'United States',
    address: '123 Nassau St, New York, NY 10038',
    rating: 4.79,
    reviewCount: 510,
    description: 'An architectural jewel in the heart of Downtown Manhattan. Built in 1883, the hotel features an extraordinary, soaring nine-story Victorian-era glass atrium crowned by a pyramidal skylight, surrounded by intricately detailed cast-iron balustrades. Complemented by exquisite, dark velvet-suited lounge spaces, vintage cocktails, and culinary concepts by world-renowned chefs.',
    basePrice: 380,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    amenities: ['Soaring Atrium Bar', 'Renowned Bistro', 'Historic Downtown Tours', 'In-room Fireplaces', '24h Gym', 'Centrally Connected', 'Dry Cleaning'],
    coordinates: { lat: 40.7113, lng: -74.0069 },
    reviews: [
      {
        id: 'r7',
        guestName: 'Arthur Dent',
        rating: 4.8,
        date: '2026-06-05',
        comment: 'Walking out of my room and looking down that cast-iron historical atrium was marvelous. Truly charming hospitality in Lower Manhattan.',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80'
      }
    ],
    rooms: [
      {
        id: 'r6-1',
        name: 'Classic Queen Atelier Room',
        type: 'standard',
        pricePerNight: 380,
        capacity: 2,
        size: 330,
        bedType: '1 Custom Queen Bed',
        amenities: ['Atrium Windows', 'Vintage Leather Chairs', 'Oak floors', 'Gourmet Bar Curation'],
        images: [
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Oversized loft-style double windows, high-coffered oak ceilings, hand-selected vintage books, and curated artwork of Downtown New York.',
        available: true,
      },
      {
        id: 'r6-2',
        name: 'The Royal Atrium Corner Suite',
        type: 'suite',
        pricePerNight: 620,
        capacity: 3,
        size: 690,
        bedType: '1 Premium King Bed',
        amenities: ['Corner City Views', 'Separate Living & Study Room', 'Freestanding Clawfoot Tub', 'Atrium Level Access'],
        images: [
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
        ],
        description: 'Immaculate luxury in our corner quarters. High-ceilings with a distinct standalone parlor, original fireplace casing, and a marble bath with an elegant freestanding clawfoot tub.',
        available: true,
      }
    ]
  }
];

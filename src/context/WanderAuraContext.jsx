import React, { createContext, useState, useEffect } from 'react';

export const WanderAuraContext = createContext();

// Indian Currency and Pricing Formatter
export const formatPrice = (price) => {
  if (typeof price === 'string' && (price.includes('Lakh') || price.includes('₹'))) {
    return price.startsWith('₹') ? price : `₹${price}`;
  }
  const num = Number(price);
  if (isNaN(num)) return `₹${price}`;
  if (num >= 100000) {
    const lakhs = num / 100000;
    return `₹${lakhs.toFixed(2).replace(/\.00$/, '')} Lakh`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
};

const defaultDestinations = [
  {
    id: 'd1',
    name: 'Goa Beaches',
    country: 'India',
    region: 'Domestic',
    description: 'Sun-kissed beaches, historic Portuguese churches, vibrant spice plantations, and thrilling water sports.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    startingPrice: 12999,
    vipHighlights: ['Private beach candle-lit dinner', 'Scuba diving in Grand Island', 'Heritage Portuguese villa stay']
  },
  {
    id: 'd2',
    name: 'Kashmir Valley',
    country: 'India',
    region: 'Domestic',
    description: 'Shikara rides on Dal Lake, snow-capped mountain vistas of Gulmarg, and lush green meadows of Pahalgam.',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    startingPrice: 29999,
    vipHighlights: ['Premium houseboat stay on Dal Lake', 'Private Gondola ride in Gulmarg', 'Exclusive saffron valley tour']
  },
  {
    id: 'd3',
    name: 'Kerala Backwaters',
    country: 'India',
    region: 'Domestic',
    description: 'Tranquil houseboat cruise in Kumarakom, tea plantation walks in Munnar, and pristine beaches of Kovalam.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    startingPrice: 24999,
    vipHighlights: ['Luxury air-conditioned houseboat', 'Private Kathakali dance performance', 'Ayurvedic wellness rejuvenation']
  },
  {
    id: 'd4',
    name: 'Manali Heights',
    country: 'India',
    region: 'Domestic',
    description: 'Solang Valley adventures, Rohtang Pass snow views, cozy wooden chalet stays, and riverside camps.',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    startingPrice: 18999,
    vipHighlights: ['Cozy luxury chalet stay', 'Guided trekking in Solang Valley', 'Paragliding with expert guides']
  },
  {
    id: 'd5',
    name: 'Dubai Skyline',
    country: 'UAE',
    region: 'Middle East',
    description: 'Modern architectural marvels, luxury shopping malls, premium desert safaris, and high-end dining.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    startingPrice: 59999,
    vipHighlights: ['Burj Khalifa Sky Lounge access', 'VIP desert camp dinner', 'Yacht cruise along Dubai Marina']
  },
  {
    id: 'd6',
    name: 'Bali Paradise',
    country: 'Indonesia',
    region: 'Asia-Pacific',
    description: 'Stunning beach resorts in Nusa Dua, scenic rice terraces, historic temples, and volcanic sunrise views.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    startingPrice: 69999,
    vipHighlights: ['Private oceanfront pool villa', 'Exclusive Ubud spiritual cleansing', 'Sunset luxury yacht charter']
  },
  {
    id: 'd7',
    name: 'Thailand Tropical',
    country: 'Thailand',
    region: 'Asia-Pacific',
    description: 'Beautiful beaches of Phuket, vibrant nightlife in Bangkok, stunning islands of Phi Phi.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    startingPrice: 54999,
    vipHighlights: ['Luxury beachfront resort stay', 'Private longtail island hopping', 'Thai cooking masterclass with master chef']
  },
  {
    id: 'd8',
    name: 'Singapore Modernity',
    country: 'Singapore',
    region: 'Asia-Pacific',
    description: 'Gardens by the Bay, Marina Bay Sands, Universal Studios, and shopping at Orchard Road.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    startingPrice: 84999,
    vipHighlights: ['Marina Bay Sands observation deck VIP entry', 'Night Safari private tour', 'Fine dining at Michelin-starred restaurants']
  },
  {
    id: 'd9',
    name: 'Swiss Alps',
    country: 'Switzerland',
    region: 'Europe',
    description: 'Scenic train journeys, panoramic snow-covered mountains, and elegant luxury chalets.',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    startingPrice: 189000,
    vipHighlights: ['Scenic Glacier Express rail first class', 'Mount Titlis VIP cable car ride', 'Stay in a luxury Zermatt chalet']
  }
];

const defaultPackages = [
  {
    id: 'p1',
    destinationId: 'd1',
    name: 'Goa Beach Escape',
    duration: '4 Days / 3 Nights',
    price: 12999,
    rating: 4.8,
    category: 'Domestic Tours',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Sun, sand, spices, and premium beachside luxury',
    longDescription: 'Relax on the golden sands of Goa. This curated package offers a stay in a premium beachfront resort, a private tour of a historical spice plantation with lunch, water sports at Calangute beach, and an exclusive sunset cruise.',
    inclusions: ['Airport pick-up & drop in private AC sedan', '3 Nights in a Premium Beach Resort', 'Daily buffet breakfast & dinner', 'Private North & South Goa sightseeing tours', 'Complimentary sunset cruise'],
    exclusions: ['Flights/Rail tickets to Goa', 'Personal shopping and extra beverages', 'Water sports fees (optional addon)'],
    itinerary: [
      { day: 1, title: 'Arrival & Beach Resort Welcome', details: 'Arrive at Goa Airport/Railway Station. Private luxury sedan transfer to your beach resort in North Goa. Enjoy a relaxing evening by the beach followed by dinner.' },
      { day: 2, title: 'Heritage North Goa & Fort Exploration', details: 'Visit the historic Aguada Fort, Chapora Fort, and relax at the popular beaches of Calangute, Baga, and Anjuna. Enjoy a sunset dinner at a beach shack.' },
      { day: 3, title: 'Historic South Goa & Sunset Cruise', details: 'Explore Old Goa churches (Basilica of Bom Jesus), Mangueshi Temple, and Miramar beach. In the evening, board a luxury cruise on the Mandovi River.' },
      { day: 4, title: 'Spice Plantation Visit & Departure', details: 'Visit a traditional spice plantation in Ponda with a Goan lunch. Private transfer back to the airport/station for your departure.' }
    ]
  },
  {
    id: 'p2',
    destinationId: 'd3',
    name: 'Kerala Backwater Retreat',
    duration: '6 Days / 5 Nights',
    price: 24999,
    rating: 4.9,
    category: 'Domestic Tours',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Tranquil houseboats, misty hills, and ayurvedic healing',
    longDescription: 'Experience the magic of God\'s Own Country. Explore the misty tea gardens of Munnar, wildlife in Thekkady, and cruise along the peaceful backwaters of Alleppey in a private luxury houseboat.',
    inclusions: ['Private AC vehicle for entire trip', '2 Nights in Munnar, 1 Night in Thekkady, 2 Nights in Alleppey/Kumarakom', 'Stay in a premium houseboat with all meals', 'Spice garden tour & elephant ride experience', '24/7 travel desk assistance'],
    exclusions: ['Airfare/Train fare to Kochi', 'Monastery/Museum entry tickets', 'Ayurvedic treatments (can be booked as addon)'],
    itinerary: [
      { day: 1, title: 'Arrival in Kochi & Drive to Munnar', details: 'Receive a traditional welcome at Kochi airport. Drive through scenic roads with waterfalls to Munnar. Check into your tea valley resort. Evening at leisure.' },
      { day: 2, title: 'Munnar Tea Gardens & Eravikulam National Park', details: 'Explore Eravikulam National Park to see the Nilgiri Tahr. Visit the Tea Museum, Mattupetty Dam, and Echo Point. Evening stroll in the town market.' },
      { day: 3, title: 'Drive to Thekkady & Wildlife Safari', details: 'Drive to Thekkady. Take a guided tour of a spice garden and enjoy an afternoon boat safari in Periyar Lake to spot wild elephants.' },
      { day: 4, title: 'Alleppey Backwater & Houseboat Boarding', details: 'Drive to Alleppey. Board your luxury private houseboat. Cruise through scenic canals, palm-fringed lagoons, and village settlements. All meals prepared fresh on board.' },
      { day: 5, title: 'Kumarakom Resort & Relaxation', details: 'Check into a luxury backwater resort in Kumarakom. Indulge in an authentic Ayurvedic massage and watch the sunset over Vembanad Lake.' },
      { day: 6, title: 'Departure from Kochi', details: 'Enjoy a hearty breakfast. Transfer to Kochi Airport/Station for your journey back home.' }
    ]
  },
  {
    id: 'p3',
    destinationId: 'd2',
    name: 'Kashmir Paradise Tour',
    duration: '5 Days / 4 Nights',
    price: 29999,
    rating: 4.9,
    category: 'Domestic Tours',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Breathtaking valleys, shikara rides, and alpine snows',
    longDescription: 'Escape to the valley of eternal spring. Stay in a luxury wooden houseboat, ride the Gondola in Gulmarg, walk through the saffron fields of Pampore, and explore the beautiful Mughal gardens in Srinagar.',
    inclusions: ['All airport transfers & local transport in private SUV', '1 Night in a Luxury Houseboat, 3 Nights in premium hotels', 'Daily breakfast & dinner', '1-hour private Shikara ride on Dal Lake', 'Gulmarg Gondola tickets (Phase 1)'],
    exclusions: ['Airfare to Srinagar', 'Pony rides or local cab charges in Pahalgam/Gulmarg', 'Personal snow gear hire'],
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar & Luxury Houseboat Stay', details: 'Arrive at Srinagar Airport. Transfer to your luxury houseboat on Dal Lake. Enjoy a relaxing evening Shikara ride during sunset. Traditional Kashmiri Wazwan dinner.' },
      { day: 2, title: 'Srinagar Mughal Gardens & Historical Sights', details: 'Visit Shalimar Bagh, Nishat Bagh, and Chashme Shahi built by Mughal emperors. Explore the ancient Shankaracharya Temple overlooking the valley.' },
      { day: 3, title: 'Gulmarg Meadows & Gondola Ascent', details: 'Day trip to Gulmarg. Take the world\'s second-highest cable car (Gondola) to Apharwat Peak for stunning panoramic mountain views and snow activities.' },
      { day: 4, title: 'Pahalgam Valley & Saffron Fields', details: 'Drive to Pahalgam. En route, stop at saffron fields and ruins of Avantipura. Walk along the Lidder River and visit Betaab Valley, the filming site of legendary movies.' },
      { day: 5, title: 'Departure from Srinagar', details: 'Enjoy your final morning tea (Kahwa) on the lake. Private transfer to Srinagar Airport for your flight.' }
    ]
  },
  {
    id: 'p4',
    destinationId: 'd5',
    name: 'Dubai Explorer',
    duration: '5 Days / 4 Nights',
    price: 59999,
    rating: 4.7,
    category: 'International Tours',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Futuristic skylines, desert dunes, and golden shopping',
    longDescription: 'Discover the oasis of high tech and luxury. Enjoy a 5-day escape featuring a tour of the Burj Khalifa, a thrilling desert safari with dune bashing and BBQ dinner, a Marina cruise, and shopping at the world-famous Dubai Mall.',
    inclusions: ['UAE Tourist Visa assistance', '4 Nights in a 4-Star Premium Hotel', 'Daily breakfast and select dinners', 'Burj Khalifa 124th floor VIP tickets', 'Premium Desert Safari with transfers'],
    exclusions: ['International flights from India', 'Tourism Dirham fee paid directly to hotel', 'Meals not mentioned'],
    itinerary: [
      { day: 1, title: 'Arrival & Dhow Cruise Skyline Dinner', details: 'Arrive at Dubai International Airport. Private transfer to your hotel. In the evening, enjoy a traditional Dhow Cruise dinner along the Dubai Marina skyline.' },
      { day: 2, title: 'Dubai City Tour & Burj Khalifa Sky view', details: 'Guided tour covering Dubai Museum, Jumeirah Mosque, and Atlantis Palm. Ascend to the 124th floor of Burj Khalifa for an aerial view of the desert city.' },
      { day: 3, title: 'Dubai Mall & Desert Safari Adventure', details: 'Morning at leisure for shopping. Afternoon, board 4x4 Land Cruisers for dune bashing, sandboarding, camel rides, and a traditional BBQ dinner with belly dancing.' },
      { day: 4, title: 'Modern Dubai & Future Museum', details: 'Visit the stunning Museum of the Future and stroll around the scenic Madinat Jumeirah. Evening light show at the Dubai Fountain.' },
      { day: 5, title: 'Departure flight to India', details: 'Spend the morning collecting souvenirs. Private transfer to the airport for your flight back home.' }
    ]
  },
  {
    id: 'p5',
    destinationId: 'd6',
    name: 'Bali Tropical Escape',
    duration: '6 Days / 5 Nights',
    price: 69999,
    rating: 4.9,
    category: 'International Tours',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Emerald rice fields, coastal temples, and infinity pool villas',
    longDescription: 'Discover the Island of the Gods. This tropical escape covers the scenic rainforest resorts of Ubud and the luxurious beaches of Seminyak. Indulge in private tours, temple visits, and Balinese spa therapies.',
    inclusions: ['Private English-speaking driver/guide for all tours', '3 Nights in Ubud Forest Resort, 2 Nights in Seminyak Pool Villa', 'Daily breakfast and private dining credits', 'Balinese full body massage session', 'Fast-track airport clearance'],
    exclusions: ['International flights from India', 'Visa on Arrival fee', 'Personal tips and laundry'],
    itinerary: [
      { day: 1, title: 'Arrival & Forest Resort Transfer', details: 'Arrive in Denpasar. Airport meet & greet and private transfer to Ubud. Check into your rainforest resort with infinity pool.' },
      { day: 2, title: 'Ubud Rice Terraces & Jungle Swing', details: 'Visit the Tegalalang Rice Terraces and enjoy the famous jungle swing. Walk through the Ubud Monkey Forest and explore Ubud Palace in the evening.' },
      { day: 3, title: 'Volcano Views & Holy Springs Temple', details: 'Visit Kintamani for panoramic views of active Mount Batur. Stop at Tirta Empul temple for a spiritual purification ritual.' },
      { day: 4, title: 'Transfer to Seminyak & Uluwatu Sunset', details: 'Drive to Seminyak and check into your private pool villa. In the evening, visit Uluwatu Temple on the cliff edge for a sunset Kecak dance.' },
      { day: 5, title: 'Nusa Penida Island Tour', details: 'Take a fast boat to Nusa Penida. Visit Kelingking Beach (T-Rex bay), Broken Beach, and Angel\'s Billabong. Lunch included on the island.' },
      { day: 6, title: 'Spa & Departure flight', details: 'Enjoy a 2-hour Balinese massage. Spend afternoon shopping for local crafts. Private transfer to Denpasar Airport for flight to India.' }
    ]
  },
  {
    id: 'p6',
    destinationId: 'd9',
    name: 'Switzerland Premium Tour',
    duration: '7 Days / 6 Nights',
    price: 189000,
    rating: 4.9,
    category: 'International Tours',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Scenic mountain railways, premium chalets, and crystal lakes',
    longDescription: 'Witness the breathtaking peaks of Europe. Journey across the Swiss Alps on first-class panoramic trains, cruise on the sapphire waters of Lake Lucerne, and scale the massive Mount Titlis and Jungfraujoch peaks.',
    inclusions: ['First-class Swiss Travel Pass for all trains/buses', '3 Nights in Lucerne, 3 Nights in Interlaken/Zermatt', 'Daily premium Swiss breakfast', 'VIP Mount Titlis and Jungfraujoch cable car entry', 'Private walking tour of Zurich'],
    exclusions: ['International flights to/from Zurich', 'Schengen Visa fees', 'Lunch & dinner beverages'],
    itinerary: [
      { day: 1, title: 'Arrival in Zurich & Train to Lucerne', details: 'Arrive in Zurich. Board the first-class train to Lucerne using your Swiss Travel Pass. Check into your luxury lakeside hotel. Evening walk across Chapel Bridge.' },
      { day: 2, title: 'Mount Titlis Snow Mountain & Rotair revolving cable car', details: 'Travel to Engelberg. Board the Rotair revolving cable car to the summit of Mount Titlis. Walk inside the Glacier Cave and cross the Cliff Walk suspension bridge.' },
      { day: 3, title: 'Lake Lucerne Cruise & Train to Interlaken', details: 'Enjoy an elegant lunch cruise on Lake Lucerne. In the afternoon, take the panoramic Luzern-Interlaken Express train. Check into Interlaken resort.' },
      { day: 4, title: 'Jungfraujoch - The Top of Europe', details: 'Ascend to Jungfraujoch, the highest railway station in Europe at 3,454 meters. Explore the Ice Palace and take photos on the Sphinx observatory deck.' },
      { day: 5, title: 'Interlaken Lakes & Lauterbrunnen Waterfalls', details: 'Visit Lauterbrunnen valley, the valley of 72 waterfalls. Take a cogwheel train up to the car-free mountain village of Wengen for walks.' },
      { day: 6, title: 'Zermatt & Matterhorn views', details: 'Day trip to Zermatt. Walk through the scenic village and take the Gornergrat cogwheel railway for stunning close-up views of the Matterhorn.' },
      { day: 7, title: 'Departure from Zurich', details: 'First-class rail connection back to Zurich Airport for your flight back to India.' }
    ]
  }
];

const defaultReviews = [
  { id: 'r1', packageId: 'p5', name: 'Priya Sharma', rating: 5, comment: 'The entire Bali trip was perfectly planned. Everything from hotels to transfers was smooth.', date: '2026-05-12' },
  { id: 'r2', packageId: 'p3', name: 'Sneha Kulkarni', rating: 5, comment: 'Our family trip to Kashmir was amazing. The team handled everything professionally.', date: '2026-04-29' },
  { id: 'r3', packageId: 'p4', name: 'Rahul Mehta', rating: 5, comment: 'Excellent service and great value for money. Highly recommended for international travel.', date: '2026-03-01' }
];

const defaultBookings = [
  {
    id: 'b1',
    packageId: 'p5',
    packageName: 'Bali Tropical Escape',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80',
    date: '2026-07-15',
    travelers: 2,
    totalCost: 139998, // ₹69999 * 2
    status: 'upcoming',
    addons: ['5-Star Luxury Suite Upgrade'],
    guestName: 'Audrey Hepburn'
  },
  {
    id: 'b2',
    packageId: 'p3',
    packageName: 'Kashmir Paradise Tour',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80',
    date: '2026-04-10',
    travelers: 2,
    totalCost: 59998, // ₹29999 * 2
    status: 'completed',
    addons: ['VIP Airport Lounge & Fast-Track'],
    guestName: 'Audrey Hepburn'
  }
];

const defaultInquiries = [
  {
    id: 'inq1',
    name: 'Rajesh Patil',
    email: 'rajesh@patilgroup.com',
    subject: 'Corporate Tour for 50 employees',
    message: 'We are looking to organize a corporate team-building trip of 4 days to Goa in September. Please provide customized itineraries and group pricing for a 5-star hotel near Candolim.',
    date: '2026-06-02',
    status: 'unread'
  },
  {
    id: 'inq2',
    name: 'Anjali Deshmukh',
    email: 'anjali@outlook.com',
    subject: 'Honeymoon trip to Switzerland',
    message: 'We are planning our honeymoon for November. We want to include first class scenic trains and stay in mountain chalets. Could you customize the Switzerland tour for 9 days?',
    date: '2026-05-30',
    status: 'read'
  }
];

const defaultCustomTrips = [
  {
    id: 'ct1',
    region: 'Asia-Pacific (International)',
    travelStyle: 'Wellness & Relaxation',
    duration: '8 Days',
    budget: 'Luxury Premium (Above ₹75,000)',
    accommodation: 'Luxury Private Villa',
    activities: ['Private Yacht Cruise', 'Bespoke Michelin Dining'],
    savedAt: '2026-06-01',
    title: 'Bespoke Asia-Pacific Sanctuary'
  }
];

export const WanderAuraProvider = ({ children }) => {
  // Authentication Persona State ('guest', 'user', 'admin')
  const [userPersona, setUserPersona] = useState('user');
  
  // Custom states that mimic database collections
  const [destinations, setDestinations] = useState(() => {
    const local = localStorage.getItem('wa_destinations');
    return local ? JSON.parse(local) : defaultDestinations;
  });

  const [packages, setPackages] = useState(() => {
    const local = localStorage.getItem('wa_packages');
    return local ? JSON.parse(local) : defaultPackages;
  });

  const [reviews, setReviews] = useState(() => {
    const local = localStorage.getItem('wa_reviews');
    return local ? JSON.parse(local) : defaultReviews;
  });

  const [bookings, setBookings] = useState(() => {
    const local = localStorage.getItem('wa_bookings');
    return local ? JSON.parse(local) : defaultBookings;
  });

  const [inquiries, setInquiries] = useState(() => {
    const local = localStorage.getItem('wa_inquiries');
    return local ? JSON.parse(local) : defaultInquiries;
  });

  const [customTrips, setCustomTrips] = useState(() => {
    const local = localStorage.getItem('wa_custom_trips');
    return local ? JSON.parse(local) : defaultCustomTrips;
  });

  const [wishlist, setWishlist] = useState(() => {
    const local = localStorage.getItem('wa_wishlist');
    return local ? JSON.parse(local) : [];
  });

  // Current page routing state for our custom router
  const [currentPage, setCurrentPage] = useState('Home');
  const [activePackageId, setActivePackageId] = useState(null); // Used to show detail page for a specific package

  // Migrate/Fix any old broken URLs currently stored in localStorage on mount
  useEffect(() => {
    setDestinations(prev => prev.map(d => {
      if (d.image && d.image.includes('1566837810-b964354c0e3a')) {
        return { ...d, image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80' };
      }
      if (d.image && d.image.includes('1528181304800-2f5353a98442')) {
        return { ...d, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80' };
      }
      return d;
    }));
    setPackages(prev => prev.map(p => {
      if (p.image && p.image.includes('1566837810-b964354c0e3a')) {
        return { ...p, image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80' };
      }
      return p;
    }));
    setBookings(prev => prev.map(b => {
      if (b.image && b.image.includes('1566837810-b964354c0e3a')) {
        return { ...b, image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80' };
      }
      return b;
    }));
  }, []);

  // Synchronization with LocalStorage to persist changes
  useEffect(() => {
    localStorage.setItem('wa_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('wa_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('wa_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('wa_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('wa_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('wa_custom_trips', JSON.stringify(customTrips));
  }, [customTrips]);

  useEffect(() => {
    localStorage.setItem('wa_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Current user details
  const currentUser = {
    name: 'Audrey Hepburn',
    vipStatus: 'Elite VIP Diamond',
    email: 'audrey@wanderaura.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    joined: '2025-01-10'
  };

  // --- ACTIONS ---

  // Wishlist Actions
  const toggleWishlist = (packageId) => {
    setWishlist(prev => {
      if (prev.includes(packageId)) {
        return prev.filter(id => id !== packageId);
      } else {
        return [...prev, packageId];
      }
    });
  };

  const isInWishlist = (packageId) => wishlist.includes(packageId);

  // Booking Actions
  const addBooking = (bookingData) => {
    const newBooking = {
      id: 'b' + (bookings.length + 1) + Math.random().toString(36).substring(2, 5),
      status: 'upcoming',
      guestName: currentUser.name,
      ...bookingData
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  // Inquiry Actions
  const addInquiry = (inqData) => {
    const newInq = {
      id: 'inq' + (inquiries.length + 1) + Math.random().toString(36).substring(2, 5),
      date: new Date().toISOString().split('T')[0],
      status: 'unread',
      ...inqData
    };
    setInquiries(prev => [newInq, ...prev]);
  };

  const markInquiryRead = (inqId) => {
    setInquiries(prev => prev.map(inq => inq.id === inqId ? { ...inq, status: 'read' } : inq));
  };

  const deleteInquiry = (inqId) => {
    setInquiries(prev => prev.filter(inq => inq.id !== inqId));
  };

  // Custom Trip (Planner) Actions
  const addCustomTrip = (tripData) => {
    const newTrip = {
      id: 'ct' + (customTrips.length + 1) + Math.random().toString(36).substring(2, 5),
      savedAt: new Date().toISOString().split('T')[0],
      ...tripData
    };
    setCustomTrips(prev => [newTrip, ...prev]);
  };

  const deleteCustomTrip = (tripId) => {
    setCustomTrips(prev => prev.filter(t => t.id !== tripId));
  };

  // Destination CRUD (Admin)
  const addDestination = (destData) => {
    const newDest = {
      id: 'd' + (destinations.length + 1) + Math.random().toString(36).substring(2, 5),
      rating: 5.0,
      ...destData
    };
    setDestinations(prev => [...prev, newDest]);
  };

  const deleteDestination = (destId) => {
    setDestinations(prev => prev.filter(d => d.id !== destId));
    // Also delete any packages referencing this destination
    setPackages(prev => prev.filter(p => p.destinationId !== destId));
  };

  const updateDestination = (destId, updatedData) => {
    setDestinations(prev => prev.map(d => d.id === destId ? { ...d, ...updatedData } : d));
  };

  // Package CRUD (Admin)
  const addPackage = (packageData) => {
    const newPkg = {
      id: 'p' + (packages.length + 1) + Math.random().toString(36).substring(2, 5),
      rating: 5.0,
      reviews: [],
      itinerary: packageData.itinerary || [
        { day: 1, title: 'Arrival & Welcome', details: 'Arrive at your premium destination and transfer to your luxury suite.' },
        { day: 2, title: 'Bespoke Experience Day', details: 'Enjoy your custom curated local tours and private activities.' },
        { day: 3, title: 'Departure', details: 'Check out of your resort and transfer to the private travel lounge.' }
      ],
      ...packageData
    };
    setPackages(prev => [...prev, newPkg]);
  };

  const deletePackage = (pkgId) => {
    setPackages(prev => prev.filter(p => p.id !== pkgId));
    // Remove from wishlist too
    setWishlist(prev => prev.filter(id => id !== pkgId));
  };

  const updatePackage = (pkgId, updatedData) => {
    setPackages(prev => prev.map(p => p.id === pkgId ? { ...p, ...updatedData } : p));
  };

  // Review Submission Actions
  const addReview = (packageId, reviewData) => {
    const newReview = {
      id: 'r' + (reviews.length + 1) + Math.random().toString(36).substring(2, 5),
      packageId,
      date: new Date().toISOString().split('T')[0],
      ...reviewData
    };
    setReviews(prev => [newReview, ...prev]);

    // Recalculate package ratings
    setPackages(prevPackages => prevPackages.map(pkg => {
      if (pkg.id === packageId) {
        const pkgReviews = [newReview, ...reviews.filter(r => r.packageId === packageId)];
        const totalRating = pkgReviews.reduce((sum, r) => sum + Number(r.rating), 0);
        const avgRating = (totalRating / pkgReviews.length).toFixed(1);
        return {
          ...pkg,
          rating: Number(avgRating)
        };
      }
      return pkg;
    }));
  };

  // Switch to details page helper
  const navigateToPackage = (packageId) => {
    setActivePackageId(packageId);
    setCurrentPage('Package Details');
    window.scrollTo(0, 0);
  };

  const navigateToPage = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo(0, 0);
  };

  return (
    <WanderAuraContext.Provider value={{
      userPersona,
      setUserPersona,
      currentUser,
      destinations,
      addDestination,
      deleteDestination,
      updateDestination,
      packages,
      addPackage,
      deletePackage,
      updatePackage,
      reviews,
      addReview,
      bookings,
      addBooking,
      cancelBooking,
      inquiries,
      addInquiry,
      markInquiryRead,
      deleteInquiry,
      customTrips,
      addCustomTrip,
      deleteCustomTrip,
      wishlist,
      toggleWishlist,
      isInWishlist,
      currentPage,
      setCurrentPage: navigateToPage,
      activePackageId,
      navigateToPackage,
      formatPrice
    }}>
      {children}
    </WanderAuraContext.Provider>
  );
};

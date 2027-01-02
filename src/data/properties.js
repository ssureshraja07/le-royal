const common = {
  amenities: [
    'Climate-controlled air conditioning',
    'High-speed Wi-Fi access',
    '24-hour hot & cold water',
    'Smart flat-screen television',
    'Estate tea & filter coffee station',
    'Dedicated in-room dining service',
    'Artisanal bath amenities & robes',
    'Electronic safe & work desk',
    'Daily evening turndown service',
  ],
  facilities: [
    'Multi-cuisine heritage restaurant',
    'Complimentary valet & guest parking',
    '24/7 front desk & concierge',
    'Private banquet & celebration lawn',
    'Express laundry & pressing',
    'Curated local travel desk',
  ],
};

import rooms1 from "../images/chennai/IMG (1).png";
import rooms2 from "../images/chennai/IMG (2).jpeg";
import rooms3 from "../images/chennai/IMG (8).jpg";
import standard_room from "../images/ntr/standardroom/st1.jpg";
import family_room from "../images/ntr/familyroom/ntr1.jpg";
import villa from "../images/chennai/IMG (8).jpg";
import confresncehall from "../images/chennai/IMG (8).jpg";
import delux from "../images/chennai/IMG (1).png";



export const properties = [
  {
    slug: 'chennai',
    name: 'Le Royal Chennai',
    place: 'Chennai',
    region: 'Coastal Capital, Tamil Nadu',
    status: 'Opening Soon · Pre-Opening Enquiries',
    hero: rooms3,
    card: rooms3,
    tagline: 'Our contemporary urban sanctuary in the cultural heart of Chennai.',
    overview:
      'Designed for discerning business travelers and city explorers alike, Le Royal Chennai brings tranquil courtyard hospitality to the vibrant capital of Tamil Nadu. Expect calm architectural verandas, a sunlit garden courtyard, elevated Tamil coastal dining, and seamless access to Marina Beach and historic Mylapore.',
    highlights: ['Urban Courtyard', 'Executive Lounges', 'Coastal Dining'],
    phone: '+91 98400 72193',
    rooms: [
      {
        name: 'Executive City Room',
        size: '350 sq. ft.',
        occupancy: '2 Adults',
        price: 'Pre-Opening Enquiries',
        desc: 'Sound-insulated urban room with refined timber finishes and ergonomic workspace.',
        img: 'veranda-lounge.jpg',
      },
      {
        name: 'Royal Club Room',
        size: '430 sq. ft.',
        occupancy: '2 Adults',
        price: 'Pre-Opening Enquiries',
        desc: 'Includes evening courtyard refreshments, private check-in, and garden terrace view.',
        img: 'garden-courtyard.jpg',
      },
      {
        name: 'Signature Executive Suite',
        size: '720 sq. ft.',
        occupancy: '3 Guests',
        price: 'Pre-Opening Enquiries',
        desc: 'Separate dining parlor, curated morning service, and dedicated city concierge.',
        img: 'offer-coffee.jpg',
      },
    ],
    gallery: [
      { img: 'home-intro.jpg', caption: 'Teakwood colonnade courtyard preview' },
      { img: 'garden-courtyard.jpg', caption: 'Tranquil inner tropical garden enclave' },
      { img: 'veranda-lounge.jpg', caption: 'Executive lounge & brass lantern gallery' },
      { img: 'offer-1.jpg', caption: 'Terrace dining & hospitality preview' },
      { img: 'offer-coffee.jpg', caption: 'Authentic Madras filter coffee ritual' },
      { img: 'la-feliz-facade.jpg', caption: 'Signature Le Royal architectural heritage' },
    ],
    address: 'Cathedral Road Enclave, Mylapore-Gopalapuram Belt, Chennai, Tamil Nadu 600086',
    experiences: [
      {
        title: 'Courtyard Culinary Mornings',
        detail: 'Begin the day with classic Madras filter coffee and regional coastal fare.',
        img: 'offer-coffee.jpg',
      },
      {
        title: 'Mylapore & Cathedral Enclave',
        detail: 'Walk serene avenues connecting historic shrines, galleries, and silk houses.',
        img: 'garden-courtyard.jpg',
      },
      {
        title: 'Evening Veranda Lounge',
        detail: 'Unwind in calm teakwood spaces away from the city bustle.',
        img: 'veranda-lounge.jpg',
      },
    ],
    ...common,
  },
  {
    slug: 'ntr-heritage-resort',
    name: 'NTR Heritage Resort',
    place: 'Kolli Hills',
    region: 'Eastern Ghats, Tamil Nadu',
    status: 'Now Welcoming Guests',
    hero: rooms2,
    card: rooms2,
    tagline: 'A serene stone-and-timber sanctuary in the untouched Kolli Hills.',
    overview:
      'Set along quiet mountain ridges reached via the iconic 70 hairpin bends, NTR Heritage Resort celebrates traditional South Indian craftsmanship. Built with natural stone, carved timber, and breathing courtyards, the resort offers restorative stillness close to waterfalls, herbal forests, and ancient shrines.',
    highlights: ['Mountain Cottages', 'Waterfall Trails', 'Herbal Forests'],
    phone: '+91 98400 72192',
    rooms: [
      {
        name: 'Standed Rooms',
        size: '360 sq. ft.',
        occupancy: '2 Adults',
        price: '₹5,900 / night',
        desc: 'Earthy natural stone textures paired with warm brass lamps and garden steps.',
        img: standard_room,
      },
      {
        name: 'Family Rooms',
        size: '460 sq. ft.',
        occupancy: '2 Adults + 1 Child',
        price: '₹7,800 / night',
        desc: 'Timber-roofed sanctuary surrounded by cool mountain breezes and palms.',
        img: family_room,
      },
      {
        name: 'Premium Villa',
        size: '640 sq. ft.',
        occupancy: '4 Guests',
        price: '₹11,200 / night',
        desc: 'Elevated ridge-view suite with private dining terrace and bespoke service.',
        img: villa,
      },
      {
        name: 'Confrence Hall',
        size: '1000 sq. ft.',
        occupancy: '20+ Guests',
        price: '₹13,500',
        desc: 'Elevated ridge-view suite with private dining terrace and bespoke service.',
        img: confresncehall,
      },
      {
        name: 'Tulip Delux Double',
        size: '1000 sq. ft.',
        occupancy: '20+ Guests',
        price: '₹13,500',
        desc: 'Elevated ridge-view suite with private dining terrace and bespoke service.',
        img: delux,
      },
    ],
    gallery: [
      { img: 'exp-waterfall.jpg', caption: 'Nearby Agaya Gangai forest cascade' },
      { img: 'exp-stream.jpg', caption: 'Natural boulder stream below the falls' },
      { img: 'exp-sunrise.jpg', caption: 'Eastern Ghats sunrise over Kolli Hills' },
      { img: 'exp-slopes.jpg', caption: 'Misty terraced spice and hill slopes' },
      { img: 'garden-courtyard.jpg', caption: 'Tropical resort garden pathway' },
      { img: 'veranda-lounge.jpg', caption: 'Warm heritage veranda seating' },
    ],
    address: 'Semmedu Main Road, Kolli Hills, Namakkal District, Tamil Nadu 637411',
    experiences: [
      {
        title: 'Agaya Gangai Waterfalls',
        detail: 'Dramatic 300-foot forest cascade nestled beside ancient valley steps.',
        img: 'exp-waterfall.jpg',
      },
      {
        title: 'Arapaleeswarar Temple Ridge',
        detail: 'Centuries-old mountain shrine surrounded by serene dawn valleys.',
        img: 'exp-sunrise.jpg',
      },
      {
        title: 'Crystal Stream & Herbal Trails',
        detail: 'Explore cool forest streams, wild cardamom, and medicinal hill flora.',
        img: 'exp-stream.jpg',
      },
    ],
    ...common,
  },

  {
    slug: 'la-feliz-palacio',
    name: 'La Feliz Palacio',
    place: 'Yercaud',
    region: 'Shevaroy Hills, Tamil Nadu',
    status: 'Now Welcoming Guests',
    hero: rooms1,
    card: rooms1,
    tagline: 'A heritage hill-station palace nestled among fragrant coffee estates.',
    overview:
      'Perched amidst the cool mist and silver oak canopies of Yercaud, La Feliz Palacio blends colonial-era veranda charm with warm Tamil hospitality. Wake to estate songbirds, dine on freshly roasted Shevaroy coffee and regional classics, and retreat to quiet luxury overlooking verdant valleys.',
    highlights: ['4,500 ft Elevation', 'Estate Verandas', 'Courtyard Dining'],
    phone: '+91 98400 72191',
    rooms: [
      {
        name: 'Deluxe Estate Room',
        size: '340 sq. ft.',
        occupancy: '2 Adults',
        price: '₹6,500 / night',
        desc: 'Sunlit sanctuary featuring handcrafted teak furnishings and garden terrace views.',
        img: 'veranda-lounge.jpg',
      },
      {
        name: 'Premium Valley Suite',
        size: '480 sq. ft.',
        occupancy: '2 Adults + 1 Child',
        price: '₹8,900 / night',
        desc: 'Private sit-out veranda opening directly onto misty Shevaroy mountain slopes.',
        img: 'home-intro.jpg',
      },
      {
        name: 'Royal Family Suite',
        size: '680 sq. ft.',
        occupancy: '4 Guests',
        price: '₹12,500 / night',
        desc: 'Two-zone colonial suite with panoramic terraced gardens for family retreats.',
        img: 'la-feliz-facade.jpg',
      },
    ],
    gallery: [
      { img: 'la-feliz-hero.jpg', caption: 'Palace estate amidst Shevaroy Hills mist' },
      { img: 'la-feliz-facade.jpg', caption: 'Colonial arches and fountain terrace' },
      { img: 'home-intro.jpg', caption: 'Teakwood colonnade veranda' },
      { img: 'offer-1.jpg', caption: 'Morning breakfast overlooking the hills' },
      { img: 'exp-slopes.jpg', caption: 'Lush hillside plantation trails' },
      { img: 'valley-mist.jpg', caption: 'Misty valley panorama from the ridge' },
    ],
    address: 'Lady’s Seat Road, Ondikadai, Yercaud, Salem District, Tamil Nadu 636601',
    experiences: [
      {
        title: 'Lady’s Seat Viewpoint',
        detail: 'Panoramic sunset ridge overlooking Salem valley just minutes away.',
        img: 'exp-sunrise.jpg',
      },
      {
        title: 'Shevaroy Valley Mist',
        detail: 'Quiet morning walks overlooking terraced gardens and rolling mountain fog.',
        img: 'valley-mist.jpg',
      },
      {
        title: 'Estate & Plantation Walks',
        detail: 'Guided strolls through aromatic coffee rows, silver oaks, and spice vines.',
        img: 'exp-slopes.jpg',
      },
    ],
    ...common,
  },

];

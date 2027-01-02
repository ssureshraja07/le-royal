export const site = {
  name: 'Le Royal Hospitality',
  shortName: 'Le Royal',
  tagline: 'Heritage Hill Retreats & Urban Sanctuaries Across Tamil Nadu',
  phone: '8489584897',
  phone2: '8489584899',
  whatsapp: '919840072190',
  email: 'crs@leroyalhospitality.in',
  address: '42 Cathedral Road, Gopalapuram, Chennai, Tamil Nadu 600086',
  instagram: 'https://instagram.com/leroyalhospitality',
  instagramHandle: '@leroyalhospitality',
  hours: 'Reservations Desk: Daily, 7:00 AM – 10:30 PM IST',
};

import offer1 from "../images/weekend.png"
import offer2 from "../images/honeymoon.png"
import offer3 from "../images/food.png"

export const waLink = (text = 'Hello, I would like to know more about Le Royal Hospitality.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = (phone = site.phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const offers = [
  {
    title: 'Weekend Hill Getaway',
    badge: '2 Nights · Breakfast Included',
    highlight: 'Complimentary guided estate walk & late check-out',
    text: 'Unwind amidst misty coffee estates with two serene nights, South Indian & continental breakfast, and a morning plantation walk.',
    img: offer1,
    alt: 'Breakfast table on a heritage resort terrace overlooking misty green hills',
  },
  {
    title: 'Royal Couple Retreat',
    badge: 'Honeymoon & Anniversary',
    highlight: 'Veranda high-tea, floral turndown & private courtyard seating',
    text: 'Celebrate quiet moments together with heritage veranda dining, curated suite decor, and sunrise balcony coffee service.',
    img: offer2,
    alt: 'Intimate heritage veranda lounge with warm brass lanterns and rattan seating',
  },
  {
    title: 'Family Holiday Sanctuary',
    badge: 'Stay for 4 · Meals & Guided Tour',
    highlight: 'Interconnecting suites, filter coffee rituals & local excursions',
    text: 'Designed for effortless multi-generational holidays with spacious suites, wholesome regional dining, and curated local sightseeing.',
    img: offer3,
    alt: 'Artisanal brass davara filter coffee, pastries, and fresh tropical fruit spread',
  },
];

export const experiences = [
  {
    title: 'Hill Sunrise Trek',
    place: 'Yercaud & Kolli Hills',
    desc: 'Golden hour ridge walks above rolling valleys and cool mountain clouds.',
    img: 'exp-sunrise.jpg',
    alt: 'Golden sunrise breaking over misty Tamil Nadu mountain ridges',
  },
  {
    title: 'Cascade & Forest Trails',
    place: 'Kolli Hills',
    desc: 'Guided journeys to hidden waterfalls, spice groves, and sacred viewpoints.',
    img: 'exp-waterfall.jpg',
    alt: 'Cascading mountain waterfall surrounded by lush mossy rocks and forest',
  },
  {
    title: 'Coffee & Tea Estate Walks',
    place: 'Yercaud',
    desc: 'Slow mornings under silver oak canopies learning shade-grown estate traditions.',
    img: 'exp-slopes.jpg',
    alt: 'Lush green terraced hillside plantations under morning mist',
  },
  {
    title: 'Garden Courtyard Evenings',
    place: 'Heritage Verandas',
    desc: 'Freshly brewed filter coffee, gentle twilight breezes, and unhurried conversation.',
    img: 'garden-courtyard.jpg',
    alt: 'Sunlit tropical garden courtyard framed by carved teakwood pillars',
  },
];

export const instagramFeed = [
  { img: 'la-feliz-facade.jpg', caption: 'Misty mornings at La Feliz Palacio, Yercaud' },
  { img: 'offer-coffee.jpg', caption: 'Brass davara filter coffee on the terrace' },
  { img: 'exp-waterfall.jpg', caption: 'Agaya Gangai falls near Kolli Hills' },
  { img: 'veranda-lounge.jpg', caption: 'Crafted teak & rattan veranda lounge' },
  { img: 'garden-courtyard.jpg', caption: 'Tropical courtyard calm in Tamil Nadu' },
  { img: 'exp-slopes.jpg', caption: 'Sunlit hills & plantation slopes' },
];

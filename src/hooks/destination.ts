import { Usa, Uk, France, Japan, UsaIm, UkIm, JapanIm, FranceIm } from '../assets/index'

export type DestinationType = "single-country" | "region" | "global";

export interface Plan {
  id: string;
  data: string;
  price: number;
  popular?: boolean;
  validity?: string;
}

// Technical details (for flexibility)
export interface TechnicalDetails {
  planDuration: string;
  speed: string;
  activation: string;
}

export interface Destination {
  id: string;
  slug: string;
  country: string;
  region: string;
  flag: string;
  networks: number;
  rating: number;
  price: number;
  description: string;
  image: string;
  type: DestinationType;
  keyFeatures: string[];
  keyDescription: string;
  technicalDetails: TechnicalDetails;
  extendedDescription?: string;
}

export interface DestinationDetail extends Destination {
  plans: Plan[];
}

const id = (country: string) => country.toLowerCase().replace(/\s+/g, "-");

export const DESTINATIONS: Destination[] = [
  {
    id: "us",
    slug: id("United States"),
    country: "United States",
    region: "America",
    flag: Usa,
    networks: 4,
    rating: 4.7,
    price: 10.0,
    description:
      "Get United States eSIM and enjoy reliable and affordable Internet access on your trip.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", 
      "Instant activation", 
      "Plans from $4.00", 
      "High-speed LTE", 
      "No setup fees", 
      "Multi-device support"
    ],
    keyDescription:
      "Stay connected across the United States with our reliable eSIM service. Perfect for business travelers, tourists, and digital nomads exploring America. Enjoy seamless coverage in major cities and rural areas.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "uk",
    slug: id("United Kingdom"),
    country: "United Kingdom",
    region: "Europe",
    flag: Uk,
    networks: 31,
    rating: 4.9,
    price: 1.99,
    description:
      "Stay connected across the UK with high-speed 4G and 5G coverage.",
    image: UkIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.00", "National roaming", "No daily charges", "Premium networks"
    ],
    keyDescription:
      "Explore the United Kingdom with confidence using our high-speed eSIM service. Cover London, Edinburgh, Cardiff, and beyond with 31 local and partner networks. Ideal for business travel, holidays, and city breaks.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "germany",
    slug: id("Germany"),
    country: "Germany",
    region: "Europe",
    flag: Uk,
    networks: 3,
    rating: 4.9,
    price: 1.99,
    description: "Reliable connectivity throughout Germany with fast 4G/5G.",
    image: UkIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.00", "Berlin to Bavaria", "Fast networks", "Reliable service"
    ],
    keyDescription:
      "Experience seamless connectivity throughout Germany with our reliable eSIM service. From Berlin's tech scene to Bavaria's countryside, stay connected with top-tier German networks. Perfect for business and leisure travel.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "japan",
    slug: id("Japan"),
    country: "Japan",
    region: "Asia",
    flag: Japan,
    networks: 35,
    rating: 4.9,
    price: 1.99,
    description: "Experience Japan's world-class network connectivity.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "5G coverage", "Instant activation", "Plans from $3.50", "Tokyo to Hokkaido", "Ultra-fast networks", "Reliable everywhere"
    ],
    keyDescription:
      "Discover Japan with our premium eSIM service featuring 5G connectivity. From Tokyo's bustling streets to rural mountain villages, enjoy uninterrupted coverage. Perfect for tourists, business travelers, and digital nomads.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "canada",
    slug: id("Canada"),
    country: "Canada",
    region: "North America",
    flag: Usa,
    networks: 2,
    rating: 4.8,
    price: 1.99,
    description: "Stay connected across Canada with seamless coverage.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.50", "Coast to coast", "Reliable networks", "No roaming fees"
    ],
    keyDescription:
      "Explore Canada from coast to coast with our reliable eSIM service. Perfect for ski trips, national park visits, and city exploration in Toronto, Vancouver, and Montreal.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "nigeria",
    slug: id("Nigeria"),
    country: "Nigeria",
    region: "Africa",
    flag: Uk,
    networks: 1,
    rating: 4.9,
    price: 1.99,
    description: "Reliable mobile data for traveling in Nigeria.",
    image: UkIm,
    type: "single-country",
    keyFeatures: [
      "4G coverage", "Instant activation", "Plans from $2.50", "Lagos coverage", "Secure internet", "No setup fees"
    ],
    keyDescription:
      "Stay connected in Nigeria for business travel, pilgrim groups, and tourist activities. Enjoy secure internet access in major cities including Lagos, Abuja, and beyond.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "france",
    slug: id("France"),
    country: "France",
    region: "Europe",
    flag: France,
    networks: 3,
    rating: 4.6,
    price: 1.99,
    description: "Fast internet access throughout France and Paris.",
    image: FranceIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.00", "Paris & Provence", "Fast networks", "Tourist friendly"
    ],
    keyDescription:
      "Explore France with seamless connectivity from Paris to the French Riviera. Perfect for wine tours, cultural visits, and romantic getaways with reliable 4G/5G coverage.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "china",
    slug: id("China"),
    country: "China",
    region: "Asia",
    flag: Japan,
    networks: 20,
    rating: 4.9,
    price: 1.99,
    description: "Comprehensive 4G/5G coverage across mainland China.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $2.00", "Beijing to Shanghai", "Wide coverage", "Affordable rates"
    ],
    keyDescription:
      "Explore mainland China with comprehensive 4G/5G coverage across major cities and provinces. Ideal for business travelers, tourists, and cultural explorers.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "australia",
    slug: id("Australia"),
    country: "Australia",
    region: "Oceania",
    flag: Usa,
    networks: 3,
    rating: 4.8,
    price: 2.49,
    description: "High-speed connectivity across Australia.",
    image: UsaIm,
    type: "single-country",
     keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.50", "Sydney to Perth", "Outback coverage", "Reliable networks"
    ],
    keyDescription:
      "Discover Australia from major cities to outback destinations with reliable eSIM coverage. Perfect for adventure travelers, business visitors, and digital nomads.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "spain",
    slug: id("Spain"),
    country: "Spain",
    region: "Europe",
    flag: Uk,
    networks: 3,
    rating: 4.7,
    price: 1.99,
    description: "Excellent coverage in Spain and Barcelona.",
    image: UkIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.00", "Barcelona to Madrid", "Beach coverage", "Fast networks"
    ],
    keyDescription:
      "Experience Spain with seamless connectivity from Barcelona's beaches to Madrid's vibrant culture. Perfect for sun seekers, foodies, and cultural travelers.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "thailand",
    slug: id("Thailand"),
    country: "Thailand",
    region: "Southeast Asia",
    flag: Japan,
    networks: 5,
    rating: 4.6,
    price: 1.99,
    description: "Stay connected while exploring Thailand.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "4G coverage", "Instant activation", "Plans from $2.50", "Bangkok to Islands", "Tourist friendly", "Affordable rates"
    ],
    keyDescription:
      "Explore Thailand and stay connected with fast, reliable data, perfect for beach getaways, temple visits, and traveling to Bangkok, Phuket, and Chiang Mai. Activate your Envilon eSIM instantly and access secure internet in all tourist destinations and major cities.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "india",
    slug: id("India"),
    country: "India",
    region: "South Asia",
    flag: Japan,
    networks: 8,
    rating: 4.5,
    price: 1.99,
    description: "Wide coverage across India with affordable rates.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "4G coverage", "Instant activation", "Plans from $1.50", "Pilgrimage routes", "Wide coverage", "Affordable data"
    ],
    keyDescription:
      "Stay connected across India for pilgrimage trips, business travel, and cultural exploration. Enjoy wide coverage from major cities to spiritual destinations with affordable rates.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "brazil",
    slug: id("Brazil"),
    country: "Brazil",
    region: "South America",
    flag: Usa,
    networks: 4,
    rating: 4.7,
    price: 2.99,
    description: "Connect across Brazil with reliable 4G coverage.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.00", "Rio to Amazon", "Reliable networks", "Wide availability"
    ],
    keyDescription:
      "Explore Brazil from Rio's beaches to the Amazon rainforest with reliable 4G coverage. Perfect for adventure travelers, business visitors, and carnival season tourists.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "mexico",
    slug: id("Mexico"),
    country: "Mexico",
    region: "North America",
    flag: Usa,
    networks: 3,
    rating: 4.6,
    price: 1.99,
    description: "Fast internet access throughout Mexico.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "4G coverage", "Instant activation", "Plans from $2.50", "Cancun to Mexico City", "Beach friendly", "Affordable plans"
    ],
    keyDescription:
      "Enjoy reliable connectivity across Mexico for beach vacations, cultural tours, and business travel. Perfect for exploring Cancun, Mexico City, and ancient Mayan ruins.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "singapore",
    slug: id("Singapore"),
    country: "Singapore",
    region: "Southeast Asia",
    flag: Japan,
    networks: 4,
    rating: 4.9,
    price: 2.49,
    description: "Ultra-fast 5G coverage in Singapore.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "5G coverage", "Instant activation", "Plans from $4.00", "Ultra-fast networks", "Everywhere coverage", "Premium speeds"
    ],
    keyDescription:
      "Experience Singapore's world-class 5G network with ultra-fast speeds. Perfect for business travelers, tech enthusiasts, and luxury destination visitors.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 250 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "south-korea",
    slug: id("South Korea"),
    country: "South Korea",
    region: "East Asia",
    flag: Japan,
    networks: 3,
    rating: 4.8,
    price: 2.49,
    description: "High-speed 5G networks across South Korea.",
    image: JapanIm,
    type: "single-country",
    keyFeatures: [
      "5G coverage", "Instant activation", "Plans from $3.50", "Seoul to Busan", "Ultra-fast speeds", "Gaming friendly"
    ],
    keyDescription:
      "Explore South Korea's cutting-edge 5G network from Seoul's tech hubs to cultural sites. Perfect for K-pop fans, tech enthusiasts, and business travelers.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 200 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "uae",
    slug: id("United Arab Emirates"),
    country: "United Arab Emirates",
    region: "Middle East",
    flag: Usa,
    networks: 2,
    rating: 4.8,
    price: 2.99,
    description: "Premium connectivity in Dubai and across UAE.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "5G coverage", "Instant activation", "Plans from $4.00", "Dubai & Abu Dhabi", "Premium networks", "Fast & reliable"
    ],
    keyDescription:
      "Enjoy premium 5G connectivity across Dubai and UAE for business meetings, luxury shopping, and desert adventures. Perfect for luxury travelers and business executives.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 200 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "nz",
    slug: id("New Zealand"),
    country: "New Zealand",
    region: "Oceania",
    flag: Uk,
    networks: 2,
    rating: 4.7,
    price: 2.49,
    description: "Reliable coverage across New Zealand.",
    image: UkIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage", "Instant activation", "Plans from $3.50", "Auckland to Queenstown", "Adventure friendly", "Nationwide coverage"
    ],
    keyDescription:
      "Explore New Zealand's stunning landscapes from Auckland to Queenstown with reliable eSIM coverage. Perfect for adventure seekers, hikers, and Lord of the Rings fans.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },

  // Regional eSIMs
  {
    id: "europe-esim",
    slug: id("Europe eSIM"),
    country: "Europe eSIM",
    region: "39 Countries",
    flag: Uk,
    networks: 150,
    rating: 4.9,
    price: 5.99,
    description:
      "Single eSIM for all of Europe. Travel across 39 countries with one seamless plan.",
    image: UkIm,
    type: "region",
    keyFeatures: [
      "5G coverage", "Single eSIM", "39 countries included", "No switching needed", "Instant activation", "Plans from $5.99"
    ],
    keyDescription:
      "Travel across 39 European countries with a single eSIM. From London to Barcelona, Vienna to Rome, enjoy seamless connectivity without changing SIMs. Perfect for European road trips and multi-country business tours.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "asia-esim",
    slug: id("Asia eSIM"),
    country: "Asia eSIM",
    region: "19 Countries",
    flag: Japan,
    networks: 120,
    rating: 4.8,
    price: 4.99,
    description:
      "Stay connected across Asia with coverage in 19 countries including Japan, Thailand, and Vietnam.",
    image: JapanIm,
    type: "region",
    keyFeatures: [
      "4G/5G coverage", "19 countries", "Single eSIM", "Instant activation", "No roaming fees", "Plans from $4.99"
    ],
    keyDescription:
      "Explore 19 Asian countries with one eSIM. From Tokyo's temples to Bangkok's markets, Bali's beaches to Singapore's skyline, stay connected across diverse Asian destinations.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "americas-esim",
    slug: id("Americas eSIM"),
    country: "Americas eSIM",
    region: "25 Countries",
    flag: Usa,
    networks: 110,
    rating: 4.7,
    price: 6.99,
    description:
      "Coverage across North, Central, and South America including USA, Canada, and Mexico.",
    image: UsaIm,
    type: "region",
    keyFeatures: [
      "4G/5G coverage", "25 countries", "Single eSIM", "Instant activation", "North to South America", "Plans from $6.99"
    ],
    keyDescription:
      "Travel across North, Central, and South America with one eSIM covering 25 countries. From New York to Rio de Janeiro, explore diverse cultures, cuisines, and landscapes.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "africa-esim",
    slug: id("Africa eSIM"),
    country: "Africa eSIM",
    region: "45 Countries",
    flag: Uk,
    networks: 95,
    rating: 4.6,
    price: 3.99,
    description: "Connect across 45 African countries with reliable 4G coverage.",
    image: UkIm,
    type: "region",
    keyFeatures: [
      "4G coverage", "45 countries", "Single eSIM", "Instant activation", "Affordable rates", "Plans from $3.99"
    ],
    keyDescription:
      "Experience Africa across 45 countries with reliable 4G coverage. From safari adventures in Kenya to city life in Lagos, stay connected throughout your African journey.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "oceania-esim",
    slug: id("Oceania eSIM"),
    country: "Oceania eSIM",
    region: "12 Countries",
    flag: Japan,
    networks: 45,
    rating: 4.8,
    price: 5.49,
    description:
      "Island hopping made easy with coverage across Oceania and the South Pacific.",
    image: JapanIm,
    type: "region",
    keyFeatures: [
      "4G/5G coverage", "12 island countries", "Single eSIM", "Island hopping easy", "Instant activation", "Plans from $5.49"
    ],
    keyDescription:
      "Explore Oceania's paradise islands with a single eSIM covering 12 countries. From Fiji to New Zealand, Samoa to Vanuatu, island hop without changing SIMs.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },

  // Global eSIM
  {
    id: "global-esim",
    slug: id("Global eSIM"),
    country: "Global eSIM",
    region: "200+ Countries",
    flag: Usa,
    networks: 500,
    rating: 4.9,
    price: 12.99,
    description:
      "Ultimate travel companion. Access to 200+ countries and territories worldwide.",
    image: UsaIm,
    type: "global",
    keyFeatures: [
      "4G/5G coverage", "200+ countries", "Always connected", "One eSIM", "Instant activation", "Worldwide coverage"
    ],
    keyDescription:
      "The ultimate travel companion for global nomads and world explorers. Access 200+ countries and territories worldwide with a single eSIM. Stay connected from the Arctic to tropical islands.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 150 Mbps",
      activation: "Automatic upon arrival"
    }
  },
  {
    id: "global-esim-premium",
    slug: id("Global eSIM Premium"),
    country: "Global eSIM Premium",
    region: "200+ Countries",
    flag: Uk,
    networks: 500,
    rating: 5.0,
    price: 19.99,
    description:
      "Premium global coverage with priority 5G access in major cities worldwide.",
    image: UkIm,
    type: "global",
    keyFeatures: [
      "5G priority", "200+ countries", "Premium speeds", "VIP support", "Instant activation", "Unlimited potential"
    ],
    keyDescription:
      "Premium global eSIM with priority 5G access in major worldwide cities. Perfect for luxury travelers, business executives, and those who demand the best connectivity everywhere.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      speed: "Up to 200 Mbps",
      activation: "Automatic upon arrival"
    }
  },

];

// Plans for each destination (keyed by destination id)
const DESTINATION_PLANS: Record<string, Plan[]> = {
  us: [
    { id: "us-1gb", data: "1GB", price: 4.0 },
    { id: "us-3gb", data: "3GB", price: 6.0 },
    { id: "us-5gb", data: "5GB", price: 8.0 },
    { id: "us-10gb", data: "10GB", price: 12.0 },
    { id: "us-15gb", data: "15GB", price: 15.0 },
    { id: "us-20gb", data: "20GB", price: 18.0 },
    { id: "us-30gb", data: "30GB", price: 23.98 },
    { id: "us-50gb", data: "50GB", price: 29.98 },
    { id: "us-100gb", data: "100GB", price: 43.98, popular: true },
    { id: "us-unlimited", data: "Unlimited", price: 49.99 },
  ],
  uk: [
    { id: "uk-1gb", data: "1GB", price: 3.0 },
    { id: "uk-3gb", data: "3GB", price: 5.0 },
    { id: "uk-5gb", data: "5GB", price: 7.0 },
    { id: "uk-10gb", data: "10GB", price: 10.0 },
    { id: "uk-15gb", data: "15GB", price: 13.0 },
    { id: "uk-20gb", data: "20GB", price: 16.0 },
    { id: "uk-30gb", data: "30GB", price: 21.0 },
    { id: "uk-50gb", data: "50GB", price: 27.0 },
    { id: "uk-100gb", data: "100GB", price: 39.98, popular: true },
    { id: "uk-unlimited", data: "Unlimited", price: 44.99 },
  ],
  germany: [
    { id: "de-1gb", data: "1GB", price: 3.0 },
    { id: "de-3gb", data: "3GB", price: 5.0 },
    { id: "de-5gb", data: "5GB", price: 7.0 },
    { id: "de-10gb", data: "10GB", price: 10.0 },
    { id: "de-15gb", data: "15GB", price: 13.0 },
    { id: "de-20gb", data: "20GB", price: 16.0 },
    { id: "de-30gb", data: "30GB", price: 21.0 },
    { id: "de-50gb", data: "50GB", price: 27.0 },
    { id: "de-100gb", data: "100GB", price: 39.98, popular: true },
    { id: "de-unlimited", data: "Unlimited", price: 44.99 },
  ],
  japan: [
    { id: "jp-1gb", data: "1GB", price: 3.5 },
    { id: "jp-3gb", data: "3GB", price: 5.5 },
    { id: "jp-5gb", data: "5GB", price: 7.5 },
    { id: "jp-10gb", data: "10GB", price: 11.0 },
    { id: "jp-15gb", data: "15GB", price: 14.0 },
    { id: "jp-20gb", data: "20GB", price: 17.0 },
    { id: "jp-30gb", data: "30GB", price: 22.0 },
    { id: "jp-50gb", data: "50GB", price: 28.0 },
    { id: "jp-100gb", data: "100GB", price: 40.98, popular: true },
    { id: "jp-unlimited", data: "Unlimited", price: 45.99 },
  ],
  canada: [
    { id: "ca-1gb", data: "1GB", price: 3.5 },
    { id: "ca-3gb", data: "3GB", price: 5.5 },
    { id: "ca-5gb", data: "5GB", price: 7.5 },
    { id: "ca-10gb", data: "10GB", price: 11.0 },
    { id: "ca-15gb", data: "15GB", price: 14.0 },
    { id: "ca-20gb", data: "20GB", price: 17.0 },
    { id: "ca-30gb", data: "30GB", price: 22.0 },
    { id: "ca-50gb", data: "50GB", price: 28.0 },
    { id: "ca-100gb", data: "100GB", price: 40.98, popular: true },
    { id: "ca-unlimited", data: "Unlimited", price: 45.99 },
  ],
  nigeria: [
    { id: "ng-1gb", data: "1GB", price: 2.5 },
    { id: "ng-3gb", data: "3GB", price: 4.5 },
    { id: "ng-5gb", data: "5GB", price: 6.5 },
    { id: "ng-10gb", data: "10GB", price: 9.0 },
    { id: "ng-15gb", data: "15GB", price: 12.0 },
    { id: "ng-20gb", data: "20GB", price: 15.0 },
    { id: "ng-30gb", data: "30GB", price: 20.0 },
    { id: "ng-50gb", data: "50GB", price: 26.0 },
    { id: "ng-100gb", data: "100GB", price: 38.98, popular: true },
    { id: "ng-unlimited", data: "Unlimited", price: 43.99 },
  ],
  france: [
    { id: "fr-1gb", data: "1GB", price: 3.0 },
    { id: "fr-3gb", data: "3GB", price: 5.0 },
    { id: "fr-5gb", data: "5GB", price: 7.0 },
    { id: "fr-10gb", data: "10GB", price: 10.0 },
    { id: "fr-15gb", data: "15GB", price: 13.0 },
    { id: "fr-20gb", data: "20GB", price: 16.0 },
    { id: "fr-30gb", data: "30GB", price: 21.0 },
    { id: "fr-50gb", data: "50GB", price: 27.0 },
    { id: "fr-100gb", data: "100GB", price: 39.98, popular: true },
    { id: "fr-unlimited", data: "Unlimited", price: 44.99 },
  ],
  china: [
    { id: "cn-1gb", data: "1GB", price: 2.0 },
    { id: "cn-3gb", data: "3GB", price: 4.0 },
    { id: "cn-5gb", data: "5GB", price: 6.0 },
    { id: "cn-10gb", data: "10GB", price: 8.0 },
    { id: "cn-15gb", data: "15GB", price: 11.0 },
    { id: "cn-20gb", data: "20GB", price: 14.0 },
    { id: "cn-30gb", data: "30GB", price: 19.0 },
    { id: "cn-50gb", data: "50GB", price: 25.0 },
    { id: "cn-100gb", data: "100GB", price: 37.98, popular: true },
    { id: "cn-unlimited", data: "Unlimited", price: 42.99 },
  ],
  australia: [
    { id: "au-1gb", data: "1GB", price: 3.5 },
    { id: "au-3gb", data: "3GB", price: 5.5 },
    { id: "au-5gb", data: "5GB", price: 7.5 },
    { id: "au-10gb", data: "10GB", price: 11.0 },
    { id: "au-15gb", data: "15GB", price: 14.0 },
    { id: "au-20gb", data: "20GB", price: 17.0 },
    { id: "au-30gb", data: "30GB", price: 22.0 },
    { id: "au-50gb", data: "50GB", price: 28.0 },
    { id: "au-100gb", data: "100GB", price: 40.98, popular: true },
    { id: "au-unlimited", data: "Unlimited", price: 45.99 },
  ],
  spain: [
    { id: "es-1gb", data: "1GB", price: 3.0 },
    { id: "es-3gb", data: "3GB", price: 5.0 },
    { id: "es-5gb", data: "5GB", price: 7.0 },
    { id: "es-10gb", data: "10GB", price: 10.0 },
    { id: "es-15gb", data: "15GB", price: 13.0 },
    { id: "es-20gb", data: "20GB", price: 16.0 },
    { id: "es-30gb", data: "30GB", price: 21.0 },
    { id: "es-50gb", data: "50GB", price: 27.0 },
    { id: "es-100gb", data: "100GB", price: 39.98, popular: true },
    { id: "es-unlimited", data: "Unlimited", price: 44.99 },
  ],
  thailand: [
    { id: "th-1gb", data: "1GB", price: 2.5 },
    { id: "th-3gb", data: "3GB", price: 4.5 },
    { id: "th-5gb", data: "5GB", price: 6.5 },
    { id: "th-10gb", data: "10GB", price: 9.0 },
    { id: "th-15gb", data: "15GB", price: 12.0 },
    { id: "th-20gb", data: "20GB", price: 15.0 },
    { id: "th-30gb", data: "30GB", price: 20.0 },
    { id: "th-50gb", data: "50GB", price: 26.0 },
    { id: "th-100gb", data: "100GB", price: 38.98, popular: true },
    { id: "th-unlimited", data: "Unlimited", price: 43.99 },
  ],
  india: [
    { id: "in-1gb", data: "1GB", price: 1.5 },
    { id: "in-3gb", data: "3GB", price: 3.5 },
    { id: "in-5gb", data: "5GB", price: 5.5 },
    { id: "in-10gb", data: "10GB", price: 7.0 },
    { id: "in-15gb", data: "15GB", price: 10.0 },
    { id: "in-20gb", data: "20GB", price: 13.0 },
    { id: "in-30gb", data: "30GB", price: 18.0 },
    { id: "in-50gb", data: "50GB", price: 24.0 },
    { id: "in-100gb", data: "100GB", price: 36.98, popular: true },
    { id: "in-unlimited", data: "Unlimited", price: 41.99 },
  ],
  brazil: [
    { id: "br-1gb", data: "1GB", price: 3.0 },
    { id: "br-3gb", data: "3GB", price: 5.0 },
    { id: "br-5gb", data: "5GB", price: 7.0 },
    { id: "br-10gb", data: "10GB", price: 10.0 },
    { id: "br-15gb", data: "15GB", price: 13.0 },
    { id: "br-20gb", data: "20GB", price: 16.0 },
    { id: "br-30gb", data: "30GB", price: 21.0 },
    { id: "br-50gb", data: "50GB", price: 27.0 },
    { id: "br-100gb", data: "100GB", price: 39.98, popular: true },
    { id: "br-unlimited", data: "Unlimited", price: 44.99 },
  ],
  mexico: [
    { id: "mx-1gb", data: "1GB", price: 2.5 },
    { id: "mx-3gb", data: "3GB", price: 4.5 },
    { id: "mx-5gb", data: "5GB", price: 6.5 },
    { id: "mx-10gb", data: "10GB", price: 9.0 },
    { id: "mx-15gb", data: "15GB", price: 12.0 },
    { id: "mx-20gb", data: "20GB", price: 15.0 },
    { id: "mx-30gb", data: "30GB", price: 20.0 },
    { id: "mx-50gb", data: "50GB", price: 26.0 },
    { id: "mx-100gb", data: "100GB", price: 38.98, popular: true },
    { id: "mx-unlimited", data: "Unlimited", price: 43.99 },
  ],
  singapore: [
    { id: "sg-1gb", data: "1GB", price: 4.0 },
    { id: "sg-3gb", data: "3GB", price: 6.0 },
    { id: "sg-5gb", data: "5GB", price: 8.0 },
    { id: "sg-10gb", data: "10GB", price: 12.0 },
    { id: "sg-15gb", data: "15GB", price: 15.0 },
    { id: "sg-20gb", data: "20GB", price: 18.0 },
    { id: "sg-30gb", data: "30GB", price: 23.0 },
    { id: "sg-50gb", data: "50GB", price: 29.0 },
    { id: "sg-100gb", data: "100GB", price: 41.98, popular: true },
    { id: "sg-unlimited", data: "Unlimited", price: 46.99 },
  ],
  "south-korea": [
    { id: "kr-1gb", data: "1GB", price: 3.5 },
    { id: "kr-3gb", data: "3GB", price: 5.5 },
    { id: "kr-5gb", data: "5GB", price: 7.5 },
    { id: "kr-10gb", data: "10GB", price: 11.0 },
    { id: "kr-15gb", data: "15GB", price: 14.0 },
    { id: "kr-20gb", data: "20GB", price: 17.0 },
    { id: "kr-30gb", data: "30GB", price: 22.0 },
    { id: "kr-50gb", data: "50GB", price: 28.0 },
    { id: "kr-100gb", data: "100GB", price: 40.98, popular: true },
    { id: "kr-unlimited", data: "Unlimited", price: 45.99 },
  ],
  uae: [
    { id: "ae-1gb", data: "1GB", price: 4.0 },
    { id: "ae-3gb", data: "3GB", price: 6.0 },
    { id: "ae-5gb", data: "5GB", price: 8.0 },
    { id: "ae-10gb", data: "10GB", price: 12.0 },
    { id: "ae-15gb", data: "15GB", price: 15.0 },
    { id: "ae-20gb", data: "20GB", price: 18.0 },
    { id: "ae-30gb", data: "30GB", price: 23.0 },
    { id: "ae-50gb", data: "50GB", price: 29.0 },
    { id: "ae-100gb", data: "100GB", price: 41.98, popular: true },
    { id: "ae-unlimited", data: "Unlimited", price: 46.99 },
  ],
  nz: [
    { id: "nz-1gb", data: "1GB", price: 3.5 },
    { id: "nz-3gb", data: "3GB", price: 5.5 },
    { id: "nz-5gb", data: "5GB", price: 7.5 },
    { id: "nz-10gb", data: "10GB", price: 11.0 },
    { id: "nz-15gb", data: "15GB", price: 14.0 },
    { id: "nz-20gb", data: "20GB", price: 17.0 },
    { id: "nz-30gb", data: "30GB", price: 22.0 },
    { id: "nz-50gb", data: "50GB", price: 28.0 },
    { id: "nz-100gb", data: "100GB", price: 40.98, popular: true },
    { id: "nz-unlimited", data: "Unlimited", price: 45.99 },
  ],

  // Regional eSIM plans
  "europe-esim": [
    { id: "eu-2gb", data: "2GB", price: 5.99 },
    { id: "eu-5gb", data: "5GB", price: 9.99 },
    { id: "eu-10gb", data: "10GB", price: 15.99 },
    { id: "eu-20gb", data: "20GB", price: 25.99 },
    { id: "eu-50gb", data: "50GB", price: 49.99, popular: true },
    { id: "eu-100gb", data: "100GB", price: 79.99 },
    { id: "eu-200gb", data: "200GB", price: 129.99 },
    { id: "eu-unlimited", data: "Unlimited", price: 159.99 },
  ],
  "asia-esim": [
    { id: "as-2gb", data: "2GB", price: 4.99 },
    { id: "as-5gb", data: "5GB", price: 8.99 },
    { id: "as-10gb", data: "10GB", price: 14.99 },
    { id: "as-20gb", data: "20GB", price: 24.99 },
    { id: "as-50gb", data: "50GB", price: 44.99, popular: true },
    { id: "as-100gb", data: "100GB", price: 69.99 },
    { id: "as-200gb", data: "200GB", price: 119.99 },
    { id: "as-unlimited", data: "Unlimited", price: 149.99 },
  ],
  "americas-esim": [
    { id: "am-2gb", data: "2GB", price: 6.99 },
    { id: "am-5gb", data: "5GB", price: 10.99 },
    { id: "am-10gb", data: "10GB", price: 16.99 },
    { id: "am-20gb", data: "20GB", price: 26.99 },
    { id: "am-50gb", data: "50GB", price: 49.99, popular: true },
    { id: "am-100gb", data: "100GB", price: 79.99 },
    { id: "am-200gb", data: "200GB", price: 129.99 },
    { id: "am-unlimited", data: "Unlimited", price: 159.99 },
  ],
  "africa-esim": [
    { id: "af-2gb", data: "2GB", price: 3.99 },
    { id: "af-5gb", data: "5GB", price: 7.99 },
    { id: "af-10gb", data: "10GB", price: 12.99 },
    { id: "af-20gb", data: "20GB", price: 22.99 },
    { id: "af-50gb", data: "50GB", price: 39.99, popular: true },
    { id: "af-100gb", data: "100GB", price: 59.99 },
    { id: "af-200gb", data: "200GB", price: 99.99 },
    { id: "af-unlimited", data: "Unlimited", price: 129.99 },
  ],
  "oceania-esim": [
    { id: "oc-2gb", data: "2GB", price: 5.49 },
    { id: "oc-5gb", data: "5GB", price: 9.49 },
    { id: "oc-10gb", data: "10GB", price: 15.49 },
    { id: "oc-20gb", data: "20GB", price: 25.49 },
    { id: "oc-50gb", data: "50GB", price: 44.99, popular: true },
    { id: "oc-100gb", data: "100GB", price: 69.99 },
    { id: "oc-200gb", data: "200GB", price: 119.99 },
    { id: "oc-unlimited", data: "Unlimited", price: 149.99 },
  ],

  // Global eSIM plans
  "global-esim": [
    { id: "gl-3gb", data: "3GB", price: 12.99 },
    { id: "gl-5gb", data: "5GB", price: 17.99 },
    { id: "gl-10gb", data: "10GB", price: 25.99 },
    { id: "gl-20gb", data: "20GB", price: 39.99 },
    { id: "gl-50gb", data: "50GB", price: 79.99, popular: true },
    { id: "gl-100gb", data: "100GB", price: 129.99 },
    { id: "gl-unlimited", data: "Unlimited", price: 199.99 },
  ],
  "global-esim-premium": [
    { id: "glp-5gb", data: "5GB (5G Priority)", price: 24.99 },
    { id: "glp-10gb", data: "10GB (5G Priority)", price: 34.99 },
    { id: "glp-20gb", data: "20GB (5G Priority)", price: 49.99 },
    { id: "glp-50gb", data: "50GB (5G Priority)", price: 89.99, popular: true },
    { id: "glp-100gb", data: "100GB (5G Priority)", price: 149.99 },
    { id: "glp-unlimited", data: "Unlimited (5G Priority)", price: 249.99 },
  ],
};

/**
 * Get a destination by slug
 */
export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

/**
 * Get destination detail with plans by destination id
 */
export function getDestinationDetail(id: string): DestinationDetail | undefined {
  const destination = DESTINATIONS.find((d) => d.id === id);
  if (!destination) return undefined;

  return {
    ...destination,
    plans: DESTINATION_PLANS[id] || [],
  };
}

/**
 * Get plans for a destination by id
 */
export function getPlans(destinationId: string): Plan[] {
  return DESTINATION_PLANS[destinationId] || [];
}

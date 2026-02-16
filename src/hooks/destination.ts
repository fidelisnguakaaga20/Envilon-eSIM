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
  sms: string;
  delivery: string;
  calls: string;
  networkType: string;
  HotspotTethering: string;
  coverage: string;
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
    networks: 1,
    rating: 4.8,
    price: 2.49,
    description:
      "Stay connected anywhere in the United States with nationwide 4G and 5G coverage powered by AT&T USA.",
    image: UsaIm,
    type: "single-country",
    keyFeatures: [
      "4G/5G coverage through AT&T USA",
      "Instant activation: connect within minutes of arrival",
      "Compatible with all eSIM-enabled smartphones and tablets",
      "Keep your local SIM active for calls or OTPs while using Envilon data",
      "Flexible pay-as-you-go plans with no contracts or hidden fees",
    ],
    keyDescription:
      "Travel across the United States and stay connected with high-speed data powered by AT&T USA. From New York to Los Angeles, enjoy stable, fast, and secure connections ideal for tourists, business travelers, and remote workers.",
    technicalDetails: {
      planDuration: "7, 15, or 30 days",
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    },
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "ge",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "jp",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "ca",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "ng",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "fr",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "cn",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "au",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "sp",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "th",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "in",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "br",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "mx",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "sg",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "sk",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "ua",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },

  // Regional eSIMs
  {
    id: "eu-esim",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "as-esim",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "am-esim",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "af-esim",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
    }
  },
  {
    id: "oc-esim",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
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
      activation: "Automatic upon arrival in the U.S.",
      delivery: "Instant after purchase via QR code or in-app installation",
      sms: "Not available",
      calls: "Not available, use internet-based apps such as WhatsApp, Telegram, or FaceTime",
      networkType: "4G LTE / 5G SA & NSA",
      speed: "Up to 200 Mbps (depending on network and location)",
      HotspotTethering: "Supported without limitations",
      coverage: "Nationwide 4G/5G network provided by AT&T USA",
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
    { id: "us-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "us-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "us-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "us-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "us-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "us-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "us-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "us-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "us-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "us-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "us-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "us-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "us-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "us-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "us-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "us-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "us-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "us-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  uk: [
    { id: "uk-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "uk-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "uk-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "uk-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "uk-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "uk-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "uk-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "uk-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "uk-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "uk-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "uk-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "uk-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "uk-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "uk-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "uk-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "uk-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "uk-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "uk-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  ge:[
    { id: "ge-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "ge-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "ge-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "ge-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "ge-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "ge-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "ge-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "ge-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "ge-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "ge-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "ge-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "ge-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "ge-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "ge-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "ge-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "ge-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "ge-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "ge-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  jp: [
    { id: "jp-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "jp-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "jp-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "jp-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "jp-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "jp-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "jp-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "jp-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "jp-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "jp-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "jp-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "jp-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "jp-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "jp-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "jp-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "jp-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "jp-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "jp-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  ca: [
    { id: "ca-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "ca-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "ca-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "ca-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "ca-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "ca-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "ca-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "ca-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "ca-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "ca-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "ca-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "ca-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "ca-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "ca-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "ca-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "ca-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "ca-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "ca-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  ng: [
    { id: "ng-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "ng-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "ng-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "ng-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "ng-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "ng-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "ng-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "ng-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "ng-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "ng-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "ng-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "ng-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "ng-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "ng-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "ng-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "ng-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "ng-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "ng-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  fr: [
    { id: "fr-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "fr-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "fr-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "fr-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "fr-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "fr-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "fr-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "fr-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "fr-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "fr-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "fr-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "fr-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "fr-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "fr-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "fr-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "fr-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "fr-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "fr-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  cn: [
    { id: "cn-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "cn-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "cn-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "cn-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "cn-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "cn-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "cn-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "cn-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "cn-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "cn-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "cn-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "cn-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "cn-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "cn-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "cn-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "cn-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "cn-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "cn-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  au: [
    { id: "au-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "au-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "au-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "au-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "au-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "au-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "au-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "au-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "au-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "au-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "au-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "au-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "au-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "au-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "au-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "au-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "au-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "au-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  sp: [
    { id: "sp-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "sp-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "sp-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "sp-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "sp-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "sp-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "sp-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "sp-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "sp-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "sp-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "sp-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "sp-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "sp-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "sp-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "sp-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "sp-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "sp-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "sp-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  th: [
    { id: "th-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "th-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "th-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "th-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "th-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "th-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "th-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "th-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "th-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "th-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "th-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "th-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "th-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "th-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "th-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "th-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "th-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "th-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  in: [
    { id: "in-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "in-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "in-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "in-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "in-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "in-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "in-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "in-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "in-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "in-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "in-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "in-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "in-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "in-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "in-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "in-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "in-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "in-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  br: [
    { id: "br-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "br-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "br-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "br-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "br-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "br-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "br-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "br-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "br-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "br-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "br-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "br-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "br-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "br-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "br-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "br-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "br-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "br-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  mx: [
    { id: "mx-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "mx-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "mx-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "mx-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "mx-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "mx-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "mx-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "mx-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "mx-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "mx-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "mx-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "mx-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "mx-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "mx-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "mx-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "mx-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "mx-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "mx-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  sg: [
    { id: "sg-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "sg-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "sg-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "sg-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "sg-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "sg-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "sg-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "sg-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "sg-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "sg-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "sg-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "sg-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "sg-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "sg-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "sg-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "sg-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "sg-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "sg-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "sk": [
    { id: "sk-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "sk-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "sk-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "sk-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "sk-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "sk-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "sk-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "sk-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "sk-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "sk-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "sk-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "sk-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "sk-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "sk-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "sk-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "sk-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "sk-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "sk-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  ua: [
    { id: "ua-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "ua-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "ua-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "ua-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "ua-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "ua-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "ua-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "ua-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "ua-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "ua-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "ua-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "ua-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "ua-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "ua-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "ua-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "ua-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "ua-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "ua-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  nz: [
    { id: "nz-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "nz-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "nz-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "nz-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "nz-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "nz-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "nz-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "nz-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "nz-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "nz-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "nz-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "nz-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "nz-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "nz-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "nz-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "nz-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "nz-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "nz-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],

  // Regional eSIM plans
  "eu-esim":[
    { id: "eu-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "eu-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "eu-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "eu-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "eu-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "eu-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "eu-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "eu-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "eu-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "eu-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "eu-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "eu-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "eu-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "eu-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "eu-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "eu-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "eu-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "eu-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "as-esim": [
    { id: "as-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "as-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "as-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "as-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "as-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "as-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "as-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "as-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "as-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "as-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "as-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "as-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "as-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "as-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "as-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "as-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "as-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "as-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "am-esim": [
    { id: "am-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "am-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "am-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "am-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "am-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "am-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "am-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "am-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "am-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "am-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "am-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "am-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "am-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "am-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "am-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "am-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "am-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "am-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "af-esim": [
    { id: "af-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "af-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "af-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "af-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "af-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "af-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "af-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "af-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "af-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "af-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "af-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "af-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "af-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "af-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "af-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "af-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "af-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "af-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "oc-esim": [
    { id: "oc-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "oc-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "oc-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "oc-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "oc-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "oc-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "oc-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "oc-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "oc-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "oc-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "oc-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "oc-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "oc-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "oc-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "oc-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "oc-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "oc-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "oc-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],

  // Global eSIM plans
  "global-esim": [
    { id: "gl-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "gl-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "gl-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "gl-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "gl-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "gl-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "gl-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "gl-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "gl-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "gl-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "gl-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "gl-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "gl-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "gl-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "gl-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "gl-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "gl-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "gl-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
  ],
  "global-esim-premium": [
    { id: "glp-1gb", data: "1GB", price: 2.16, validity: "7 Days" },
    { id: "glp-3gb", data: "3GB", price: 5.0, validity: "7 Days" },
    { id: "glp-5gb", data: "5GB", price: 7.5, validity: "7 Days" },
    { id: "glp-7gb", data: "7GB", price: 10.66, validity: "7 Days" },
    { id: "glp-10gb", data: "10GB", price: 14.72, validity: "15 Days" },
    { id: "glp-15gb", data: "15GB", price: 21.60, validity: "15 Days" },
    { id: "glp-20gb", data: "20GB", price: 28.08, validity: "30 Days" },
    { id: "glp-30gb", data: "30GB", price: 41.58, validity: "30 Days" },
    { id: "glp-45gb", data: "45GB", price: 61.42, validity: "90 Days" },
    { id: "glp-60gb", data: "60GB", price: 81.40, validity: "90 Days" },
    { id: "glp-100gb", data: "100GB", price: 133.78, validity: "180 Days", popular: true },

     // ✅ Unlimited options (unique ids)
    { id: "glp-unlimited-3d", data: "Unlimited", price: 6.08, validity: "3 Days" },
    { id: "glp-unlimited-5d", data: "Unlimited", price: 9.59, validity: "5 Days" },
    { id: "glp-unlimited-7d", data: "Unlimited", price: 13.1, validity: "7 Days" },
    { id: "glp-unlimited-10d", data: "Unlimited", price: 17.55, validity: "10 Days" },
    { id: "glp-unlimited-15d", data: "Unlimited", price: 25.65, validity: "15 Days" },
    { id: "glp-unlimited-20d", data: "Unlimited", price: 33.75, validity: "20 Days" },
    { id: "glp-unlimited-30d", data: "Unlimited", price: 49.55, validity: "30 Days" },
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

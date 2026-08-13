export type NavItem = {
  label: string
  href: string
}

export type Experience = {
  title: string
  region: string
  duration: string
  price: string
  image: string
  slug: string
  tags: string[]
  rating?: number
  daysCount?: number
}

export type FlightResult = {
  airline: string
  airlineLogo: string
  departureTime: string
  departureAirport: string
  arrivalTime: string
  arrivalAirport: string
  duration: string
  stops: number
  stopCity?: string
  originalPrice?: string
  price: string
  nextDay?: boolean
}

export type PriceTrendBar = {
  date: string
  price: number
  selected?: boolean
}

export type ItineraryDay = {
  dayNumber: number
  label: string
  title: string
  entries: TimelineEntry[]
}

export type TimelineEntry = {
  time: string
  title: string
  description: string
  image?: string
  curatorTip?: string
}

export type ItineraryDetail = {
  title: string
  fullTitle: string
  region: string
  duration: string
  daysCount: number
  price: string
  priceNote: string
  image: string
  galleryImages: string[]
  tags: string[]
  description: string
  curatorName: string
  curatorRole: string
  curatorAvatar: string
  days: ItineraryDay[]
  included: { icon: string; title: string; description: string }[]
}

export type ReferralEntry = {
  contact: string
  status: 'Rewarded' | 'Joined' | 'Invited'
  dateSent: string
  reward: string
}

export const navItems: NavItem[] = [
  { label: 'Explore', href: '/explore' },
  { label: 'Flights', href: '/flights' },
  { label: 'Stays', href: '/stays' },
  { label: 'How it works', href: '/refer' },
]

export const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCEEhLvYhwWHNqacKjjRAunDjRKLnTkUaC8I5ZujxvqZrxHU5g1-h3si_SIwK-jm8XGYhRuQeWuOcXcIlmKavlBP_HRV32OGpHLS6xbaexNuriSRMf3gqlFlwDzAh2IcJfBmoYanfr4rKI-rWypKZlzaoBrpVjsIZqTmsPZq0kQzjA5YXALu5Yg8QExLOVnTfA7lPT_2InG9xEbHj4yPpXQXujgtl-qGXs-VReZAE-rRXvXlz1Kq6k'

export const experiences: Experience[] = [
  {
    title: 'The Highland Route',
    region: 'Scotland',
    duration: '7 days',
    price: '$2,400',
    slug: 'amalfi-dream',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmtvMiIWjlx102Dz7sx6dF94e5H2edV1xEt9FfcoYMLAMdskoZkSDuv9kqXV7oPZ31Vyfgk-LhYYjbcU5HWXY_ZAWKbxPTi5xWPdhHz3BNGONOfkbdsb76JIznmaaq3cFO10TEQHoJaRO5MyOQkrcWPlvUXGnGDYtunHr1nBreDwZ3ecKUgMwMM_lw2fcMXRvDwTslDgC3NlFWac5daAzuwfARKZdD3TJZiSFT4f1SFC9CqOVxfb0',
    tags: ['Road Trip'],
    rating: 4.8,
    daysCount: 7,
  },
  {
    title: 'Serengeti Shadows',
    region: 'Tanzania',
    duration: '10 days',
    price: '$6,300',
    slug: 'marrakech-dusk',
    image:
      'https://images.unsplash.com/photo-1539650116574-75c0c6d72b04?auto=format&fit=crop&w=1200&q=80',
    tags: ['Safari'],
    rating: 4.9,
    daysCount: 10,
  },
  {
    title: 'Maldivian Solitude',
    region: 'Maldives',
    duration: '6 days',
    price: '$4,090',
    slug: 'kyoto-quiet-season',
    image:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    tags: ['Coastal'],
    rating: 4.7,
    daysCount: 6,
  },
]

export const flightResults: FlightResult[] = [
  {
    airline: 'Virgin Atlantic',
    airlineLogo: '✈',
    departureTime: '08:30',
    departureAirport: 'JFK',
    arrivalTime: '20:45',
    arrivalAirport: 'LHR',
    duration: '7h 15m',
    stops: 0,
    originalPrice: '$850',
    price: '$620',
    nextDay: false,
  },
  {
    airline: 'Icelandair',
    airlineLogo: '✈',
    departureTime: '19:15',
    departureAirport: 'EWR',
    arrivalTime: '10:00',
    arrivalAirport: 'LHR',
    duration: '9h 45m',
    stops: 1,
    stopCity: 'KEF',
    price: '$580',
    nextDay: true,
  },
]

export const priceTrends: PriceTrendBar[] = [
  { date: 'Oct 10', price: 720 },
  { date: 'Oct 11', price: 680 },
  { date: 'Oct 12', price: 620, selected: true },
  { date: 'Oct 13', price: 750 },
  { date: 'Oct 14', price: 690 },
  { date: 'Oct 15', price: 710 },
  { date: 'Oct 16', price: 740 },
]

export const itineraryDetails: Record<string, ItineraryDetail> = {
  'amalfi-dream': {
    title: 'The Amalfi Dream',
    fullTitle: 'The Amalfi Dream: Coastal Elegance & Culinary Secrets',
    region: 'Italy',
    duration: '7 days',
    daysCount: 7,
    price: '$4,250',
    priceNote: 'Based on double occupancy',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmtvMiIWjlx102Dz7sx6dF94e5H2edV1xEt9FfcoYMLAMdskoZkSDuv9kqXV7oPZ31Vyfgk-LhYYjbcU5HWXY_ZAWKbxPTi5xWPdhHz3BNGONOfkbdsb76JIznmaaq3cFO10TEQHoJaRO5MyOQkrcWPlvUXGnGDYtunHr1nBreDwZ3ecKUgMwMM_lw2fcMXRvDwTslDgC3NlFWac5daAzuwfARKZdD3TJZiSFT4f1SFC9CqOVxfb0',
    galleryImages: [
      'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80',
    ],
    tags: ['Coastal', 'Luxury', '7 Days'],
    description:
      'Experience the quintessential Italian coastline with curated access to hidden cliffside restaurants, private boat charters, and boutique family-owned vineyards.',
    curatorName: 'Elena Ricci',
    curatorRole: 'Local Expert & Sommelier',
    curatorAvatar: '',
    days: [
      {
        dayNumber: 1,
        label: 'Day 1: Arrival',
        title: 'Arrival in Positano',
        entries: [
          {
            time: '15:00',
            title: 'Check-in at Villa Treville',
            description:
              'Settle into your cliffside suite with panoramic views of the Tyrrhenian Sea. Enjoy a complimentary welcome aperitivo on the terrace.',
            image:
              'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
          },
          {
            time: '20:00',
            title: 'Dinner at La Sponda',
            description:
              "Experience Michelin-starred Mediterranean cuisine illuminated by four hundred candles. We've secured a table with the best view.",
            curatorTip:
              'Ask the sommelier for the off-menu vintage from the Furore vineyards to pair with the seafood catch of the day.',
          },
        ],
      },
      {
        dayNumber: 2,
        label: 'Day 2: Coastal Waters',
        title: 'Coastal Exploration',
        entries: [
          {
            time: '09:00',
            title: 'Private Boat to Capri',
            description:
              'Board a traditional gozzo boat for a scenic cruise along the coast, stopping at hidden coves and the Blue Grotto.',
          },
          {
            time: '13:00',
            title: 'Lunch at Da Paolino',
            description:
              'Dine under a canopy of lemon trees at this legendary Capri restaurant.',
          },
        ],
      },
      {
        dayNumber: 3,
        label: 'Day 3: Culinary Arts',
        title: 'Culinary Immersion',
        entries: [
          {
            time: '10:00',
            title: 'Cooking Class with Nonna Maria',
            description:
              'Learn the art of handmade pasta and traditional Campanian recipes in a centuries-old farmhouse kitchen.',
          },
        ],
      },
      {
        dayNumber: 4,
        label: 'Day 4: Historic Ruins',
        title: 'Ancient Discoveries',
        entries: [
          {
            time: '08:30',
            title: 'Private Tour of Pompeii',
            description:
              'Explore the ancient ruins with an archaeology professor, seeing areas closed to the general public.',
          },
        ],
      },
    ],
    included: [
      {
        icon: 'hotel',
        title: 'Luxury Accommodations',
        description: '6 Nights at 5-Star Properties',
      },
      {
        icon: 'directions_car',
        title: 'Private Transfers',
        description: 'Including coastal boat charters',
      },
    ],
  },
  'marrakech-dusk': {
    title: 'Marrakech at Dusk',
    fullTitle: 'Marrakech at Dusk: Desert Elegance & Hidden Riads',
    region: 'Morocco',
    duration: '6 days',
    daysCount: 6,
    price: '$3,140',
    priceNote: 'Based on double occupancy',
    image:
      'https://images.unsplash.com/photo-1539650116574-75c0c6d72b04?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80',
    ],
    tags: ['Desert', 'Design', 'Culture'],
    description:
      'Discover the vibrant souks, serene riads, and Atlas Mountain vistas on this curated journey through Morocco.',
    curatorName: 'Omar Benali',
    curatorRole: 'Cultural Guide & Artisan Expert',
    curatorAvatar: '',
    days: [
      {
        dayNumber: 1,
        label: 'Day 1: Arrival',
        title: 'Arrival in Marrakech',
        entries: [
          {
            time: '16:00',
            title: 'Check-in at Riad Yasmine',
            description:
              'Settle into your private courtyard riad in the heart of the Medina.',
          },
        ],
      },
    ],
    included: [
      {
        icon: 'hotel',
        title: 'Boutique Riads',
        description: '5 Nights in curated properties',
      },
      {
        icon: 'explore',
        title: 'Guided Excursions',
        description: 'Atlas Mountains & desert camp',
      },
    ],
  },
  'kyoto-quiet-season': {
    title: 'Kyoto in Quiet Season',
    fullTitle: 'Kyoto in Quiet Season: Temples, Gardens & Tea Ceremonies',
    region: 'Japan',
    duration: '7 days',
    daysCount: 7,
    price: '$4,090',
    priceNote: 'Based on double occupancy',
    image:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80',
    ],
    tags: ['Cultural', 'Garden', 'Cuisine'],
    description:
      'Experience the tranquility of Kyoto during its most peaceful season, with private temple visits and traditional tea ceremonies.',
    curatorName: 'Yuki Tanaka',
    curatorRole: 'Cultural Heritage Specialist',
    curatorAvatar: '',
    days: [
      {
        dayNumber: 1,
        label: 'Day 1: Arrival',
        title: 'Arrival in Kyoto',
        entries: [
          {
            time: '15:00',
            title: 'Check-in at Aman Kyoto',
            description:
              'Arrive at your forest retreat and enjoy a welcome matcha ceremony.',
          },
        ],
      },
    ],
    included: [
      {
        icon: 'hotel',
        title: 'Premium Ryokans',
        description: '6 Nights at traditional inns',
      },
      {
        icon: 'train',
        title: 'Rail Passes',
        description: 'JR Pass & local transit included',
      },
    ],
  },
}

export const referralEntries: ReferralEntry[] = [
  {
    contact: 'Sarah Jenkins',
    status: 'Rewarded',
    dateSent: 'Oct 12, 2024',
    reward: '+$200 Credit',
  },
  {
    contact: 'Michael Chen',
    status: 'Joined',
    dateSent: 'Oct 28, 2024',
    reward: 'Pending Trip',
  },
  {
    contact: 'Emma Thompson',
    status: 'Invited',
    dateSent: 'Nov 02, 2024',
    reward: 'Awaiting Signup',
  },
]

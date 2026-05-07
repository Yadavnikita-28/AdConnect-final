export type AdSpace = {
  id: string
  title: string
  location: string
  dimensions: string
  price: number
  period: string
  duration: string
  imageSrc: string
  images: string[]
  availability: string
  tags: string[]
  description: string
  highlights: string[]
  addressLines: string[]
  // Detailed fields for AdSpaceDetails view
  perfectFor?: string[]
  dailyReach?: string
  audienceType?: string
  illumination?: string
  minimumDuration?: string
  features?: string[]
  visibilityHighlights?: string[]
  locationDescription?: string
  nearbyLandmarks?: string
  trafficType?: string
  peakHours?: string
  access?: string
  mapDescription?: string
  guidelines?: string[]
  hostNotes?: string
  leadTime?: string
  hostInitials?: string
  hostName?: string
  hostRating?: string
}

export const adSpaces: AdSpace[] = [
  {
    id: '1',
    title: 'Highway Billboard',
    location: 'Arcop East Highway',
    dimensions: '14x48 ft',
    price: 5000,
    period: 'per week',
    duration: '8 days',
    imageSrc: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1465447142348-e9952c393450?w=1200&h=800&fit=crop',
    ],
    availability: 'Available',
    tags: ['Billboard', '14x48 ft', 'High Visibility', '50K+ cars/day'],
    description:
      'Prime highway billboard at Arcop East Highway for high-impact advertising. Capture 50,000+ daily commuters in a top visibility spot.',
    highlights: [
      'High impact 14x48 ft billboard on Arcop East Highway.',
      'Maximum visibility with 50K+ vehicles passing daily.',
      'Strategic location near downtown business district.',
      'Ideal for large-scale brand exposure campaigns.',
    ],
    addressLines: ['East Arcop City', 'Vibgyor Road', 'East Arcop City'],
  },
  {
    id: '2',
    title: 'Mall Digital Display',
    location: 'Grand Square Mall',
    dimensions: '1920x1080 px (LCD)',
    price: 7500,
    period: 'per week',
    duration: '7 days',
    imageSrc: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=900&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=1200&h=800&fit=crop',
    ],
    availability: 'Available',
    tags: ['Digital Display', 'LCD', 'High Footfall', 'Mall'],
    description:
      'High-traffic digital display inside Grand Square Mall. Perfect for product launches and seasonal promotions with constant visitor exposure.',
    highlights: [
      'Premium 1920x1080 LCD placement in main atrium.',
      'High visitor frequency and long dwell times.',
      'Ideal for retail, dining, and lifestyle brands.',
      'Flexible creative rotations available.',
    ],
    addressLines: ['Grand Square Mall', 'Atrium Level 1', 'Arcop City'],
  },
  {
    id: '3',
    title: 'Downtown Banner',
    location: 'Downtown Central',
    dimensions: '36x60 ft',
    price: 12000,
    period: 'per week',
    duration: '9 days',
    imageSrc: 'https://images.unsplash.com/photo-1551421135-d494a01d5183?w=900&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551421135-d494a01d5183?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1465447142348-e9952c393450?w=1200&h=800&fit=crop',
    ],
    availability: 'Limited',
    tags: ['Banner', 'Downtown', 'Large Format', 'Prime'],
    description:
      'Large-format banner space in the heart of Downtown Central. Great for brand dominance with strong pedestrian and vehicle visibility.',
    highlights: [
      '36x60 ft premium banner in downtown corridor.',
      'High pedestrian + vehicle mix for broad reach.',
      'Excellent for events and brand announcements.',
      'Strong line-of-sight from multiple approach roads.',
    ],
    addressLines: ['Downtown Central', 'Main Junction', 'Arcop City'],
  },
]

export function getAdSpaceById(id: string) {
  return adSpaces.find((space) => space.id === id)
}

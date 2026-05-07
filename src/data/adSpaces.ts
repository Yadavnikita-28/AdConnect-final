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
    tags: ['Digital Display', 'High Footfall', '25K+ views/day'],
    description:
      'Premium mall LCD display in a high-footfall zone. Great for promotions, brand awareness, and seasonal campaigns.',
    highlights: [
      'Full HD digital display with crisp visuals.',
      'Positioned near main entrance with peak footfall.',
      'Great for short-run promotions and offers.',
      'Ideal for retail, food & beverage, and events.',
    ],
    addressLines: ['Grand Square Mall', 'Central Atrium', 'Level 1'],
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
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=800&fit=crop',
    ],
    availability: 'Available',
    tags: ['Banner', 'Prime Location', '30K+ views/day'],
    description:
      'Large-format downtown banner placement. Strong visibility during peak hours with steady pedestrian and vehicle traffic.',
    highlights: [
      'Prime downtown placement for maximum exposure.',
      'Large format for bold, readable creative.',
      'High daily impressions from mixed traffic.',
      'Perfect for launches and city-wide campaigns.',
    ],
    addressLines: ['Downtown Central', 'Main Boulevard', 'Central Business Area'],
  },
]

export function getAdSpaceById(id: string) {
  return adSpaces.find((s) => s.id === id)
}

export type ListingStatus = 'Active' | 'Pending'

export type Listing = {
  id: number
  title: string
  location: string
  status: ListingStatus
  views: number
  price: string
  image: string
}

export const mockListings: Listing[] = [
  {
    id: 1,
    title: 'Premium Billboard - Highway 101',
    location: 'Highway 101, San Francisco',
    status: 'Active',
    views: 234,
    price: '₹8,000/week',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    title: 'Shopping Mall Digital Screen',
    location: 'City Center Mall',
    status: 'Active',
    views: 567,
    price: '₹6,500/week',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    title: 'Metro Station Banner',
    location: 'Central Metro Station',
    status: 'Pending',
    views: 89,
    price: '₹4,000/week',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
  },
]

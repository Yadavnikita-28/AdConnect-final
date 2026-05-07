export type BookingStatus = 'Confirmed' | 'Pending'

export type Booking = {
  id: number
  spaceTitle: string
  location: string
  startDate: string
  endDate: string
  status: BookingStatus
  amount: string
  duration: string
}

export const mockBookings: Booking[] = [
  {
    id: 1,
    spaceTitle: 'Highway Billboard',
    location: 'Arcola Fast Highway',
    startDate: '2026-01-10',
    endDate: '2026-01-17',
    status: 'Confirmed',
    amount: '₹5,000',
    duration: '8 days',
  },
  {
    id: 2,
    spaceTitle: 'Mall Digital Display',
    location: 'Grand Square Mall',
    startDate: '2026-01-15',
    endDate: '2026-01-22',
    status: 'Confirmed',
    amount: '₹7,500',
    duration: '7 days',
  },
  {
    id: 3,
    spaceTitle: 'Downtown Banner',
    location: 'Downtown Central',
    startDate: '2026-01-20',
    endDate: '2026-01-29',
    status: 'Pending',
    amount: '₹12,000',
    duration: '9 days',
  },
]

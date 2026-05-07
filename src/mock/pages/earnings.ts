export type EarningsItem = {
  month: string
  amount: number
  bookings: number
}

export const earningsData: EarningsItem[] = [
  { month: 'January', amount: 45000, bookings: 12 },
  { month: 'December', amount: 38000, bookings: 10 },
  { month: 'November', amount: 42000, bookings: 11 },
]

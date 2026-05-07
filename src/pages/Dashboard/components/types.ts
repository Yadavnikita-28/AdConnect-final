export type DashboardTabKey = 'locations' | 'bookings' | 'earnings' | 'upcoming'

export type DashboardTab = {
  key: DashboardTabKey
  label: string
}

export type DashboardUser = {
  name: string
  avatar: string
}

export type NewSpaceDraft = {
  title: string
  adType: string
  location: string
  dimensions: string
  visibility: string
  dailyTraffic: string
  slots: string
  description: string
  priceWeekly: string
  budget: string
  startDate: string
}

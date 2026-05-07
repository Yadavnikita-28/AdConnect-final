export type DashboardStatCard = {
  title: string
  value: string
  bg: string
  border: string
  lightBg: string
  lightBorder: string
  lightText: string
  lightSubtext: string
}

export type DashboardTableAdSpace = {
  id: number
  title: string
  location: string
  size: string
  price: string
  period: string
  image: string
  totalEarnings: string
  available: number
  inquiries: number
}

export type DashboardDefaultUser = {
  name: string
  email: string
  avatar: string
}

export const dashboardStatsCards: DashboardStatCard[] = [
  {
    title: 'Total Ad Spaces',
    value: '10',
    bg: 'linear-gradient(135deg, rgba(139, 92, 246, 0.45) 0%, rgba(109, 40, 217, 0.25) 100%)',
    border: 'rgba(139, 92, 246, 0.55)',
    lightBg: '#ffffff',
    lightBorder: '#e0d4f7',
    lightText: '#7c3aed',
    lightSubtext: '#9333ea',
  },
  {
    title: 'Active Bookings',
    value: '23',
    bg: 'linear-gradient(135deg, rgba(59, 130, 246, 0.45) 0%, rgba(37, 99, 235, 0.25) 100%)',
    border: 'rgba(59, 130, 246, 0.55)',
    lightBg: '#ffffff',
    lightBorder: '#bfdbfe',
    lightText: '#2563eb',
    lightSubtext: '#3b82f6',
  },
  {
    title: 'Total Earnings',
    value: '₹1,34,000',
    bg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.45) 0%, rgba(5, 150, 105, 0.25) 100%)',
    border: 'rgba(16, 185, 129, 0.55)',
    lightBg: '#ffffff',
    lightBorder: '#a7f3d0',
    lightText: '#059669',
    lightSubtext: '#10b981',
  },
  {
    title: 'Upcoming Bookings',
    value: '5',
    bg: 'linear-gradient(135deg, rgba(251, 146, 60, 0.45) 0%, rgba(234, 88, 12, 0.25) 100%)',
    border: 'rgba(251, 146, 60, 0.55)',
    lightBg: '#ffffff',
    lightBorder: '#fdba74',
    lightText: '#ea580c',
    lightSubtext: '#f97316',
  },
]

export const dashboardAdSpaces: DashboardTableAdSpace[] = [
  {
    id: 1,
    title: 'Highway Billboard',
    location: 'Arcop East Highway',
    size: '48x48 ft',
    price: '₹9,600',
    period: 'per week',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    totalEarnings: '₹16,000',
    available: 8,
    inquiries: 0,
  },
  {
    id: 2,
    title: 'Mall Digital Display',
    location: 'Grand Square Mall',
    size: '1920x1080 px (LCD)',
    price: '₹1,500',
    period: 'per week',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=300&fit=crop',
    totalEarnings: '₹18,000',
    available: 7,
    inquiries: 2,
  },
  {
    id: 3,
    title: 'Downtown Banner',
    location: 'Downtown Central',
    size: '36x60 ft',
    price: '₹12,000',
    period: 'per week',
    image: 'https://images.unsplash.com/photo-1551421135-d494a01d5183?w=400&h=300&fit=crop',
    totalEarnings: '₹9,000',
    available: 9,
    inquiries: 0,
  },
]

export const dashboardDefaultUser: DashboardDefaultUser = {
  name: 'Nikita Yadav',
  email: 'nikita.yadav@example.com',
  avatar: 'https://i.pravatar.cc/150?img=3',
}

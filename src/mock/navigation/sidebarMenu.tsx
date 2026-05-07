import DashboardIcon from '@mui/icons-material/Dashboard'
import ListAltIcon from '@mui/icons-material/ListAlt'
import BookOnlineIcon from '@mui/icons-material/BookOnline'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import PersonIcon from '@mui/icons-material/Person'
import SettingsIcon from '@mui/icons-material/Settings'

import type { ReactNode } from 'react'

export type SidebarMenuItem = {
  label: string
  icon: ReactNode
  path: string
}

export const sidebarMenuItems: SidebarMenuItem[] = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'List Space', icon: <ListAltIcon />, path: '/list' },
  { label: 'Bookings', icon: <BookOnlineIcon />, path: '/bookings' },
  { label: 'Earnings', icon: <TrendingUpIcon />, path: '/earnings' },
  { label: 'Profile', icon: <PersonIcon />, path: '/profile' },
  { label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
]

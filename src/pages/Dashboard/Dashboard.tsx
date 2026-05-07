import { useMemo, useState } from 'react'
import { Box, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { dashboardDefaultUser } from '../../mock/pages/dashboard'
import AddNewSpaceDialog from './components/AddNewSpaceDialog'
import HeaderSection from './components/HeaderSection'
import SearchBar from './components/SearchBar'
import StatsGrid from './components/StatsGrid'
import TabsAndCta, { type TabsAndCtaKey } from './components/TabsAndCta.tsx'
import AdSpacesTable from './components/AdSpacesTable'
import { useDashboardStyles } from './Dashboard.styles.ts'

export type DashboardUser = {
  name: string
  email: string
  avatar: string
}

export default function Dashboard() {
  const classes = useDashboardStyles()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<TabsAndCtaKey>('locations')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [user] = useState<DashboardUser>(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      try {
        return JSON.parse(storedUser)
      } catch {
        // ignore
      }
    }
    return {
      ...dashboardDefaultUser,
    }
  })

  const tabs = useMemo(
    () => [
      { key: 'locations' as const, label: 'My Ad Locations' },
      { key: 'bookings' as const, label: 'Bookings' },
      { key: 'earnings' as const, label: 'Earnings' },
      { key: 'upcoming' as const, label: 'Upcoming Bookings' },
    ],
    [],
  )

  const handleLogout = () => {
    navigate('/')
  }

  const handleOpenAddDialog = () => setIsAddDialogOpen(true)
  const handleCloseAddDialog = () => setIsAddDialogOpen(false)

  return (
    <Box className={classes.root}>
      <Sidebar onLogout={handleLogout} />
      <Box className={classes.contentWrapper}>
        <Box className={classes.contentInner}>
          <HeaderSection userName={user.name} userAvatar={user.avatar} />

          <SearchBar />

          <StatsGrid />

          <TabsAndCta
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onOpenAddDialog={handleOpenAddDialog}
          />

          <AddNewSpaceDialog open={isAddDialogOpen} onClose={handleCloseAddDialog} />

          <Typography variant="h5" className={classes.sectionTitle}>
            My Ad Spaces
          </Typography>

          <AdSpacesTable />
        </Box>
      </Box>
    </Box>
  )
}

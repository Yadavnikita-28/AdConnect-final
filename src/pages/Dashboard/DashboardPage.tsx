import { Box, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { dashboardAdSpaces, dashboardDefaultUser, dashboardStatsCards } from '../../mock/pages/dashboard'

import { AddSpaceDialog } from './components/AddSpaceDialog'
import { DashboardAdSpacesTable } from './components/DashboardAdSpacesTable'
import { DashboardHeader } from './components/DashboardHeader'
import { DashboardSearchBar } from './components/DashboardSearchBar'
import { DashboardStatsGrid } from './components/DashboardStatsGrid'
import { DashboardTabsRow } from './components/DashboardTabsRow'
import type { DashboardTab, DashboardTabKey, DashboardUser, NewSpaceDraft } from './components/types'

export default function DashboardPage() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<DashboardTabKey>('locations')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const [draft, setDraft] = useState<NewSpaceDraft>({
    title: '',
    adType: 'billboard',
    location: 'east-arcop',
    dimensions: '',
    visibility: '',
    dailyTraffic: '',
    slots: '',
    description: '',
    priceWeekly: '',
    budget: '',
    startDate: '',
  })

  const [user] = useState<DashboardUser>(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      try {
        return JSON.parse(storedUser)
      } catch {
        // ignore
      }
    }
    return { ...dashboardDefaultUser }
  })

  const tabs = useMemo<DashboardTab[]>(
    () => [
      { key: 'locations', label: 'My Ad Locations' },
      { key: 'bookings', label: 'Bookings' },
      { key: 'earnings', label: 'Earnings' },
      { key: 'upcoming', label: 'Upcoming Bookings' },
    ],
    [],
  )

  const handleLogout = () => navigate('/')
  const handleOpenAddDialog = () => setIsAddDialogOpen(true)
  const handleCloseAddDialog = () => setIsAddDialogOpen(false)
  const handleAddSpace = () => setIsAddDialogOpen(false)

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, #2a2a2a 0%, #151515 40%, #000000 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'radial-gradient(700px 240px at 30% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Sidebar onLogout={handleLogout} />

      <Box
        sx={{
          flex: 1,
          ml: '240px',
          minHeight: '100vh',
          color: '#fff',
          py: { xs: 2.5, md: 4 },
          px: { xs: 2, md: 4 },
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 1200, mx: 'auto' }}>
          <DashboardHeader user={user as DashboardUser} />
          <DashboardSearchBar />
          <DashboardStatsGrid stats={dashboardStatsCards} />

          <DashboardTabsRow tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} onAddClick={handleOpenAddDialog} />

          <AddSpaceDialog
            open={isAddDialogOpen}
            onClose={handleCloseAddDialog}
            onAdd={handleAddSpace}
            draft={draft}
            onDraftChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
          />

          <Typography
            variant="h5"
            sx={{
              mt: { xs: 1, md: 1.5 },
              mb: 1.5,
              fontWeight: 900,
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              color: '#fff',
            }}
          >
            My Ad Spaces
          </Typography>

          <DashboardAdSpacesTable adSpaces={dashboardAdSpaces} />
        </Box>
      </Box>
    </Box>
  )
}

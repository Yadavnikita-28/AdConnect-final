import { Box, Container } from '@mui/material'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { earningsData } from '../../mock/pages/earnings'
import EarningsHeader from './components/EarningsHeader'
import EarningsStatsCards from './components/EarningsStatsCards'
import EarningsMonthlyBreakdown from './components/EarningsMonthlyBreakdown'
import { useEarningsStyles } from './Earnings.styles.ts'
import { useThemeMode } from '../../theme/ThemeModeContext'

export default function Earnings() {
  const classes = useEarningsStyles()
  const navigate = useNavigate()
  const { mode } = useThemeMode()

  const handleLogout = () => {
    navigate('/')
  }

  const totalEarnings = earningsData.reduce((sum, item) => sum + item.amount, 0)
  const totalBookings = earningsData.reduce((sum, item) => sum + item.bookings, 0)

  return (
    <Box 
      className={classes.root}
      sx={{
        background: mode === 'dark'
          ? 'radial-gradient(ellipse at top, #2a2a2a 0%, #151515 40%, #000000 100%)'
          : '#f1f5f9',
      }}
    >
      <Sidebar onLogout={handleLogout} />
      <Box 
        className={classes.contentWrapper}
        sx={{
          color: mode === 'dark' ? '#fff' : '#1e293b',
        }}
      >
        <Container maxWidth="lg" className={classes.container}>
          <EarningsHeader />
          <EarningsStatsCards totalEarnings={totalEarnings} totalBookings={totalBookings} />
          <EarningsMonthlyBreakdown />
        </Container>
      </Box>
    </Box>
  )
}

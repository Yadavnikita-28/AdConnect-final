import { Card, CardContent, Typography, Box } from '@mui/material'
import Grid from '@mui/material/GridLegacy'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn'

import { earningsData } from '../../../mock/pages/earnings'
import type { EarningsItem } from '../../../mock/pages/earnings'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export type EarningsStatsCardsProps = {
  totalEarnings: number
  totalBookings: number
}

export default function EarningsStatsCards({ totalEarnings, totalBookings }: EarningsStatsCardsProps) {
  const { mode } = useThemeMode()
  const thisMonth: EarningsItem | undefined = earningsData[0]

  const cardSx = {
    background: mode === 'dark'
      ? 'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)'
      : '#ffffff',
    backdropFilter: mode === 'dark' ? 'blur(22px)' : 'none',
    border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid #e2e8f0',
    borderRadius: 4,
    boxShadow: mode === 'dark' ? '0 14px 70px rgba(0,0,0,0.55)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
  }

  const iconBoxBase = {
    width: 56,
    height: 56,
    borderRadius: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(0,0,0,0.1)',
  }

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} md={4}>
        <Card sx={cardSx}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  ...iconBoxBase,
                  background:
                    'linear-gradient(135deg, rgba(16, 185, 129, 0.85) 0%, rgba(6, 95, 70, 0.6) 100%)',
                }}
              >
                <AccountBalanceWalletIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b', mb: 0.5 }}>
                  Total Earnings
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                  ₹{totalEarnings.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={cardSx}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  ...iconBoxBase,
                  background:
                    'linear-gradient(135deg, rgba(245, 158, 11, 0.85) 0%, rgba(120, 53, 15, 0.6) 100%)',
                }}
              >
                <MonetizationOnIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b', mb: 0.5 }}>
                  This Month
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                  ₹{thisMonth?.amount.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={cardSx}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  ...iconBoxBase,
                  background:
                    'linear-gradient(135deg, rgba(37, 99, 235, 0.85) 0%, rgba(30, 58, 138, 0.6) 100%)',
                }}
              >
                <TrendingUpIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b', mb: 0.5 }}>
                  Total Bookings
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                  {totalBookings}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

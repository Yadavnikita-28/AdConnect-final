import { Box, Container, Typography, Card, CardContent, LinearProgress } from '@mui/material'
import Grid from '@mui/material/GridLegacy'
import Sidebar from '../../components/layout/Sidebar'
import { useNavigate } from 'react-router-dom'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn'

import { earningsData } from '../../mock/pages/earnings'

export default function EarningsPage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  const totalEarnings = earningsData.reduce((sum, item) => sum + item.amount, 0)
  const totalBookings = earningsData.reduce((sum, item) => sum + item.bookings, 0)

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
        <Container maxWidth="lg" sx={{ maxWidth: 1200 }}>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 900,
                mb: 1,
                background: 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              Earnings
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
              Track your revenue and income
            </Typography>
          </Box>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background:
                    'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
                  backdropFilter: 'blur(22px)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: 4,
                  boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.85) 0%, rgba(6, 95, 70, 0.6) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <AccountBalanceWalletIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 0.5 }}>
                        Total Earnings
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        ₹{totalEarnings.toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background:
                    'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
                  backdropFilter: 'blur(22px)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: 4,
                  boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.85) 0%, rgba(120, 53, 15, 0.6) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <MonetizationOnIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 0.5 }}>
                        This Month
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        ₹{earningsData[0].amount.toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  background:
                    'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
                  backdropFilter: 'blur(22px)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: 4,
                  boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.85) 0%, rgba(30, 58, 138, 0.6) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <TrendingUpIcon sx={{ fontSize: 32 }} />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 0.5 }}>
                        Total Bookings
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {totalBookings}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card
            sx={{
              background:
                'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
              backdropFilter: 'blur(22px)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: 4,
              boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Monthly Breakdown
              </Typography>
              {earningsData.map((item, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {item.month}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 900, color: '#6ee7b7' }}>
                      ₹{item.amount.toLocaleString()}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(item.amount / 50000) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.14)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 4,
                        background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.95) 0%, rgba(6, 95, 70, 0.7) 100%)',
                      },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', mt: 0.5, display: 'block' }}>
                    {item.bookings} bookings
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  )
}

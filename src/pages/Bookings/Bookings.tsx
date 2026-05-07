import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import { Box, Card, CardContent, Chip, Container, Divider, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { mockBookings } from '../../mock/pages/bookings'
import { useBookingsStyles } from './Bookings.styles.ts'
import { useThemeMode } from '../../theme/ThemeModeContext'

export default function Bookings() {
  const classes = useBookingsStyles()
  const navigate = useNavigate()
  const { mode } = useThemeMode()

  const handleLogout = () => {
    navigate('/')
  }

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
        <Container maxWidth="lg" sx={{ maxWidth: 1200 }}>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 900,
                mb: 1,
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)'
                  : 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              My Bookings
            </Typography>
            <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b', fontWeight: 600 }}>
              Track all your ad space bookings
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {mockBookings.map((booking) => (
              <Card
                key={booking.id}
                sx={{
                  background: mode === 'dark'
                    ? 'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)'
                    : '#ffffff',
                  backdropFilter: mode === 'dark' ? 'blur(22px)' : 'none',
                  border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid #e2e8f0',
                  borderRadius: 4,
                  transition: 'all 0.3s ease',
                  boxShadow: mode === 'dark' ? '0 14px 70px rgba(0,0,0,0.55)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: mode === 'dark' ? '0 20px 90px rgba(0,0,0,0.65)' : '0 8px 16px rgba(0, 0, 0, 0.15)',
                    border: mode === 'dark' ? '1px solid rgba(255,255,255,0.18)' : '1px solid #cbd5e1',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                        {booking.spaceTitle}
                      </Typography>
                      <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b', mb: 1 }}>
                        {booking.location}
                      </Typography>
                      <Chip
                        label={booking.status}
                        size="small"
                        sx={{
                          bgcolor:
                            booking.status === 'Confirmed'
                              ? 'rgba(34, 197, 94, 0.16)'
                              : 'rgba(245, 158, 11, 0.16)',
                          border:
                            booking.status === 'Confirmed'
                              ? '1px solid rgba(34, 197, 94, 0.26)'
                              : '1px solid rgba(245, 158, 11, 0.26)',
                          color: booking.status === 'Confirmed' 
                            ? (mode === 'dark' ? '#6ee7b7' : '#10b981')
                            : (mode === 'dark' ? '#fde68a' : '#f59e0b'),
                          fontWeight: 800,
                        }}
                      />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                      {booking.amount}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2, borderColor: mode === 'dark' ? 'rgba(255,255,255,0.10)' : '#e2e8f0' }} />
                  <Box sx={{ display: 'flex', gap: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon sx={{ fontSize: 18, color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b' }} />
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ display: 'block', color: mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#64748b' }}
                        >
                          Duration
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                          {booking.startDate} to {booking.endDate}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccessTimeIcon sx={{ fontSize: 18, color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : '#64748b' }} />
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{ display: 'block', color: mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#64748b' }}
                        >
                          Total Days
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                          {booking.duration}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

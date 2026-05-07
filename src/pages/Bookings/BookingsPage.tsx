import { Box, Container, Typography, Card, CardContent, Chip, Divider } from '@mui/material'
import Sidebar from '../../components/layout/Sidebar'
import { useNavigate } from 'react-router-dom'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

import { mockBookings } from '../../mock/pages/bookings'

export default function BookingsPage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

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
              My Bookings
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
              Track all your ad space bookings
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {mockBookings.map((booking) => (
              <Card
                key={booking.id}
                sx={{
                  background:
                    'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
                  backdropFilter: 'blur(22px)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: 4,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 20px 90px rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,255,255,0.18)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {booking.spaceTitle}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 1 }}>
                        {booking.location}
                      </Typography>
                      <Chip
                        label={booking.status}
                        size="small"
                        sx={{
                          bgcolor:
                            booking.status === 'Confirmed' ? 'rgba(34, 197, 94, 0.16)' : 'rgba(245, 158, 11, 0.16)',
                          border:
                            booking.status === 'Confirmed'
                              ? '1px solid rgba(34, 197, 94, 0.26)'
                              : '1px solid rgba(245, 158, 11, 0.26)',
                          color: booking.status === 'Confirmed' ? '#6ee7b7' : '#fde68a',
                          fontWeight: 800,
                        }}
                      />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#fff' }}>
                      {booking.amount}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.10)' }} />
                  <Box sx={{ display: 'flex', gap: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.8)' }} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'rgba(255,255,255,0.7)' }}>
                          Duration
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {booking.startDate} to {booking.endDate}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccessTimeIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.8)' }} />
                      <Box>
                        <Typography variant="caption" sx={{ display: 'block', color: 'rgba(255,255,255,0.7)' }}>
                          Total Days
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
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

import AddIcon from '@mui/icons-material/Add'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import VisibilityIcon from '@mui/icons-material/Visibility'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Typography,
} from '@mui/material'
import Grid from '@mui/material/GridLegacy'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { mockListings } from '../../mock/pages/listings'
import { useListingsStyles } from './Listings.styles.ts'

export default function Listings() {
  const classes = useListingsStyles()
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <Box className={classes.root}>
      <Sidebar onLogout={handleLogout} />
      <Box className={classes.contentWrapper}>
        <Container maxWidth="lg">
          <Box className={classes.header}>
            <Box>
              <Typography variant="h4" component="h1" className={classes.headerTitle}>
                My Listings
              </Typography>
              <Typography variant="body2" className={classes.headerSubtitle}>
                Manage your ad space listings
              </Typography>
            </Box>
            <Button variant="contained" startIcon={<AddIcon />} className={classes.addButton}>
              Add New Listing
            </Button>
          </Box>

          <Grid container spacing={3}>
            {mockListings.map((listing) => (
              <Grid item xs={12} md={6} lg={4} key={listing.id}>
                <Card
                  sx={{
                    background:
                      'linear-gradient(135deg, rgba(50, 50, 50, 0.6) 0%, rgba(35, 35, 35, 0.7) 50%, rgba(20, 20, 20, 0.85) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 4,
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      background:
                        'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
                      opacity: 0,
                      transition: 'opacity 0.4s ease',
                    },
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow:
                        '0 20px 60px rgba(255, 255, 255, 0.08), 0 0 40px rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      '&::before': {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={listing.image}
                    alt={listing.title}
                    sx={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                    }}
                  />
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
                      <Chip
                        label={listing.status}
                        size="small"
                        sx={{
                          background:
                            listing.status === 'Active'
                              ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(22, 163, 74, 0.2) 100%)'
                              : 'linear-gradient(135deg, rgba(255, 152, 0, 0.3) 0%, rgba(251, 146, 60, 0.2) 100%)',
                          color: listing.status === 'Active' ? '#6ee7b7' : '#fcd34d',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          border:
                            listing.status === 'Active'
                              ? '1px solid rgba(34, 197, 94, 0.5)'
                              : '1px solid rgba(255, 152, 0, 0.5)',
                          boxShadow:
                            listing.status === 'Active'
                              ? '0 2px 8px rgba(34, 197, 94, 0.3)'
                              : '0 2px 8px rgba(255, 152, 0, 0.3)',
                        }}
                      />
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        mb: 1.5,
                        fontSize: '1.1rem',
                        letterSpacing: '-0.3px',
                        color: '#ffffff',
                      }}
                    >
                      {listing.title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                      <LocationOnIcon sx={{ fontSize: 17, color: 'rgba(255,255,255,0.6)' }} />
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)' }}
                      >
                        {listing.location}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 2,
                        pt: 2,
                        borderTop: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          background: 'linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          fontWeight: 800,
                          fontSize: '1.2rem',
                        }}
                      >
                        {listing.price}
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          bgcolor: 'rgba(255,255,255,0.08)',
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 2,
                          border: '1px solid rgba(255,255,255,0.15)',
                        }}
                      >
                        <VisibilityIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }} />
                        <Typography
                          variant="body2"
                          sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}
                        >
                          {listing.views}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  )
}

import { useNavigate } from 'react-router-dom'
import { Box, Container, Typography, Divider, IconButton } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import SecurityIcon from '@mui/icons-material/Security'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { useRef } from 'react'

import CallToActionCard from './components/CallToActionCard'
import FeaturedAdCard from './components/FeaturedAdCard'
import MemberLoginCard from './components/MemberLoginCard'
import SearchBar from './components/SearchBar'
import bannerImage from '../../assets/images/homeLanding.png'
import billboards from '../../assets/images/billboards.png'
import digital from '../../assets/images/digital.png'
import transit from '../../assets/images/transit.png'
import event from '../../assets/images/event.png'
import logo from '../../assets/images/logo.svg'
import { useThemeMode } from '../../theme/ThemeModeContext'

import { useHomeStyles } from './Home.styles.ts'

export default function Home() {
  const navigate = useNavigate()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const classes = useHomeStyles()
  const { mode } = useThemeMode()

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 260 // card width (240) + gap (20)
      const scrollDistance = direction === 'left' ? -scrollAmount : scrollAmount
      scrollContainerRef.current.scrollBy({ left: scrollDistance, behavior: 'smooth' })
    }
  }


  return (
    <Box className={classes.root}>
      <Box
        className={classes.heroSection}
        sx={{
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '100vh',
          position: 'relative',
        }}
      >
        <Box className={classes.heroOverlay} />

        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 1,
            py: 2,
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 0.5 }}>
              <Box component="img" src={logo} alt="AdConnect" sx={{ width: 36, height: 36 }} />
              <Typography variant="h1" sx={{ fontSize: '2rem', fontWeight: 700, letterSpacing: -0.5, color: '#ffffff' }}>
                AdConnect
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9, letterSpacing: 1, fontSize: '0.75rem', color: '#ffffff' }}>
              Find. Connect. Advertise.
            </Typography>
          </Box>

          {/* Hero Heading */}
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, fontWeight: 800, mb: 0.5, color: '#ffffff' }}>
              Find &amp; Rent <Box component="span" sx={{ color: '#ff9900' }}>Ad Spaces Easily!</Box>
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '0.875rem', opacity: 0.95, color: '#ffffff' }}>
              Connect with advertisers and monetize your spaces.
            </Typography>
          </Box>

          {/* Search Bar */}
          <SearchBar onSearch={() => {}} />

          {/* Content Grid: CTAs + Login */}
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 3 }}>
            <Box sx={{ flex: { xs: 1, md: 1 } }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2.5, mb: 3 }}>
                <CallToActionCard
                  title="List Your Space"
                  subtitle="Earn by listing your ad space for rent"
                  buttonText="Get Started"
                  variant="primary"
                />
                <CallToActionCard
                  title="Advertise Your Business"
                  subtitle="Find the perfect spot to promote your brand"
                  buttonText="Learn More"
                  variant="secondary"
                  onClick={() => navigate('/list')}
                />
              </Box>

              {/* Featured Section */}
              <Box component="section">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                  <Typography variant="h2" sx={{ fontSize: '1.25rem', fontWeight: 700, whiteSpace: 'nowrap', color: '#ffffff' }}>
                    Featured Ad Spaces
                  </Typography>
                  <Divider sx={{ flex: 1, borderColor: 'rgba(255,255,255,0.3)' }} />
                </Box>
                <Box sx={{ position: 'relative' }}>
                  {/* Left Arrow */}
                  <IconButton
                    onClick={() => scroll('left')}
                    sx={{
                      position: 'absolute',
                      left: -20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 2,
                      bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.95)',
                      color: mode === 'dark' ? 'white' : '#1e293b',
                      '&:hover': { bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.9)' : '#ffffff' },
                      width: 40,
                      height: 40,
                      border: mode === 'dark' ? 'none' : '2px solid #e2e8f0',
                      boxShadow: mode === 'dark' ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.15)',
                    }}
                  >
                    <ChevronLeftIcon />
                  </IconButton>

                  {/* Right Arrow */}
                  <IconButton
                    onClick={() => scroll('right')}
                    sx={{
                      position: 'absolute',
                      right: -20,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 2,
                      bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.95)',
                      color: mode === 'dark' ? 'white' : '#1e293b',
                      '&:hover': { bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.9)' : '#ffffff' },
                      width: 40,
                      height: 40,
                      border: mode === 'dark' ? 'none' : '2px solid #e2e8f0',
                      boxShadow: mode === 'dark' ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.15)',
                    }}
                  >
                    <ChevronRightIcon />
                  </IconButton>

                  <Box
                    ref={scrollContainerRef}
                    sx={{
                      display: 'flex',
                      gap: 2,
                      overflowX: 'auto',
                      scrollBehavior: 'smooth',
                      pb: 1.5,
                      '&::-webkit-scrollbar': {
                        display: 'none',
                      },
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}
                  >
                    <Box sx={{ minWidth: 240, flex: '0 0 auto' }}>
                      <FeaturedAdCard title="Billboards" imageSrc={billboards} imageAlt="Billboards" />
                    </Box>
                    <Box sx={{ minWidth: 240, flex: '0 0 auto' }}>
                      <FeaturedAdCard title="Digital Screens" imageSrc={digital} imageAlt="Digital Screens" />
                    </Box>
                    <Box sx={{ minWidth: 240, flex: '0 0 auto' }}>
                      <FeaturedAdCard title="Transit Ads" imageSrc={transit} imageAlt="Transit Ads" />
                    </Box>
                    <Box sx={{ minWidth: 240, flex: '0 0 auto' }}>
                      <FeaturedAdCard title="Event Venues" imageSrc={event} imageAlt="Event Venues" />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box sx={{ flex: 1 }}>
              <MemberLoginCard onLogin={() => navigate('/login')} />
            </Box>
          </Box>

          {/* Footer Strip */}
          <Box
            component="footer"
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: 4,
              mt: 2,
              pt: 1.5,
              borderTop: '1px solid rgba(255,255,255,0.2)',
              flexWrap: 'wrap',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon sx={{ color: '#ff9900', fontSize: 20 }} />
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#ffffff' }}>
                Easy to Use
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <SecurityIcon sx={{ color: '#ff9900', fontSize: 20 }} />
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#ffffff' }}>
                Secure &amp; Trusted
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TrendingUpIcon sx={{ color: '#ff9900', fontSize: 20 }} />
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#ffffff' }}>
                Connect &amp; Grow
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
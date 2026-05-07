import { useMemo, useState } from 'react'
import { Box, Button, Container, IconButton, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { useNavigate, useParams } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { getAdSpaceById } from '../../mock/pages/adSpaces'
import AdSpaceDetailsGallery from './components/AdSpaceDetailsGallery'
import AdSpaceDetailsTabs, { type AdSpaceDetailsTabKey } from './components/AdSpaceDetailsTabs'
import OverviewSection from './components/OverviewSection'
import FeaturesSection from './components/FeaturesSection'
import LocationSection from './components/LocationSection'
import GuidelinesSection from './components/GuidelinesSection'
import BookingSidebar from './components/BookingSidebar'
import { useAdSpaceDetailsStyles } from './AdSpaceDetails.styles.ts'

export default function AdSpaceDetails() {
  const classes = useAdSpaceDetailsStyles()
  const navigate = useNavigate()
  const { id } = useParams()
  const adSpace = useMemo(() => (id ? getAdSpaceById(id) : undefined), [id])

  const [activeTab, setActiveTab] = useState<AdSpaceDetailsTabKey>('overview')
  const [activeImage, setActiveImage] = useState(0)

  const handleLogout = () => {
    navigate('/')
  }

  if (!adSpace) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 40%, #000000 100%)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', mb: 1 }}>Ad Space not found</Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/list')}
            sx={{
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              background:
                'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(30, 58, 138, 0.9) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.35)',
            }}
          >
            Back to All Ad Spaces
          </Button>
        </Box>
      </Box>
    )
  }

  const images = adSpace.images?.length ? adSpace.images : [adSpace.imageSrc]

  return (
    <Box className={classes.root}>
      <Sidebar onLogout={handleLogout} />

      <Box className={classes.contentWrapper}>
        <Container maxWidth="xl">
          <Box className={classes.topBar}>
            <Box className={classes.titleBlock}>
              <IconButton onClick={() => navigate(-1)} className={classes.backButton}>
                <ArrowBackIcon />
              </IconButton>
              <Box>
                <Typography className={classes.titleText}>{adSpace.title}</Typography>
                <Typography className={classes.subtitleText}>
                  {adSpace.location}, {adSpace.dimensions}
                </Typography>
              </Box>
            </Box>

            <Button variant="outlined" endIcon={<KeyboardArrowDownIcon />} className={classes.detailsButton}>
              Details
            </Button>
          </Box>

          <Box className={classes.layoutGrid}>
            {/* Left: gallery + content */}
            <Box>
              <AdSpaceDetailsGallery
                title={adSpace.title}
                price={adSpace.price}
                images={images}
                activeImage={activeImage}
                onChangeActiveImage={setActiveImage}
              />

              <AdSpaceDetailsTabs activeTab={activeTab} onChangeTab={setActiveTab} />

              {activeTab === 'overview' && (
                <OverviewSection
                  description={adSpace.description}
                  highlights={adSpace.highlights}
                  tags={adSpace.tags}
                  addressLines={adSpace.addressLines}
                  location={adSpace.location}
                />
              )}

              {activeTab === 'features' && (
                <FeaturesSection
                  features={adSpace.features}
                  visibilityHighlights={adSpace.visibilityHighlights}
                />
              )}

              {activeTab === 'location' && (
                <LocationSection
                  location={adSpace.location}
                  locationDescription={adSpace.locationDescription}
                  nearbyLandmarks={adSpace.nearbyLandmarks}
                  trafficType={adSpace.trafficType}
                  peakHours={adSpace.peakHours}
                  access={adSpace.access}
                  mapDescription={adSpace.mapDescription}
                />
              )}

              {activeTab === 'guidelines' && (
                <GuidelinesSection guidelines={adSpace.guidelines} hostNotes={adSpace.hostNotes} />
              )}
            </Box>

            {/* Right: booking sidebar */}
            <Box className={classes.sidebarColumn}>
              <BookingSidebar
                price={adSpace.price}
                minimumDuration={adSpace.minimumDuration}
                availability={adSpace.availability}
                leadTime={adSpace.leadTime}
                hostInitials={adSpace.hostInitials}
                hostName={adSpace.hostName}
                hostRating={adSpace.hostRating}
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

import { Box, Chip, Typography, Button, Modal, IconButton } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import CloseIcon from '@mui/icons-material/Close'

type OverviewSectionProps = {
  description?: string
  highlights?: string[]
  tags?: string[]
  addressLines?: string[]
  location?: string
}

import { useState } from 'react'

export default function OverviewSection({
  description,
  highlights,
  tags,
  addressLines,
  location,
}: OverviewSectionProps) {
  const hasHighlights = Boolean(highlights && highlights.length > 0)
  const hasTags = Boolean(tags && tags.length > 0)
  const mapDescription = addressLines && addressLines.length > 0 ? addressLines.join(', ') : undefined

  // Modal state for current location map
  const [openMapModal, setOpenMapModal] = useState(false)
  const [currentCoords, setCurrentCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)

  const handleShowCurrentLocation = () => {
    setGeoError(null)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setOpenMapModal(true)
        },
        (err) => {
          setGeoError('Unable to retrieve your location.')
          setOpenMapModal(true)
        }
      )
    } else {
      setGeoError('Geolocation is not supported by this browser.')
      setOpenMapModal(true)
    }
  }

  return (
    <Box sx={{ mt: 2.25 }}>
      {description && (
        <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 500, lineHeight: 1.7 }}>
          {description}
        </Typography>
      )}

      {hasHighlights && (
        <Box
          sx={{
            mt: 2.5,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
            gap: 2.5,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Key Highlights</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1 }}>
              {highlights!.map((item) => (
                <Box
                  key={item}
                  component="li"
                  sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '999px',
                      mt: 0.8,
                      backgroundColor: 'rgba(248,250,252,0.9)',
                    }}
                  />
                  <Typography sx={{ color: 'rgba(255,255,255,0.86)', fontWeight: 500, lineHeight: 1.6 }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', md: 'flex-end' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontWeight: 800, fontSize: 14 }}>Location Snapshot</Typography>
              <Button
                size="small"
                variant="outlined"
                sx={{ ml: 1, fontSize: 12, textTransform: 'none', borderRadius: 2, py: 0.5, px: 1.5 }}
                onClick={handleShowCurrentLocation}
                startIcon={<LocationOnIcon sx={{ fontSize: 18 }} />}
              >
                Show My Location
              </Button>
            </Box>
            <Box
              sx={{
                width: '100%',
                maxWidth: 360,
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.12)',
                background:
                  'linear-gradient(180deg, rgba(10,12,18,0.55) 0%, rgba(10,12,18,0.42) 100%)',
                backdropFilter: 'blur(14px)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.65)',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  height: 160,
                  backgroundColor: 'rgba(248,250,252,0.92)',
                  borderBottom: '1px solid rgba(255,255,255,0.10)',
                  p: 0,
                }}
              >
                {/* Google Map Embed */}
                <iframe
                  title="Google Map"
                  width="100%"
                  height="160"
                  frameBorder="0"
                  style={{ border: 0 }}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(location || mapDescription || 'India')}&output=embed`}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </Box>

              {/* Modal for current location */}
              <Modal
                open={openMapModal}
                onClose={() => setOpenMapModal(false)}
                aria-labelledby="current-location-map-title"
                aria-describedby="current-location-map-desc"
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 400,
                    bgcolor: '#18181b',
                    borderRadius: 2,
                    boxShadow: 24,
                    p: 0,
                    outline: 'none',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, borderBottom: '1px solid #222' }}>
                    <Typography id="current-location-map-title" sx={{ fontWeight: 700, color: '#fff', fontSize: 16 }}>
                      Your Current Location
                    </Typography>
                    <IconButton onClick={() => setOpenMapModal(false)}>
                      <CloseIcon sx={{ color: '#fff' }} />
                    </IconButton>
                  </Box>
                  <Box sx={{ height: 320, width: '100%', bgcolor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {geoError ? (
                      <Typography sx={{ color: 'error.main', p: 2 }}>{geoError}</Typography>
                    ) : currentCoords ? (
                      <iframe
                        title="Current Location Map"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={`https://www.google.com/maps?q=${currentCoords.lat},${currentCoords.lng}&z=15&output=embed`}
                        allowFullScreen
                        loading="lazy"
                      ></iframe>
                    ) : (
                      <Typography sx={{ color: '#fff' }}>Fetching your location...</Typography>
                    )}
                  </Box>
                </Box>
              </Modal>

              <Box
                sx={{
                  px: 1.75,
                  py: 1.5,
                  display: 'grid',
                  gap: 0.5,
                  borderTop: '1px solid rgba(255,255,255,0.10)',
                }}
              >
                <Typography sx={{ fontSize: 13, fontWeight: 900, color: 'rgba(226,232,240,0.95)' }}>
                  {location || 'Location'}
                </Typography>
                {mapDescription && (
                  <Typography sx={{ fontSize: 12, fontWeight: 700, color: 'rgba(226,232,240,0.65)' }}>
                    {mapDescription}
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      {hasTags && (
        <Box sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {tags!.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                bgcolor: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(148,163,184,0.6)',
                color: 'rgba(226,232,240,0.95)',
                fontWeight: 700,
                borderRadius: 999,
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  )
}

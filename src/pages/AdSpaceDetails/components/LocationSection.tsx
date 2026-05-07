import { Box, Button, Typography } from '@mui/material'
import PlaceIcon from '@mui/icons-material/Place'

type LocationSectionProps = {
  location?: string
  locationDescription?: string
  nearbyLandmarks?: string
  trafficType?: string
  peakHours?: string
  access?: string
  mapDescription?: string
}

export default function LocationSection({
  location,
  locationDescription,
  nearbyLandmarks,
  trafficType,
  peakHours,
  access,
  mapDescription,
}: LocationSectionProps) {
  const fallbackLocationDescription =
    'High-impact placement along a busy urban highway with consistent commuter traffic throughout the day. Ideal for brand awareness campaigns looking for repeat impressions.'

  const fallbackNearbyLandmarks =
    nearbyLandmarks || 'Opposite Arcop East toll plaza, near city exit junction'

  const fallbackTrafficType = trafficType || 'Mixed vehicular traffic – cars, buses, trucks and cabs'

  const fallbackPeakHours = peakHours || '7:00–10:00 AM and 5:30–9:30 PM (weekdays)'

  const fallbackAccess = access || 'Media accessible via service road with safe parking for installation teams'

  const fallbackLocation = location || 'Arcop East Highway, outbound lane towards city center'

  const fallbackMapDescription =
    mapDescription || 'Strategic visibility point just before a major signal and flyover merge'

  return (
    <Box sx={{ mt: 2.25, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: 2.5 }}>
      <Box>
        {(locationDescription || fallbackLocationDescription) && (
          <>
            <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Location Overview</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 500, lineHeight: 1.7 }}>
              {locationDescription || fallbackLocationDescription}
            </Typography>
          </>
        )}

        <Box
          sx={{
            mt: 2.5,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1.5,
          }}
        >
          {(nearbyLandmarks || fallbackNearbyLandmarks) && (
            <Box>
              <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Nearby Landmarks</Typography>
              <Typography sx={{ fontWeight: 800 }}>{nearbyLandmarks || fallbackNearbyLandmarks}</Typography>
            </Box>
          )}
          {(trafficType || fallbackTrafficType) && (
            <Box>
              <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Traffic Type</Typography>
              <Typography sx={{ fontWeight: 800 }}>{trafficType || fallbackTrafficType}</Typography>
            </Box>
          )}
          {(peakHours || fallbackPeakHours) && (
            <Box>
              <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Peak Hours</Typography>
              <Typography sx={{ fontWeight: 800 }}>{peakHours || fallbackPeakHours}</Typography>
            </Box>
          )}
          {(access || fallbackAccess) && (
            <Box>
              <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Access</Typography>
              <Typography sx={{ fontWeight: 800 }}>{access || fallbackAccess}</Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Box>
        <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Map Preview</Typography>
        <Box
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            border: '1px solid rgba(59,130,246,0.45)',
            boxShadow: '0 20px 55px rgba(15,23,42,0.9)',
            position: 'relative',
            background:
              'radial-gradient(circle at 10% 20%, rgba(37, 99, 235, 0.5) 0, transparent 40%), radial-gradient(circle at 90% 80%, rgba(15, 23, 42, 1) 0, rgba(15, 23, 42, 0.95) 40%)',
            minHeight: 220,
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle at 20% 30%, rgba(59,130,246,0.14) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(56,189,248,0.18) 0, transparent 45%)',
              opacity: 0.85,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 14,
              borderRadius: 18,
              border: '1px dashed rgba(148,163,184,0.45)',
              background:
                'repeating-linear-gradient(0deg, rgba(15,23,42,0.9) 0, rgba(15,23,42,0.9) 1px, rgba(30,64,175,0.16) 1px, rgba(30,64,175,0.16) 3px)',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                width: 42,
                height: 42,
                borderRadius: '999px',
                border: '2px solid rgba(59,130,246,0.9)',
                top: '48%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 0 0 10px rgba(59,130,246,0.20)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  'radial-gradient(circle at 30% 20%, rgba(191,219,254,0.85) 0, rgba(37,99,235,0.9) 40%, rgba(30,64,175,1) 75%)',
              }}
            >
              <PlaceIcon sx={{ fontSize: 26, color: '#0b1120' }} />
            </Box>
            <Box
              sx={{
                position: 'absolute',
                bottom: 14,
                left: 14,
                right: 14,
                borderRadius: 14,
                padding: 1.25,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background:
                  'linear-gradient(135deg, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.92) 52%, rgba(30,64,175,0.95) 100%)',
                border: '1px solid rgba(148,163,184,0.45)',
                boxShadow:
                  '0 16px 40px rgba(15,23,42,0.95), 0 0 0 1px rgba(15,23,42,0.8), 0 0 0 1px rgba(15,23,42,0.8)',
              }}
            >
              <Box>
                {(location || fallbackLocation) && (
                  <Typography sx={{ fontSize: 12, color: 'rgba(148,163,184,0.9)', fontWeight: 600 }}>
                    {location || fallbackLocation}
                  </Typography>
                )}
                {(mapDescription || fallbackMapDescription) && (
                  <Typography sx={{ fontSize: 13, fontWeight: 800, color: '#e5e7eb' }}>
                    {mapDescription || fallbackMapDescription}
                  </Typography>
                )}
              </Box>
              <Button
                size="small"
                sx={{
                  textTransform: 'none',
                  fontSize: 12,
                  fontWeight: 800,
                  borderRadius: 999,
                  px: 1.8,
                  py: 0.6,
                  color: '#e5e7eb',
                  border: '1px solid rgba(148,163,184,0.7)',
                  background:
                    'radial-gradient(circle at 0 0, rgba(248,250,252,0.18) 0, transparent 55%), radial-gradient(circle at 100% 100%, rgba(96,165,250,0.34) 0, transparent 55%)',
                  '&:hover': {
                    borderColor: 'rgba(248,250,252,0.95)',
                    background:
                      'radial-gradient(circle at 0 0, rgba(248,250,252,0.26) 0, transparent 55%), radial-gradient(circle at 100% 100%, rgba(96,165,250,0.46) 0, transparent 55%)',
                  },
                }}
              >
                View on Map
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

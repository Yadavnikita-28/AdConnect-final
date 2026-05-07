import { Box, Typography } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import StarIcon from '@mui/icons-material/Star'

type FeaturesSectionProps = {
  features?: string[]
  visibilityHighlights?: string[]
}

export default function FeaturesSection({ features, visibilityHighlights }: FeaturesSectionProps) {
  const featureItems =
    features && features.length > 0
      ? features
      : [
          'Premium 14x48 ft backlit display with high visibility',
          'Dedicated power supply and maintenance included',
          'Flexible creative formats (static, vinyl or digital prints)',
        ]

  const visibilityItems =
    visibilityHighlights && visibilityHighlights.length > 0
      ? visibilityHighlights
      : [
          'Direct line of sight for highway traffic in both directions',
          'Prominent placement before a major junction / signal stop',
          'Surrounded by commercial hubs, food courts and fuel stations',
        ]

  return (
    <Box sx={{ mt: 2.25, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1.1fr 1fr' }, gap: 2.5 }}>
      {featureItems && featureItems.length > 0 && (
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>What&apos;s Included</Typography>
          <Box sx={{ display: 'grid', gap: 1.25 }}>
            {featureItems.map((feature) => (
              <Box key={feature} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StarIcon sx={{ fontSize: 18, color: '#fde68a' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>{feature}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {visibilityItems && visibilityItems.length > 0 && (
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Visibility Highlights</Typography>
          <Box sx={{ display: 'grid', gap: 1.25 }}>
            {visibilityItems.map((item) => (
              <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOnIcon sx={{ fontSize: 18, color: 'rgba(96,165,250,1)' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{item}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  )
}

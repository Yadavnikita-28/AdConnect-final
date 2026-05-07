import { Box, Typography } from '@mui/material'

type GuidelinesSectionProps = {
  guidelines?: string[]
  hostNotes?: string
}

export default function GuidelinesSection({ guidelines, hostNotes }: GuidelinesSectionProps) {
  const fallbackGuidelines: string[] = [
    'Minimum booking of 2 weeks is preferred for optimal campaign performance.',
    'Artwork must be submitted at least 5 working days before the installation date.',
    'Creative should comply with local advertising regulations and must avoid offensive content.',
    'Any damage caused to the structure during installation or removal will be charged at actuals.',
  ]

  const guidelineItems =
    guidelines && guidelines.length > 0
      ? guidelines
      : fallbackGuidelines

  const fallbackHostNotes =
    hostNotes ||
    'We recommend high-contrast creatives with bold messaging for this location, as most viewers will be in moving vehicles. Our team can help review your artwork before print.'

  if ((!guidelineItems || guidelineItems.length === 0) && !fallbackHostNotes) return null

  return (
    <Box sx={{ mt: 2.25, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: 2.5 }}>
      {guidelineItems && guidelineItems.length > 0 && (
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Booking Guidelines</Typography>
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            {guidelineItems.map((item) => (
              <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: '999px',
                    border: '1px solid rgba(52,211,153,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mt: 0.3,
                    background:
                      'radial-gradient(circle at 30% 20%, rgba(209,250,229,0.85) 0, rgba(16,185,129,0.9) 40%, rgba(5,150,105,1) 75%)',
                    boxShadow:
                      '0 0 0 1px rgba(6,95,70,0.8), 0 6px 18px rgba(6,95,70,0.75), 0 0 0 4px rgba(16,185,129,0.45)',
                  }}
                >
                  <Typography sx={{ fontSize: 14, fontWeight: 900, color: '#022c22' }}>✓</Typography>
                </Box>
                <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500, lineHeight: 1.7 }}>
                  {item}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {fallbackHostNotes && (
        <Box>
          <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>Host Notes</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 500, lineHeight: 1.7 }}>
            {fallbackHostNotes}
          </Typography>
        </Box>
      )}
    </Box>
  )
}

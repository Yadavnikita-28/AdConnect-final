import { Box, Card, Chip, Typography } from '@mui/material'
import PlaceIcon from '@mui/icons-material/Place'

import type { AdSpaceDetailsTabKey } from './types'

type AdSpaceForDetails = {
  description: string
  highlights: string[]
  tags: string[]
  addressLines: string[]
}

export function AdSpaceTabContent({
  activeTab,
  adSpace,
}: {
  activeTab: AdSpaceDetailsTabKey
  adSpace: AdSpaceForDetails
}) {
  return (
    <Box sx={{ mt: 2.25 }}>
      {activeTab === 'overview' ? (
        <>
          <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontWeight: 600, lineHeight: 1.7 }}>
            {adSpace.description}
          </Typography>

          <Typography sx={{ mt: 2.25, fontWeight: 900, fontSize: '1.05rem' }}>Key Highlights</Typography>
          <Box component="ul" sx={{ mt: 1.25, mb: 0, pl: 2.25, color: 'rgba(255,255,255,0.72)' }}>
            {adSpace.highlights.map((h) => (
              <Box component="li" key={h} sx={{ mb: 0.75, lineHeight: 1.65 }}>
                {h}
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 2.25, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {adSpace.tags.map((t) => (
              <Chip
                key={t}
                label={t}
                size="small"
                sx={{
                  height: 28,
                  fontWeight: 800,
                  fontSize: 12,
                  bgcolor: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'rgba(255,255,255,0.86)',
                }}
              />
            ))}
          </Box>
        </>
      ) : null}

      {activeTab === 'features' ? (
        <>
          <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', mb: 1.25 }}>Features</Typography>
          <Box component="ul" sx={{ mt: 0, mb: 0, pl: 2.25, color: 'rgba(255,255,255,0.72)' }}>
            {[
              'High visibility placement with strong impressions.',
              'Support for long-term and short-term bookings.',
              'Ideal for brand awareness and product launches.',
              'Simple approval and creative upload flow.',
            ].map((f) => (
              <Box component="li" key={f} sx={{ mb: 0.75, lineHeight: 1.65 }}>
                {f}
              </Box>
            ))}
          </Box>
        </>
      ) : null}

      {activeTab === 'location' ? (
        <>
          <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', mb: 1.25 }}>Location</Typography>

          <Card
            sx={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                height: 160,
                background:
                  'linear-gradient(135deg, rgba(59, 130, 246, 0.10) 0%, rgba(0,0,0,0.0) 65%), radial-gradient(500px 160px at 60% 40%, rgba(34, 211, 238, 0.10) 0%, rgba(0,0,0,0) 70%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PlaceIcon sx={{ fontSize: 44, color: 'rgba(255,255,255,0.35)' }} />
            </Box>
            <Box sx={{ p: 2 }}>
              {adSpace.addressLines.map((l) => (
                <Typography key={l} sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 700, mb: 0.4 }}>
                  {l}
                </Typography>
              ))}
            </Box>
          </Card>
        </>
      ) : null}

      {activeTab === 'guidelines' ? (
        <>
          <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', mb: 1.25 }}>Guidelines</Typography>
          <Box component="ul" sx={{ mt: 0, mb: 0, pl: 2.25, color: 'rgba(255,255,255,0.72)' }}>
            {[
              'Upload high-resolution creatives (recommended).',
              'No offensive or prohibited content.',
              'Creative approvals may take up to 24 hours.',
              'Final placement schedule depends on availability.',
            ].map((g) => (
              <Box component="li" key={g} sx={{ mb: 0.75, lineHeight: 1.65 }}>
                {g}
              </Box>
            ))}
          </Box>
        </>
      ) : null}
    </Box>
  )
}

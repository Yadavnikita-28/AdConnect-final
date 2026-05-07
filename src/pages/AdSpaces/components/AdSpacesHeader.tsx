import { Box, Typography } from '@mui/material'

export function AdSpacesHeader() {
  return (
    <Box sx={{ mb: { xs: 2, md: 3 } }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: 800,
          mb: 1,
          background: 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px',
        }}
      >
        All Ad Spaces
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>
        Showing 12 of 88 total ad spaces
      </Typography>
    </Box>
  )
}

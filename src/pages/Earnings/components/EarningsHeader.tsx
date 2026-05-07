import { Box, Typography } from '@mui/material'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export default function EarningsHeader() {
  const { mode } = useThemeMode()
  
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: 900,
          mb: 1,
          background: mode === 'dark' 
            ? 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)'
            : 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px',
        }}
      >
        Earnings
      </Typography>
      <Typography variant="body2" sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.65)' : '#64748b', fontWeight: 600 }}>
        Track your revenue and income
      </Typography>
    </Box>
  )
}

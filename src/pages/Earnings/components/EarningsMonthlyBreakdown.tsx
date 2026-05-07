import { Box, Card, CardContent, LinearProgress, Typography } from '@mui/material'

import { earningsData } from '../../../mock/pages/earnings'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export default function EarningsMonthlyBreakdown() {
  const { mode } = useThemeMode()
  
  return (
    <Card
      sx={{
        background: mode === 'dark'
          ? 'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)'
          : '#ffffff',
        backdropFilter: mode === 'dark' ? 'blur(22px)' : 'none',
        border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid #e2e8f0',
        borderRadius: 4,
        boxShadow: mode === 'dark' ? '0 14px 70px rgba(0,0,0,0.55)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
          Monthly Breakdown
        </Typography>
        {earningsData.map((item, index) => (
          <Box key={index} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1" sx={{ fontWeight: 600, color: mode === 'dark' ? '#fff' : '#1e293b' }}>
                {item.month}
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 900, color: mode === 'dark' ? '#6ee7b7' : '#10b981' }}>
                ₹{item.amount.toLocaleString()}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(item.amount / 50000) * 100}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.14)' : '#e2e8f0',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  background:
                    'linear-gradient(90deg, rgba(16, 185, 129, 0.95) 0%, rgba(6, 95, 70, 0.7) 100%)',
                },
              }}
            />
            <Typography
              variant="caption"
              sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#64748b', mt: 0.5, display: 'block' }}
            >
              {item.bookings} bookings
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  )
}

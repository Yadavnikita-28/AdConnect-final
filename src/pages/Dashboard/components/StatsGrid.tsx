import { Card, CardContent, Typography } from '@mui/material'
import Grid from '@mui/material/GridLegacy'

import { type DashboardStatCard, dashboardStatsCards } from '../../../mock/pages/dashboard'
import { useStatsGridStyles } from './StatsGrid.styles.ts'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export default function StatsGrid() {
  const classes = useStatsGridStyles()
  const { mode } = useThemeMode()

  return (
    <Grid container spacing={2.5} className={classes.root}>
      {dashboardStatsCards.map((stat: DashboardStatCard, index: number) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card 
            className={classes.card} 
            sx={{ 
              background: mode === 'dark' ? stat.bg : stat.lightBg,
              border: mode === 'dark' ? `1px solid ${stat.border}` : `1px solid ${stat.lightBorder}`,
              borderLeft: mode === 'light' ? `4px solid ${stat.lightText}` : undefined,
              boxShadow: mode === 'dark' ? '0 16px 60px rgba(0,0,0,0.55)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: mode === 'dark' ? '0 24px 80px rgba(0,0,0,0.7)' : '0 4px 12px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent className={classes.cardContent}>
              <Typography 
                className={classes.value}
                sx={{
                  color: mode === 'dark' ? '#fff' : stat.lightText,
                  textShadow: mode === 'dark' ? '0 2px 12px rgba(0,0,0,0.3)' : 'none',
                  fontSize: { xs: 28, sm: 32, md: 36 },
                }}
              >
                {stat.value}
              </Typography>
              <Typography 
                variant="body2" 
                className={classes.label}
                sx={{
                  color: mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#64748b',
                  fontWeight: mode === 'light' ? 600 : 700,
                }}
              >
                {stat.title}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

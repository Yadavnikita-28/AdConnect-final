import { Card, CardContent, Typography } from '@mui/material'
import Grid from '@mui/material/GridLegacy'

import type { DashboardStatCard } from '../../../mock/pages/dashboard'

export function DashboardStatsGrid({ stats }: { stats: DashboardStatCard[] }) {
  return (
    <Grid container spacing={2.5} sx={{ mb: { xs: 2, md: 2.5 } }}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card
            sx={{
              background: stat.bg,
              backdropFilter: 'blur(20px)',
              border: `1px solid ${stat.border}`,
              borderRadius: 6,
              boxShadow: '0 16px 60px rgba(0,0,0,0.55)',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <CardContent sx={{ p: 2.6 }}>
              <Typography sx={{ fontWeight: 900, mb: 0.4, fontSize: { xs: 30, md: 34 }, lineHeight: 1 }}>
                {stat.value}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255,255,255,0.72)',
                  fontSize: 12.5,
                  fontWeight: 700,
                  letterSpacing: 0.2,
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

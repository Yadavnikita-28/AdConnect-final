import { Box, Button, Typography } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'

import type { DashboardUser } from './types'

export function DashboardHeader({ user }: { user: DashboardUser }) {
  return (
    <Box
      sx={{
        mb: { xs: 2, md: 3 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: '1.35rem', sm: '1.55rem', md: '1.75rem' },
          fontWeight: 500,
          color: 'rgba(255,255,255,0.85)',
        }}
      >
        Welcome back,{' '}
        <Box component="span" sx={{ fontWeight: 800, color: '#fff' }}>
          {user.name}!
        </Box>
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Button
          variant="outlined"
          sx={{
            minWidth: 0,
            px: 1,
            borderRadius: 999,
            borderColor: 'rgba(255,255,255,0.18)',
            bgcolor: 'rgba(0,0,0,0.2)',
            color: 'rgba(255,255,255,0.85)',
            '&:hover': { borderColor: 'rgba(255,255,255,0.28)', bgcolor: 'rgba(255,255,255,0.06)' },
          }}
        >
          <LockOutlinedIcon sx={{ fontSize: 18 }} />
        </Button>

        <Button
          variant="outlined"
          sx={{
            gap: 1,
            borderRadius: 999,
            borderColor: 'rgba(255,255,255,0.18)',
            bgcolor: 'rgba(0,0,0,0.2)',
            color: 'rgba(255,255,255,0.9)',
            textTransform: 'none',
            px: 1.25,
            py: 0.85,
            '&:hover': { borderColor: 'rgba(255,255,255,0.28)', bgcolor: 'rgba(255,255,255,0.06)' },
          }}
        >
          <Box
            component="img"
            src={user.avatar}
            alt={user.name}
            sx={{ width: 24, height: 24, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.18)' }}
          />
          <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{user.name}</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.65)' }} />
        </Button>
      </Box>
    </Box>
  )
}

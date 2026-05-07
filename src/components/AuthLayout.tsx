import { Box, Paper, Typography } from '@mui/material'
import type { ReactNode } from 'react'

import landingImage from '../assets/images/landing.png'
import logo from '../assets/images/logo.svg'
import { useThemeMode } from '../theme/ThemeModeContext'

type AuthLayoutProps = {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const { mode } = useThemeMode()

  return (
    <Box
      sx={{
        height: '100dvh',
        width: '100%',
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'stretch',
        background: mode === 'dark'
          ? 'radial-gradient(1200px 600px at 20% 40%, rgba(0, 200, 255, 0.15), transparent 60%), radial-gradient(900px 500px at 80% 60%, rgba(0, 255, 200, 0.12), transparent 55%), #0b0f16'
          : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          height: '100%',
          borderRadius: 0,
          overflow: 'hidden',
          border: mode === 'dark' ? '1px solid rgba(255,255,255,0.10)' : '1px solid #cbd5e1',
          bgcolor: mode === 'dark' ? 'rgba(10, 14, 20, 0.65)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          boxShadow: mode === 'dark' ? 'none' : '0 10px 40px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            minHeight: { xs: 240, md: 560 },
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Box
            component="img"
            src={landingImage}
            alt="AdConnect landing"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.18) saturate(1.08)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: mode === 'dark'
                ? 'linear-gradient(90deg, rgba(10,14,20,0.12), rgba(10,14,20,0.48) 68%, rgba(10,14,20,0.78))'
                : 'linear-gradient(90deg, rgba(248,250,252,0.20), rgba(248,250,252,0.60) 68%, rgba(248,250,252,0.85))',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              p: 5,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: mode === 'dark' ? 'rgba(255,255,255,0.92)' : '#1e293b',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 2 }}>
              <Box component="img" src={logo} alt="AdConnect" sx={{ width: 64, height: 64 }} />
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, letterSpacing: 0.4, textShadow: mode === 'dark' ? '0 8px 28px rgba(0,0,0,0.65)' : '0 4px 12px rgba(0,0,0,0.1)' }}
              >
                AdConnect
              </Typography>
            </Box>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                whiteSpace: 'nowrap',
                textShadow: mode === 'dark' ? '0 10px 32px rgba(0,0,0,0.75)' : '0 4px 12px rgba(0,0,0,0.1)',
              }}
            >
              Every Location Has a Story
            </Typography>
            <Typography
              variant="h6"
              sx={{ mt: 1, fontWeight: 500, opacity: 0.9, textShadow: mode === 'dark' ? '0 8px 28px rgba(0,0,0,0.7)' : '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              AdConnect Helps it Speak
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            p: { xs: 3, sm: 5 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 0,
          }}
        >
          {children}
        </Box>
      </Paper>
    </Box>
  )
}

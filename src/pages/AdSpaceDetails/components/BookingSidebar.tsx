import {
  Box,
  Button,
  Card,
  Divider,
  Typography,
} from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import StarIcon from '@mui/icons-material/Star'

import { useThemeMode } from '../../../theme/ThemeModeContext'

type BookingSidebarProps = {
  price: number
  minimumDuration?: string
  availability?: string
  leadTime?: string
  hostInitials?: string
  hostName?: string
  hostRating?: string
}

export default function BookingSidebar({
  price,
  minimumDuration,
  availability,
  leadTime,
  hostInitials,
  hostName,
  hostRating,
}: BookingSidebarProps) {
  const { mode } = useThemeMode()
  const isLight = mode === 'light'

  const approxMonthly = Math.round((price * 4) / 100) * 100
  const approxDaily = Math.round((price / 7) / 10) * 10

  return (
    <Card
      sx={{
        borderRadius: 3,
        border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.12)',
        background: isLight
          ? 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(248,250,252,0.94) 100%)'
          : 'linear-gradient(180deg, rgba(10,12,18,0.66) 0%, rgba(10,12,18,0.58) 40%, rgba(10,12,18,0.44) 100%)',
        backdropFilter: isLight ? 'blur(10px)' : 'blur(14px)',
        boxShadow: isLight ? '0 20px 60px rgba(15,23,42,0.12)' : '0 24px 80px rgba(0,0,0,0.75)',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ p: 2.25 }}>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: isLight ? '#64748b' : 'rgba(226,232,240,0.72)',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          Listing Summary
        </Typography>

        <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '999px',
              border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255,255,255,0.14)',
              background: isLight
                ? 'radial-gradient(circle at 30% 20%, rgba(59,130,246,0.16) 0, rgba(248,250,252,0.95) 52%, rgba(241,245,249,0.92) 100%)'
                : 'radial-gradient(circle at 30% 20%, rgba(226,232,240,0.18) 0, rgba(15,23,42,0.55) 45%, rgba(15,23,42,0.85) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isLight ? '#0f172a' : 'rgba(226,232,240,0.9)',
              fontWeight: 900,
            }}
          >
            {hostInitials || 'AD'}
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 900, color: isLight ? '#0f172a' : 'rgba(226,232,240,0.95)' }} noWrap>
              {hostName || 'Host'}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <StarIcon
                    key={idx}
                    sx={{
                      fontSize: 14,
                      color: idx < 4
                        ? 'rgba(251,191,36,0.95)'
                        : isLight
                          ? 'rgba(15,23,42,0.16)'
                          : 'rgba(226,232,240,0.22)',
                    }}
                  />
                ))}
              </Box>
              {hostRating && (
                <Typography sx={{ fontSize: 12, fontWeight: 800, color: isLight ? '#64748b' : 'rgba(226,232,240,0.65)' }}>
                  {hostRating}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 2, borderColor: isLight ? '#e2e8f0' : 'rgba(255,255,255,0.10)' }} />

        <Box sx={{ mt: 1.75, display: 'grid', gap: 1.25 }}>
          {minimumDuration && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontSize: 13, color: 'rgba(148,163,184,0.95)', fontWeight: 500 }}>
                Minimum Duration
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 800, color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)' }}>{minimumDuration}</Typography>
            </Box>
          )}
          {availability && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontSize: 13, color: 'rgba(148,163,184,0.95)', fontWeight: 500 }}>
                Availability
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(134,239,172,0.95)' }}>{availability}</Typography>
            </Box>
          )}
          {leadTime && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontSize: 13, color: 'rgba(148,163,184,0.95)', fontWeight: 500 }}>
                Lead Time
              </Typography>
              <Typography sx={{ fontSize: 13, fontWeight: 800, color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)' }}>{leadTime}</Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ my: 2.25, borderColor: isLight ? '#e2e8f0' : 'rgba(255,255,255,0.10)' }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Button
            variant="outlined"
            fullWidth
            sx={{
              textTransform: 'none',
              fontWeight: 800,
              borderRadius: 2,
              py: 0.9,
              borderColor: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.14)',
              color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)',
              backgroundColor: isLight ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.12)',
              '&:hover': {
                borderColor: isLight ? '#94a3b8' : 'rgba(255,255,255,0.24)',
                backgroundColor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.06)',
              },
            }}
          >
            Enquire
          </Button>

          <Button
            variant="outlined"
            fullWidth
            startIcon={<FavoriteBorderIcon />}
            sx={{
              textTransform: 'none',
              fontWeight: 800,
              borderRadius: 2,
              py: 0.9,
              borderColor: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.14)',
              color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)',
              backgroundColor: isLight ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.12)',
              '&:hover': {
                borderColor: isLight ? '#94a3b8' : 'rgba(255,255,255,0.24)',
                backgroundColor: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.06)',
              },
            }}
          >
            Save
          </Button>
        </Box>

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 1.5,
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            py: 1,
            background: isLight
              ? 'linear-gradient(180deg, rgba(37,99,235,0.96) 0%, rgba(37,99,235,0.86) 100%)'
              : 'linear-gradient(180deg, rgba(37,99,235,0.78) 0%, rgba(37,99,235,0.52) 100%)',
            border: isLight ? '1px solid rgba(59, 130, 246, 0.40)' : '1px solid rgba(96,165,250,0.30)',
            boxShadow: isLight ? '0 16px 36px rgba(37,99,235,0.22)' : '0 18px 55px rgba(0,0,0,0.55)',
          }}
        >
          View Contact Details
        </Button>
      </Box>

      <Divider sx={{ borderColor: isLight ? '#e2e8f0' : 'rgba(255,255,255,0.10)' }} />

      <Box sx={{ p: 2.25 }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1.25 }}>
          <Typography sx={{ color: isLight ? '#64748b' : 'rgba(226,232,240,0.65)', fontWeight: 700, fontSize: 12 }}>
            Approx:
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25 }}>
            <Typography sx={{ fontWeight: 900, fontSize: 18, color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)' }}>
              ₹ {approxMonthly.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: 12, fontWeight: 700, color: isLight ? '#64748b' : 'rgba(226,232,240,0.55)' }}>
              /month
            </Typography>
            <Typography sx={{ fontWeight: 900, fontSize: 18, color: isLight ? '#0f172a' : 'rgba(226,232,240,0.92)' }}>
              ₹ {approxDaily.toLocaleString()}
            </Typography>
            <Typography sx={{ fontSize: 12, fontWeight: 700, color: isLight ? '#64748b' : 'rgba(226,232,240,0.55)' }}>
              /day
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 1.75,
            borderRadius: 2,
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.10)',
            background: isLight
              ? 'linear-gradient(180deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.02) 100%)'
              : 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(255,255,255,0.04) 100%)',
            p: 1.5,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1 }}>
            <Box sx={{ height: 12, borderRadius: 999, backgroundColor: isLight ? 'rgba(15,23,42,0.10)' : 'rgba(226,232,240,0.12)' }} />
            <Box sx={{ height: 12, width: '86%', borderRadius: 999, backgroundColor: isLight ? 'rgba(15,23,42,0.10)' : 'rgba(226,232,240,0.12)' }} />
          </Box>
        </Box>
      </Box>
    </Card>
  )
}

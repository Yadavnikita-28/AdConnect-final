import { Card, CardMedia, CardContent, Box, Typography, Button, Chip } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import AspectRatioIcon from '@mui/icons-material/AspectRatio'
import { useThemeMode } from '../../theme/ThemeModeContext'

type AdSpaceCardProps = {
  id: string
  title: string
  location: string
  dimensions: string
  price: number
  period: string
  duration: string
  imageSrc: string
  availability: string
  tags?: string[]
  onViewDetails?: (id: string) => void
}

export default function AdSpaceCard({
  id,
  title,
  location,
  dimensions,
  price,
  duration,
  imageSrc,
  availability,
  tags = [],
  onViewDetails,
}: AdSpaceCardProps) {
  const [primaryTag, ...secondaryTags] = tags
  const { mode } = useThemeMode()

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        background: mode === 'dark'
          ? 'linear-gradient(135deg, rgba(35, 35, 40, 0.62) 0%, rgba(16, 16, 20, 0.86) 70%, rgba(10, 10, 12, 0.96) 100%)'
          : '#ffffff',
        backdropFilter: mode === 'dark' ? 'blur(22px)' : 'none',
        border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid #e2e8f0',
        borderRadius: 4,
        overflow: 'hidden',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        boxShadow: mode === 'dark' 
          ? '0 18px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.04)'
          : '0 2px 8px rgba(0, 0, 0, 0.1)',
        '&::before': mode === 'dark' ? {
          content: '""',
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(420px 140px at 72% 50%, rgba(255, 202, 40, 0.11) 0%, rgba(255, 202, 40, 0.03) 45%, rgba(255, 202, 40, 0.00) 70%), radial-gradient(360px 130px at 38% 55%, rgba(34, 211, 238, 0.10) 0%, rgba(34, 211, 238, 0.03) 45%, rgba(34, 211, 238, 0.00) 70%)',
          pointerEvents: 'none',
          opacity: 0.9,
        } : {},
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: mode === 'dark'
            ? '0 26px 90px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 255, 255, 0.06)'
            : '0 8px 16px rgba(0, 0, 0, 0.15)',
          border: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.18)' : '1px solid #cbd5e1',
        },
      }}
    >
      <CardMedia
        component="img"
        sx={{
          width: { xs: '100%', md: 250 },
          height: { xs: 180, md: 150 },
          objectFit: 'cover',
          borderRight: { xs: 'none', md: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #e2e8f0' },
          borderBottom: { xs: mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #e2e8f0', md: 'none' },
          position: 'relative',
          zIndex: 1,
        }}
        image={imageSrc}
        alt={title}
      />
      <Box sx={{ display: 'flex', flex: 1, position: 'relative', zIndex: 1, flexDirection: { xs: 'column', md: 'row' } }}>
        <CardContent sx={{ flex: 1, p: { xs: 2, md: 2.5 } }}>
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.2rem' },
              fontWeight: 900,
              letterSpacing: '-0.2px',
              mb: 1,
              color: mode === 'dark' ? '#fff' : '#1e293b',
            }}
          >
            {title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.65 }}>
            <LocationOnIcon sx={{ fontSize: 16, color: mode === 'dark' ? 'rgba(255, 255, 255, 0.55)' : '#64748b' }} />
            <Typography variant="body2" sx={{ fontSize: '0.9rem', color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
              {location}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.25 }}>
            <AspectRatioIcon sx={{ fontSize: 16, color: mode === 'dark' ? 'rgba(255, 255, 255, 0.55)' : '#64748b' }} />
            <Typography variant="body2" sx={{ fontSize: '0.9rem', color: mode === 'dark' ? 'rgba(255,255,255,0.75)' : '#475569' }}>
              {dimensions}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            {primaryTag ? (
              <Chip
                label={primaryTag}
                size="small"
                sx={{
                  height: 26,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  bgcolor: 'rgba(34, 197, 94, 0.16)',
                  border: '1px solid rgba(34, 197, 94, 0.28)',
                  color: mode === 'dark' ? '#6ee7b7' : '#10b981',
                }}
              />
            ) : null}
            {secondaryTags.slice(0, 4).map((t) => (
              <Chip
                key={t}
                label={t}
                size="small"
                sx={{
                  height: 26,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  bgcolor: mode === 'dark' ? 'rgba(255,255,255,0.07)' : '#f1f5f9',
                  border: mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid #cbd5e1',
                  color: mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#475569',
                }}
              />
            ))}
          </Box>
        </CardContent>

        <Box
          sx={{
            p: { xs: 2, md: 2.5 },
            pt: { xs: 0.5, md: 2.5 },
            minWidth: { xs: '100%', md: 220 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'center',
            gap: 1,
          }}
        >
          <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            <Typography
              sx={{
                fontSize: { xs: '1.2rem', md: '1.45rem' },
                fontWeight: 900,
                background: mode === 'dark'
                  ? 'linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)'
                  : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.1,
              }}
            >
              ₹ {price.toLocaleString()}
            </Typography>
            <Typography sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.55)' : '#64748b', fontSize: '0.8rem', fontWeight: 600 }}>
              / week
            </Typography>
          </Box>

          <Typography sx={{ color: mode === 'dark' ? 'rgba(252, 211, 77, 0.9)' : '#f59e0b', fontWeight: 800, fontSize: '0.85rem' }}>
            {availability} {duration}
          </Typography>

          <Button
            variant="contained"
            onClick={() => onViewDetails?.(id)}
            sx={{
              mt: 0.25,
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              px: 2.25,
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(30, 58, 138, 0.9) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.35)',
              boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 1) 0%, rgba(30, 58, 138, 0.98) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.55)',
              },
            }}
          >
            View Details
          </Button>
        </Box>
      </Box>
    </Card>
  )
}

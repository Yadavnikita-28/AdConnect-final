import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'
import { useThemeMode } from '../../theme/ThemeModeContext'

type FeaturedAdCardProps = {
  title: string
  imageSrc: string
  imageAlt: string
  onClick?: () => void
}

export default function FeaturedAdCard({ title, imageSrc, imageAlt, onClick }: FeaturedAdCardProps) {
  const { mode } = useThemeMode()

  return (
    <Card
      onClick={onClick}
      sx={{
        backgroundColor: mode === 'dark' ? '#0a0a0a' : '#ffffff',
        borderRadius: 2.5,
        border: mode === 'dark' ? '1px solid #222' : '1px solid #e2e8f0',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: onClick ? 'pointer' : 'default',
        boxShadow: mode === 'dark' ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.1)',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: mode === 'dark' ? '0 8px 24px rgba(0,0,0,0.5)' : '0 8px 24px rgba(0,0,0,0.15)',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: 180, overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="180"
          image={imageSrc}
          alt={imageAlt}
          loading="lazy"
          sx={{ objectFit: 'cover', width: '100%' }}
        />
        <CardContent
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            p: 1.5,
            pb: 2,
            background: mode === 'dark' 
              ? 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)'
              : 'linear-gradient(to top, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.85) 60%, transparent 100%)',
          }}
        >
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              textAlign: 'center',
              fontSize: '1rem',
              color: mode === 'dark' ? '#ffffff' : '#1e293b',
            }}
          >
            {title}
          </Typography>
        </CardContent>
      </Box>
    </Card>
  )
}

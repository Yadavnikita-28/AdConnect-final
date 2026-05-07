import { Card, CardContent, CardActions, Typography, Button } from '@mui/material'

import { ctaButtonColors, ctaGradients, ctaLightGradients } from '../../mock/components/homeCta'
import { useThemeMode } from '../../theme/ThemeModeContext'

type CallToActionCardProps = {
  title: string
  subtitle: string
  buttonText: string
  variant: 'primary' | 'secondary'
  onClick?: () => void
}

export default function CallToActionCard({
  title,
  subtitle,
  buttonText,
  variant,
  onClick,
}: CallToActionCardProps) {
  const { mode } = useThemeMode()

  return (
    <Card
      sx={{
        background: mode === 'dark' ? ctaGradients[variant] : ctaLightGradients[variant],
        borderRadius: 3,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: mode === 'dark' ? 'none' : '1px solid #e2e8f0',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        boxShadow: mode === 'dark' ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.1)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: mode === 'dark' ? 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)' : 'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%)',
          pointerEvents: 'none',
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1, py: 2.5 }}>
        <Typography variant="h3" component="h3" sx={{ mb: 0.75, textShadow: mode === 'dark' ? '0 2px 4px rgba(0,0,0,0.3)' : 'none', fontSize: '1.5rem', color: mode === 'dark' ? '#ffffff' : '#1e293b' }}>
          {title}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, fontSize: '0.875rem', color: mode === 'dark' ? '#ffffff' : '#475569' }}>
          {subtitle}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', pb: 2.5 }}>
        <Button
          variant="contained"
          onClick={onClick}
          sx={{
            ...ctaButtonColors[variant],
            px: 3.5,
            py: 1,
            fontSize: '0.875rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            '&:hover': {
              ...ctaButtonColors[variant],
              filter: 'brightness(1.1)',
              transform: 'translateY(-2px)',
            },
          }}
        >
          {buttonText}
        </Button>
      </CardActions>
    </Card>
  )
}

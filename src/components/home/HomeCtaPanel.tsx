import { Card, CardContent, CardActions, Typography, Button } from '@mui/material'

import { ctaButtonColors, ctaGradients } from '../../mock/components/homeCta'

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
  return (
    <Card
      sx={{
        background: ctaGradients[variant],
        borderRadius: 3,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: 'none',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)',
          pointerEvents: 'none',
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1, py: 3 }}>
        <Typography variant="h3" component="h3" sx={{ mb: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
          {title}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, fontSize: '0.875rem' }}>
          {subtitle}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
        <Button
          variant="contained"
          onClick={onClick}
          sx={{
            ...ctaButtonColors[variant],
            px: 4,
            py: 1.25,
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

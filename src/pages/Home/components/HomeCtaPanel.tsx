import { Card, CardContent, CardActions, Typography, Button } from '@mui/material'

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
  const gradients = {
    primary: 'linear-gradient(135deg, #d48806 0%, #874d00 100%)',
    secondary: 'linear-gradient(135deg, #0056b3 0%, #002d5e 100%)',
  }

  const buttonColors = {
    primary: { bgcolor: '#ff9900', color: 'white' },
    secondary: { bgcolor: '#0056b3', color: 'white' },
  }

  return (
    <Card
      sx={{
        background: gradients[variant],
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
            ...buttonColors[variant],
            px: 4,
            py: 1.25,
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            '&:hover': {
              ...buttonColors[variant],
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

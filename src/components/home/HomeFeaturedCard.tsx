import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'

type FeaturedAdCardProps = {
  title: string
  imageSrc: string
  imageAlt: string
  onClick?: () => void
}

export default function FeaturedAdCard({ title, imageSrc, imageAlt, onClick }: FeaturedAdCardProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        backgroundColor: '#0a0a0a',
        borderRadius: 2.5,
        border: '1px solid #222',
        transition: 'transform 0.2s',
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': {
          transform: 'translateY(-5px)',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: 180 }}>
        <CardMedia
          component="img"
          height="180"
          image={imageSrc}
          alt={imageAlt}
          loading="lazy"
          sx={{ objectFit: 'cover' }}
        />
        <CardContent
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            p: 2,
            background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
          }}
        >
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              textAlign: 'center',
              fontSize: '1.125rem',
            }}
          >
            {title}
          </Typography>
        </CardContent>
      </Box>
    </Card>
  )
}

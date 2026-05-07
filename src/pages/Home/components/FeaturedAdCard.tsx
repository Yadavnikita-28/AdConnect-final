import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material'

import { useFeaturedAdCardStyles } from './FeaturedAdCard.styles.ts'

type FeaturedAdCardProps = {
  title: string
  imageSrc: string
  imageAlt: string
  onClick?: () => void
}

export default function FeaturedAdCard({ title, imageSrc, imageAlt, onClick }: FeaturedAdCardProps) {
  const classes = useFeaturedAdCardStyles()

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        },
      }}
      className={classes.root}
    >
      <Box className={classes.mediaWrapper}>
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
            background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)',
          }}
        >
          <Typography variant="h6" component="h3" className={classes.title}>
            {title}
          </Typography>
        </CardContent>
      </Box>
    </Card>
  )
}

import { Box, Card, CardMedia, Chip, Typography } from '@mui/material'

type AdSpaceDetailsGalleryProps = {
  title: string
  price: number
  images: string[]
  activeImage: number
  onChangeActiveImage: (index: number) => void
}

export default function AdSpaceDetailsGallery({
  title,
  price,
  images,
  activeImage,
  onChangeActiveImage,
}: AdSpaceDetailsGalleryProps) {
  const selectedImage = images[Math.min(activeImage, images.length - 1)]

  return (
    <Card
      sx={{
        background:
          'linear-gradient(135deg, rgba(35, 35, 40, 0.62) 0%, rgba(16, 16, 20, 0.86) 70%, rgba(10, 10, 12, 0.96) 100%)',
        backdropFilter: 'blur(22px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 18px 70px rgba(0, 0, 0, 0.55)',
        position: 'relative',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          image={selectedImage}
          alt={title}
          sx={{ height: { xs: 220, md: 320 }, objectFit: 'cover' }}
        />

        <Chip
          label={`${images.length} images`}
          size="small"
          sx={{
            position: 'absolute',
            top: 14,
            left: 14,
            height: 24,
            fontSize: 12,
            fontWeight: 800,
            bgcolor: 'rgba(0,0,0,0.55)',
            color: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(255,255,255,0.16)',
            backdropFilter: 'blur(10px)',
          }}
        />

        <Box sx={{ position: 'absolute', top: 14, right: 14, textAlign: 'right' }}>
          <Typography
            sx={{
              fontSize: { xs: '1.1rem', md: '1.35rem' },
              fontWeight: 900,
              background: 'linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ₹ {price.toLocaleString()}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 700, fontSize: 12 }}>
            / week
          </Typography>
        </Box>
      </Box>

      <Box sx={{ p: 1.5, pt: 1.25, display: 'flex', gap: 1.25, overflowX: 'auto' }}>
        {images.slice(0, 4).map((src, idx) => (
          <Box
            key={src}
            onClick={() => onChangeActiveImage(idx)}
            role="button"
            tabIndex={0}
            sx={{
              width: 92,
              height: 56,
              borderRadius: 2,
              overflow: 'hidden',
              flex: '0 0 auto',
              border:
                idx === activeImage
                  ? '1px solid rgba(59, 130, 246, 0.55)'
                  : '1px solid rgba(255,255,255,0.12)',
              boxShadow: idx === activeImage ? '0 0 0 2px rgba(59,130,246,0.18)' : 'none',
              cursor: 'pointer',
            }}
          >
            <Box
              component="img"
              src={src}
              alt={`thumb-${idx}`}
              sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </Box>
        ))}
      </Box>
    </Card>
  )
}

import { Box, Button, Card, CardMedia, Chip, Typography } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import AspectRatioIcon from '@mui/icons-material/AspectRatio'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'

import type { DashboardTableAdSpace } from '../../../mock/pages/dashboard'

export function DashboardAdSpacesTable({ adSpaces }: { adSpaces: DashboardTableAdSpace[] }) {
  return (
    <Card
      sx={{
        mt: 2,
        background:
          'linear-gradient(135deg, rgba(50, 50, 50, 0.55) 0%, rgba(35, 35, 35, 0.70) 45%, rgba(20, 20, 20, 0.88) 100%)',
        backdropFilter: 'blur(22px)',
        border: '1px solid rgba(255,255,255,0.14)',
        borderRadius: 5,
        boxShadow: '0 14px 70px rgba(0,0,0,0.55)',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 1.5,
          borderBottom: '1px solid rgba(255,255,255,0.10)',
          display: { xs: 'none', md: 'grid' },
          gridTemplateColumns: '1.7fr 0.9fr 0.6fr 0.7fr 0.9fr 0.5fr',
          alignItems: 'center',
          columnGap: 2,
          color: 'rgba(255,255,255,0.65)',
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.75)' }}>Ad Space</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.75)' }}>Price per Week</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.75)' }}>Available</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.75)' }}>Inquiries</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.75)' }}>Total Earnings</Typography>
          <KeyboardArrowDownIcon sx={{ fontSize: 16, opacity: 0.7 }} />
        </Box>
        <Box />
      </Box>

      {adSpaces.map((space) => (
        <Box
          key={space.id}
          sx={{
            px: { xs: 2, md: 3 },
            py: { xs: 2, md: 1.75 },
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.7fr 0.9fr 0.6fr 0.7fr 0.9fr 0.5fr' },
            rowGap: { xs: 1.25, md: 0 },
            columnGap: 2,
            alignItems: 'center',
            '&:hover': { background: 'rgba(255,255,255,0.03)' },
            transition: 'background 0.2s ease',
          }}
        >
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', minWidth: 0 }}>
            <CardMedia
              component="img"
              image={space.image}
              alt={space.title}
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                objectFit: 'cover',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 900, fontSize: 15, color: '#fff' }} noWrap>
                {space.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.4, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, minWidth: 0 }}>
                  <LocationOnIcon sx={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }} />
                  <Typography sx={{ fontSize: 12.5, color: 'rgba(255,255,255,0.65)' }} noWrap>
                    {space.location}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AspectRatioIcon sx={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }} />
                  <Typography sx={{ fontSize: 12.5, color: 'rgba(255,255,255,0.65)' }}>{space.size}</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 1,
              justifyContent: { xs: 'space-between', md: 'flex-start' },
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                fontSize: 16,
                background: 'linear-gradient(135deg, #fde68a 0%, #fbbf24 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {space.price}
            </Typography>
            <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{space.period}</Typography>
            <Chip
              label={space.totalEarnings}
              size="small"
              sx={{
                height: 22,
                fontSize: 12,
                fontWeight: 800,
                bgcolor: 'rgba(34, 197, 94, 0.14)',
                border: '1px solid rgba(34, 197, 94, 0.26)',
                color: '#6ee7b7',
                '& .MuiChip-label': { px: 1.1 },
              }}
            />
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'space-between', md: 'flex-start' },
              gap: 1,
            }}
          >
            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>{space.available}</Typography>
            <KeyboardArrowDownIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.55)' }} />
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              justifyContent: { xs: 'space-between', md: 'flex-start' },
            }}
          >
            <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>{space.inquiries || '—'}</Typography>
            <Box sx={{ display: 'flex', gap: 0.35, opacity: 0.8 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 4,
                    height: (i % 3) * 4 + 6,
                    borderRadius: 1,
                    bgcolor:
                      space.inquiries > 0
                        ? i < 4
                          ? 'rgba(34, 197, 94, 0.65)'
                          : 'rgba(34, 197, 94, 0.25)'
                        : 'rgba(255,255,255,0.18)',
                  }}
                />
              ))}
            </Box>
          </Box>

          <Typography sx={{ fontWeight: 900, color: 'rgba(255,255,255,0.9)', display: { xs: 'none', md: 'block' } }}>
            {space.totalEarnings}
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'flex-end' }, gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              sx={{
                minWidth: 0,
                px: 1.1,
                borderRadius: 2,
                borderColor: 'rgba(255,255,255,0.14)',
                bgcolor: 'rgba(0,0,0,0.10)',
                color: 'rgba(255,255,255,0.78)',
                '&:hover': { borderColor: 'rgba(255,255,255,0.22)', bgcolor: 'rgba(255,255,255,0.06)' },
              }}
            >
              <EditOutlinedIcon sx={{ fontSize: 18 }} />
            </Button>
            <Button
              size="small"
              variant="outlined"
              sx={{
                minWidth: 0,
                px: 1.1,
                borderRadius: 2,
                borderColor: 'rgba(255,255,255,0.14)',
                bgcolor: 'rgba(0,0,0,0.10)',
                color: 'rgba(255,255,255,0.78)',
                '&:hover': { borderColor: 'rgba(255,255,255,0.22)', bgcolor: 'rgba(255,255,255,0.06)' },
              }}
            >
              <DeleteOutlineIcon sx={{ fontSize: 18 }} />
            </Button>
          </Box>
        </Box>
      ))}
    </Card>
  )
}

import { Box, Button, Card, Divider, Typography } from '@mui/material'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import StarIcon from '@mui/icons-material/Star'

export function AdSpaceSummaryCard({ location }: { location: string }) {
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
      }}
    >
      <Box sx={{ p: 2.25 }}>
        <Typography sx={{ fontWeight: 900, fontSize: '1.05rem' }}>Listing Summary</Typography>
        <Divider sx={{ mt: 1.5, mb: 1.75, borderColor: 'rgba(255,255,255,0.10)' }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            component="img"
            src={'https://i.pravatar.cc/150?img=32'}
            alt="Owner"
            sx={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.16)' }}
          />
          <Box>
            <Typography sx={{ fontWeight: 900 }}>Nikita Yadav</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 700, fontSize: 12 }}>32 ad spaces / 87</Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 0.6 }}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <StarIcon key={idx} sx={{ fontSize: 16, color: '#fbbf24' }} />
          ))}
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 700, fontSize: 12 }}>(16 reviews)</Typography>
        </Box>

        <Box sx={{ mt: 1.75, display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<ChatBubbleOutlineIcon />}
            sx={{
              flex: 1,
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              borderColor: 'rgba(255,255,255,0.14)',
              bgcolor: 'rgba(0,0,0,0.18)',
              color: 'rgba(255,255,255,0.85)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.22)' },
            }}
          >
            Enquire
          </Button>
          <Button
            variant="outlined"
            startIcon={<FavoriteBorderIcon />}
            sx={{
              flex: 1,
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              borderColor: 'rgba(255,255,255,0.14)',
              bgcolor: 'rgba(0,0,0,0.18)',
              color: 'rgba(255,255,255,0.85)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.22)' },
            }}
          >
            Save
          </Button>
        </Box>

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 1.75,
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            py: 1.1,
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(30, 58, 138, 0.9) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
            '&:hover': {
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 1) 0%, rgba(30, 58, 138, 0.98) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.55)',
            },
          }}
        >
          View Contact Details
        </Button>

        <Box
          sx={{
            mt: 1.75,
            p: 1.5,
            borderRadius: 3,
            border: '1px solid rgba(255,255,255,0.10)',
            bgcolor: 'rgba(0,0,0,0.22)',
          }}
        >
          <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontWeight: 800, fontSize: 12 }}>Email</Typography>
          <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.85)', mb: 1 }}>ex+1@adconnect.com</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontWeight: 800, fontSize: 12 }}>Phone</Typography>
          <Typography sx={{ fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>+91 90410 98765</Typography>
        </Box>

        <Divider sx={{ mt: 2, mb: 2, borderColor: 'rgba(255,255,255,0.10)' }} />

        <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 900, fontSize: 12, mb: 0.5 }}>Approx.</Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2 }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.35rem', color: '#fff' }}>₹ 16,000</Typography>
          <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', color: 'rgba(252, 211, 77, 0.95)' }}>
            ₹ 3,000
            <Box component="span" sx={{ color: 'rgba(255,255,255,0.55)', fontWeight: 800, fontSize: 12 }}>
              /day
            </Box>
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 1.75,
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            py: 1.1,
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(30, 58, 138, 0.9) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
            '&:hover': {
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 1) 0%, rgba(30, 58, 138, 0.98) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.55)',
            },
          }}
        >
          View Contact Details
        </Button>

        <Box sx={{ mt: 1.75, display: 'flex', gap: 1, alignItems: 'center' }}>
          <LocationOnIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.55)' }} />
          <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontWeight: 700, fontSize: 13 }}>{location}</Typography>
        </Box>
      </Box>
    </Card>
  )
}

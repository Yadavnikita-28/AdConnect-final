import { Box, Button, IconButton, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

export function AdSpaceTopBar({
  title,
  subtitle,
  onBack,
}: {
  title: string
  subtitle: string
  onBack: () => void
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 2, md: 3 },
        flexWrap: 'wrap',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
        <IconButton
          onClick={onBack}
          sx={{
            mt: -0.5,
            color: 'rgba(255,255,255,0.85)',
            border: '1px solid rgba(255,255,255,0.14)',
            bgcolor: 'rgba(0,0,0,0.25)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
          }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box>
          <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.35rem', md: '1.75rem' }, lineHeight: 1.1 }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5, fontWeight: 600 }}>{subtitle}</Typography>
        </Box>
      </Box>

      <Button
        variant="outlined"
        endIcon={<KeyboardArrowDownIcon />}
        sx={{
          textTransform: 'none',
          fontWeight: 800,
          borderRadius: 2,
          height: 40,
          borderColor: 'rgba(255,255,255,0.14)',
          bgcolor: 'rgba(0,0,0,0.22)',
          color: 'rgba(255,255,255,0.85)',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.22)' },
        }}
      >
        Details
      </Button>
    </Box>
  )
}

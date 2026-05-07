import { Box, Button, Typography } from '@mui/material'

export function AdSpaceNotFound({ onBack }: { onBack: () => void }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 40%, #000000 100%)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Box sx={{ textAlign: 'center' }}>
        <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', mb: 1 }}>Ad Space not found</Typography>
        <Button
          variant="contained"
          onClick={onBack}
          sx={{
            textTransform: 'none',
            fontWeight: 900,
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(30, 58, 138, 0.9) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
          }}
        >
          Back to All Ad Spaces
        </Button>
      </Box>
    </Box>
  )
}

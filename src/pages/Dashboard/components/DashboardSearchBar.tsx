import { Box, InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

export function DashboardSearchBar() {
  return (
    <Box sx={{ mb: { xs: 2, md: 3 } }}>
      <TextField
        fullWidth
        placeholder="Search ad spaces..."
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
            </InputAdornment>
          ),
          sx: {
            background: 'linear-gradient(135deg, rgba(50, 50, 50, 0.6) 0%, rgba(35, 35, 35, 0.7) 100%)',
            backdropFilter: 'blur(20px)',
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
            '& .MuiInputBase-input': {
              fontWeight: 700,
              fontSize: 14,
              color: 'rgba(255,255,255,0.9)',
            },
            '&:hover': { border: '1px solid rgba(255,255,255,0.25)' },
            '&.Mui-focused': { border: '1px solid rgba(255,255,255,0.3)' },
          },
        }}
      />
    </Box>
  )
}

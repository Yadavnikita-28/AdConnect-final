import { Box, TextField, InputAdornment } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

import { useSearchBarStyles } from './SearchBar.styles.ts'
import { useThemeMode } from '../../../theme/ThemeModeContext'

export default function SearchBar() {
  const classes = useSearchBarStyles()
  const { mode } = useThemeMode()

  return (
    <Box className={classes.root}>
      <TextField
        fullWidth
        placeholder="Search ad spaces..."
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : '#64748b' }} />
            </InputAdornment>
          ),
          className: classes.input,
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            background: mode === 'dark'
              ? 'linear-gradient(135deg, rgba(50, 50, 50, 0.6) 0%, rgba(35, 35, 35, 0.7) 100%)'
              : '#ffffff',
            backdropFilter: mode === 'dark' ? 'blur(20px)' : 'none',
            borderRadius: '999px',
            border: mode === 'dark' ? '1px solid rgba(255,255,255,0.15)' : '1px solid #e2e8f0',
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
            '&:hover': {
              border: mode === 'dark' ? '1px solid rgba(255,255,255,0.25)' : '1px solid #cbd5e1',
            },
            '&.Mui-focused': {
              border: mode === 'dark' ? '1px solid rgba(255,255,255,0.35)' : '1px solid #3b82f6',
            },
          },
          '& .MuiInputBase-input': {
            color: mode === 'dark' ? '#fff' : '#1e293b',
          },
        }}
      />
    </Box>
  )
}

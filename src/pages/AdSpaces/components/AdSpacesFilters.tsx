import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

export function AdSpacesFilters({
  searchQuery,
  onSearchQueryChange,
  location,
  onLocationChange,
  category,
  onCategoryChange,
  budget,
  onBudgetChange,
  onSearch,
}: {
  searchQuery: string
  onSearchQueryChange: (v: string) => void
  location: string
  onLocationChange: (v: string) => void
  category: string
  onCategoryChange: (v: string) => void
  budget: string
  onBudgetChange: (v: string) => void
  onSearch: () => void
}) {
  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      height: 42,
      borderRadius: 2,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.12)',
      backdropFilter: 'blur(10px)',
      '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
      '&:hover': { border: '1px solid rgba(255,255,255,0.18)' },
      '&.Mui-focused': { border: '1px solid rgba(255,255,255,0.22)' },
    },
    '& .MuiInputBase-input': {
      color: '#fff',
      fontSize: 14,
      fontWeight: 600,
    },
    '& .MuiSvgIcon-root': {
      color: 'rgba(255,255,255,0.65)',
    },
  } as const

  const selectMenuProps = {
    PaperProps: {
      sx: {
        bgcolor: '#0b0b0b',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.12)',
        mt: 1,
      },
    },
  }

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        mb: { xs: 2.5, md: 3 },
        flexWrap: 'wrap',
        alignItems: 'center',
        px: { xs: 1.5, md: 2 },
        py: 1.5,
        background: 'rgba(0,0,0,0.22)',
        backdropFilter: 'blur(22px)',
        borderRadius: 3,
        border: '1px solid rgba(255, 255, 255, 0.10)',
        boxShadow: '0 12px 46px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      <TextField
        placeholder="Search ad spaces..."
        value={searchQuery}
        onChange={(e) => onSearchQueryChange(e.target.value)}
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'rgba(255,255,255,0.65)' }} />
            </InputAdornment>
          ),
        }}
        sx={{ flex: '1 1 280px', minWidth: 260, ...fieldSx }}
      />

      <TextField
        select
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
        size="small"
        sx={{ flex: '0 1 200px', minWidth: 180, ...fieldSx }}
        SelectProps={{
          displayEmpty: true,
          renderValue: (value) => {
            const v = (value as string) ?? ''
            if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Select Location</span>
            return v
          },
          MenuProps: selectMenuProps,
        }}
      >
        <MenuItem value="">Select Location</MenuItem>
        <MenuItem value="downtown">Downtown</MenuItem>
        <MenuItem value="highway">Highway</MenuItem>
        <MenuItem value="mall">Mall</MenuItem>
        <MenuItem value="transit">Transit</MenuItem>
      </TextField>

      <TextField
        select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        size="small"
        sx={{ flex: '0 1 200px', minWidth: 180, ...fieldSx }}
        SelectProps={{
          displayEmpty: true,
          renderValue: (value) => {
            const v = (value as string) ?? ''
            if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Choose Category</span>
            return v
          },
          MenuProps: selectMenuProps,
        }}
      >
        <MenuItem value="">Choose Category</MenuItem>
        <MenuItem value="billboard">Billboard</MenuItem>
        <MenuItem value="digital">Digital Display</MenuItem>
        <MenuItem value="banner">Banner</MenuItem>
        <MenuItem value="transit">Transit Ad</MenuItem>
      </TextField>

      <TextField
        select
        value={budget}
        onChange={(e) => onBudgetChange(e.target.value)}
        size="small"
        sx={{ flex: '0 1 200px', minWidth: 180, ...fieldSx }}
        SelectProps={{
          displayEmpty: true,
          renderValue: (value) => {
            const v = (value as string) ?? ''
            if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Select Budget</span>
            return v
          },
          MenuProps: selectMenuProps,
        }}
      >
        <MenuItem value="">Select Budget</MenuItem>
        <MenuItem value="0-5000">₹0 - ₹5,000</MenuItem>
        <MenuItem value="5000-10000">₹5,000 - ₹10,000</MenuItem>
        <MenuItem value="10000-20000">₹10,000 - ₹20,000</MenuItem>
        <MenuItem value="20000+">₹20,000+</MenuItem>
      </TextField>

      <Button
        variant="contained"
        onClick={onSearch}
        sx={{
          height: 42,
          px: 4,
          borderRadius: 2,
          fontWeight: 800,
          textTransform: 'none',
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.95) 0%, rgba(30, 58, 138, 0.9) 100%)',
          border: '1px solid rgba(59, 130, 246, 0.35)',
          boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
          '&:hover': {
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 1) 0%, rgba(30, 58, 138, 0.98) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.55)',
          },
        }}
      >
        Search
      </Button>
    </Box>
  )
}

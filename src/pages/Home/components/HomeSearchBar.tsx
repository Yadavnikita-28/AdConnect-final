import { useMemo, useState } from 'react'
import { Box, TextField, MenuItem, Button, InputAdornment } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import LocationOnIcon from '@mui/icons-material/LocationOn'

export type SearchFormValues = {
  location: string
  adType: string
  budget: string
}

type SearchBarProps = {
  onSearch?: (values: SearchFormValues) => void
}

const AD_TYPES = [
  { value: 'billboard', label: 'Billboard' },
  { value: 'digital', label: 'Digital Screen' },
  { value: 'transit', label: 'Transit Ads' },
  { value: 'event', label: 'Event Venue' },
]

const BUDGET_RANGES = [
  { value: 'under-10k', label: 'Under $10k' },
  { value: '10k-50k', label: '$10k - $50k' },
  { value: '50k-200k', label: '$50k - $200k' },
  { value: '200k-plus', label: '$200k+' },
]

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState('')
  const [adType, setAdType] = useState('')
  const [budget, setBudget] = useState('')

  const values = useMemo(() => ({ location, adType, budget }), [location, adType, budget])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(values)
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr 1fr auto' },
        gap: 0,
        backgroundColor: 'white',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        width: '100%',
        maxWidth: 1000,
        mx: 'auto',
        mb: 3,
      }}
    >
      <TextField
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location"
        variant="outlined"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationOnIcon sx={{ color: '#999' }} />
            </InputAdornment>
          ),
          sx: {
            height: 54,
            backgroundColor: 'white',
            '& fieldset': { border: 'none', borderRight: '1px solid #eee' },
            '& input': { color: '#333' },
          },
        }}
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0, backgroundColor: 'white' } }}
      />

      <TextField
        select
        value={adType}
        onChange={(e) => setAdType(e.target.value)}
        placeholder="Select Ad Type"
        InputProps={{
          sx: {
            height: 54,
            backgroundColor: 'white',
            '& fieldset': { border: 'none', borderRight: '1px solid #eee' },
            '& .MuiSelect-select': { color: adType ? '#333' : '#999' },
          },
        }}
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0, backgroundColor: 'white' } }}
      >
        <MenuItem value="" disabled>
          Select Ad Type
        </MenuItem>
        {AD_TYPES.map((type) => (
          <MenuItem key={type.value} value={type.value}>
            {type.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        InputProps={{
          sx: {
            height: 54,
            backgroundColor: 'white',
            '& fieldset': { border: 'none', borderRight: '1px solid #eee' },
            '& .MuiSelect-select': { color: budget ? '#333' : '#999' },
          },
        }}
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0, backgroundColor: 'white' } }}
      >
        <MenuItem value="" disabled>
          Choose Budget
        </MenuItem>
        {BUDGET_RANGES.map((range) => (
          <MenuItem key={range.value} value={range.value}>
            {range.label}
          </MenuItem>
        ))}
      </TextField>

      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        sx={{
          height: 54,
          px: 4,
          borderRadius: 0,
          fontSize: '1rem',
          '&:hover': { transform: 'none' },
        }}
      >
        Search
      </Button>
    </Box>
  )
}

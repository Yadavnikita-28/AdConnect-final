import { useMemo, useState } from 'react'
import { Box, TextField, MenuItem, Button, InputAdornment } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import LocationOnIcon from '@mui/icons-material/LocationOn'

import { useSearchBarStyles } from './SearchBar.styles.ts'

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

  const classes = useSearchBarStyles()

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      className={classes.root}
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
            '& input': { color: '#333', '&::placeholder': { color: '#999', opacity: 1 } },
          },
        }}
        inputProps={{
          placeholder: 'Location',
        }}
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0, backgroundColor: 'white' } }}
      />

      <TextField
        select
        value={adType}
        onChange={(e) => setAdType(e.target.value)}
        // displayEmpty
        SelectProps={{
          displayEmpty: true,
          renderValue: (selected) => {
            if (!selected) {
              return <Box sx={{ color: '#999' }}>Select Ad Type</Box>
            }
            return AD_TYPES.find(type => type.value === selected)?.label
          },
        }}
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
        // displayEmpty
        SelectProps={{
          displayEmpty: true,
          renderValue: (selected) => {
            if (!selected) {
              return <Box sx={{ color: '#999' }}>Choose Budget</Box>
            }
            return BUDGET_RANGES.find(range => range.value === selected)?.label
          },
        }}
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

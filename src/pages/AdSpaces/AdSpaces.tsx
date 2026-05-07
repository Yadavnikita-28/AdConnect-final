import { useState } from 'react'
import {
  Box,
  Button,
  Container,
  InputAdornment,
  MenuItem,
  Pagination,
  TextField,
  Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useNavigate } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import AdSpaceCard from '../../components/adspaces/AdSpaceCard'
import { adSpaces } from '../../mock/pages/adSpaces'
import { useAdSpacesStyles } from './AdSpaces.styles.ts'

export default function AdSpaces() {
  const classes = useAdSpacesStyles()
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const handleViewDetails = (id: string) => {
    navigate(`/list/${id}`)
  }

  const handleSearch = () => {
    console.log('Search:', { searchQuery, location, category, budget })
  }

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <Box className={classes.root}>
      <Sidebar onLogout={handleLogout} />
      <Box className={classes.contentWrapper}>
        <Container maxWidth="xl" className={classes.container}>
          <Box className={classes.header}>
            <Typography variant="h4" component="h1" className={classes.headerTitle}>
              All Ad Spaces
            </Typography>
            <Typography variant="body2" className={classes.headerSubtitle}>
              Showing 12 of 88 total ad spaces
            </Typography>
          </Box>

          <Box className={classes.filtersBar}>
            <TextField
              placeholder="Search ad spaces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'rgba(255,255,255,0.65)' }} />
                  </InputAdornment>
                ),
              }}
              className={classes.textField}
            />

            <TextField
              select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              size="small"
              className={`${classes.textField} ${classes.selectField}`}
              SelectProps={{
                displayEmpty: true,
                renderValue: (value) => {
                  const v = (value as string) ?? ''
                  if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Select Location</span>
                  return v
                },
                MenuProps: {
                  PaperProps: {
                    sx: {
                      bgcolor: '#0b0b0b',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.12)',
                      mt: 1,
                    },
                  },
                },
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
              onChange={(e) => setCategory(e.target.value)}
              size="small"
              className={`${classes.textField} ${classes.selectField}`}
              SelectProps={{
                displayEmpty: true,
                renderValue: (value) => {
                  const v = (value as string) ?? ''
                  if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Choose Category</span>
                  return v
                },
                MenuProps: {
                  PaperProps: {
                    sx: {
                      bgcolor: '#0b0b0b',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.12)',
                      mt: 1,
                    },
                  },
                },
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
              onChange={(e) => setBudget(e.target.value)}
              size="small"
              className={`${classes.textField} ${classes.selectField}`}
              SelectProps={{
                displayEmpty: true,
                renderValue: (value) => {
                  const v = (value as string) ?? ''
                  if (!v) return <span style={{ color: 'rgba(255,255,255,0.55)' }}>Select Budget</span>
                  return v
                },
                MenuProps: {
                  PaperProps: {
                    sx: {
                      bgcolor: '#0b0b0b',
                      color: '#fff',
                      border: '1px solid rgba(255,255,255,0.12)',
                      mt: 1,
                    },
                  },
                },
              }}
            >
              <MenuItem value="">Select Budget</MenuItem>
              <MenuItem value="0-5000">₹0 - ₹5,000</MenuItem>
              <MenuItem value="5000-10000">₹5,000 - ₹10,000</MenuItem>
              <MenuItem value="10000-20000">₹10,000 - ₹20,000</MenuItem>
              <MenuItem value="20000+">₹20,000+</MenuItem>
            </TextField>

            <Button variant="contained" onClick={handleSearch} className={classes.searchButton}>
              Search
            </Button>
          </Box>

          <Box className={classes.cardsList}>
            {adSpaces.map((space) => (
              <AdSpaceCard key={space.id} {...space} onViewDetails={handleViewDetails} />
            ))}
          </Box>

          <Box className={classes.paginationWrapper}>
            <Pagination
              count={5}
              page={currentPage}
              onChange={(_, page) => setCurrentPage(page)}
              className={classes.pagination}
            />
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

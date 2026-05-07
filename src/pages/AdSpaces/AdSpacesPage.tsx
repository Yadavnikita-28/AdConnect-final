import { useState } from 'react'
import { Container, Box } from '@mui/material'
import Sidebar from '../../components/layout/Sidebar'
import { useNavigate } from 'react-router-dom'

import { adSpaces } from '../../mock/pages/adSpaces'

import { AdSpacesFilters } from './components/AdSpacesFilters'
import { AdSpacesHeader } from './components/AdSpacesHeader'
import { AdSpacesResults } from './components/AdSpacesResults'

export default function AdSpacesPage() {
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
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 40%, #000000 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'radial-gradient(700px 240px at 35% 0%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Sidebar onLogout={handleLogout} />
      <Box
        sx={{
          flex: 1,
          ml: '240px',
          minHeight: '100vh',
          color: '#fff',
          py: { xs: 2.5, md: 4 },
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Container maxWidth="xl">
          <AdSpacesHeader />

          <AdSpacesFilters
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            location={location}
            onLocationChange={setLocation}
            category={category}
            onCategoryChange={setCategory}
            budget={budget}
            onBudgetChange={setBudget}
            onSearch={handleSearch}
          />

          <AdSpacesResults
            adSpaces={adSpaces}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onViewDetails={handleViewDetails}
          />
        </Container>
      </Box>
    </Box>
  )
}

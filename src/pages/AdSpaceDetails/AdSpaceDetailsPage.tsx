import { useMemo, useState } from 'react'
import { Box, Container } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'

import Sidebar from '../../components/layout/Sidebar'
import { getAdSpaceById } from '../../mock/pages/adSpaces'

import { AdSpaceGalleryCard } from './components/AdSpaceGalleryCard'
import { AdSpaceNotFound } from './components/AdSpaceNotFound'
import { AdSpaceSummaryCard } from './components/AdSpaceSummaryCard'
import { AdSpaceTabContent } from './components/AdSpaceTabContent'
import { AdSpaceTabs } from './components/AdSpaceTabs'
import { AdSpaceTopBar } from './components/AdSpaceTopBar'
import type { AdSpaceDetailsTabKey } from './components/types'

export default function AdSpaceDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const adSpace = useMemo(() => (id ? getAdSpaceById(id) : undefined), [id])

  const [activeTab, setActiveTab] = useState<AdSpaceDetailsTabKey>('overview')
  const [activeImage, setActiveImage] = useState(0)

  const handleLogout = () => navigate('/')

  if (!adSpace) {
    return <AdSpaceNotFound onBack={() => navigate('/list')} />
  }

  const images = adSpace.images?.length ? adSpace.images : [adSpace.imageSrc]

  const tabs: Array<{ key: AdSpaceDetailsTabKey; label: string }> = [
    { key: 'overview', label: 'Overview' },
    { key: 'features', label: 'Features' },
    { key: 'location', label: 'Location' },
    { key: 'guidelines', label: 'Guidelines' },
  ]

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
            'radial-gradient(900px 300px at 35% 0%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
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
          <AdSpaceTopBar
            title={adSpace.title}
            subtitle={`${adSpace.location}, ${adSpace.dimensions}`}
            onBack={() => navigate(-1)}
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.65fr 0.85fr' },
              gap: 2.5,
              alignItems: 'start',
            }}
          >
            <Box>
              <AdSpaceGalleryCard
                title={adSpace.title}
                price={adSpace.price}
                images={images}
                activeImage={activeImage}
                onSelectImage={setActiveImage}
              />

              <AdSpaceTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
              <AdSpaceTabContent activeTab={activeTab} adSpace={adSpace} />
            </Box>

            <Box>
              <AdSpaceSummaryCard location={adSpace.location} />
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

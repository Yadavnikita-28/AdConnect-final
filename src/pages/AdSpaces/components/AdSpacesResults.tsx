import { Box, Pagination } from '@mui/material'

import AdSpaceCard from '../../../components/adspaces/AdSpaceCard'
import type { AdSpace } from '../../../mock/pages/adSpaces'

export function AdSpacesResults({
  adSpaces,
  currentPage,
  onPageChange,
  onViewDetails,
}: {
  adSpaces: AdSpace[]
  currentPage: number
  onPageChange: (next: number) => void
  onViewDetails: (id: string) => void
}) {
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {adSpaces.map((space) => (
          <AdSpaceCard
            key={space.id}
            id={space.id}
            title={space.title}
            location={space.location}
            dimensions={space.dimensions}
            price={space.price}
            period={space.period}
            duration={space.duration}
            imageSrc={space.imageSrc}
            availability={space.availability}
            tags={space.tags}
            onViewDetails={onViewDetails}
          />
        ))}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Pagination
          count={10}
          page={currentPage}
          onChange={(_, value) => onPageChange(value)}
          color="primary"
          sx={{
            '& .MuiPaginationItem-root': {
              color: 'rgba(255,255,255,0.75)',
              borderColor: 'rgba(255,255,255,0.12)',
              '&.Mui-selected': {
                bgcolor: 'rgba(59,130,246,0.25)',
                color: '#dbeafe',
                border: '1px solid rgba(59,130,246,0.35)',
              },
            },
          }}
        />
      </Box>
    </>
  )
}

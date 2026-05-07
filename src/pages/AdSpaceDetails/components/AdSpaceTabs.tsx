import { Box } from '@mui/material'

import type { AdSpaceDetailsTabKey } from './types'

export function AdSpaceTabs({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: Array<{ key: AdSpaceDetailsTabKey; label: string }>
  activeTab: AdSpaceDetailsTabKey
  onTabChange: (next: AdSpaceDetailsTabKey) => void
}) {
  return (
    <Box
      sx={{
        mt: 2,
        display: 'flex',
        gap: 2.5,
        borderBottom: '1px solid rgba(255,255,255,0.10)',
        pb: 1,
        flexWrap: 'wrap',
      }}
    >
      {tabs.map((t) => {
        const isActive = activeTab === t.key
        return (
          <Box
            key={t.key}
            onClick={() => onTabChange(t.key)}
            role="button"
            tabIndex={0}
            sx={{
              cursor: 'pointer',
              fontWeight: 900,
              fontSize: 14,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
              position: 'relative',
              pb: 1,
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 0,
                bottom: -1,
                height: 2,
                width: '100%',
                borderRadius: 999,
                background: isActive
                  ? 'linear-gradient(90deg, rgba(59,130,246,0.9) 0%, rgba(37,99,235,0.2) 100%)'
                  : 'transparent',
              },
            }}
          >
            {t.label}
          </Box>
        )
      })}
    </Box>
  )
}

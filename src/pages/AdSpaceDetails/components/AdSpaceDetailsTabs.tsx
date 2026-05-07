import { Box, Typography } from '@mui/material'

export type AdSpaceDetailsTabKey = 'overview' | 'features' | 'location' | 'guidelines'

type AdSpaceDetailsTabsProps = {
  activeTab: AdSpaceDetailsTabKey
  onChangeTab: (tab: AdSpaceDetailsTabKey) => void
}

const TABS: Array<{ key: AdSpaceDetailsTabKey; label: string }> = [
  { key: 'overview', label: 'Overview' },
  { key: 'features', label: 'Features' },
  { key: 'location', label: 'Location' },
  { key: 'guidelines', label: 'Guidelines' },
]

export default function AdSpaceDetailsTabs({ activeTab, onChangeTab }: AdSpaceDetailsTabsProps) {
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
      {TABS.map((t) => {
        const isActive = activeTab === t.key
        return (
          <Box
            key={t.key}
            onClick={() => onChangeTab(t.key)}
            role="button"
            tabIndex={0}
            sx={{
              cursor: 'pointer',
              position: 'relative',
              pb: 1,
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                fontSize: 14,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
              }}
            >
              {t.label}
            </Typography>
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                bottom: -1,
                height: 2,
                width: '100%',
                borderRadius: 999,
                background: isActive
                  ? 'linear-gradient(90deg, rgba(59,130,246,0.9) 0%, rgba(37,99,235,0.2) 100%)'
                  : 'transparent',
              }}
            />
          </Box>
        )
      })}
    </Box>
  )
}

import { Box, Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

import type { DashboardTab, DashboardTabKey } from './types'

export function DashboardTabsRow({
  tabs,
  activeTab,
  onTabChange,
  onAddClick,
}: {
  tabs: DashboardTab[]
  activeTab: DashboardTabKey
  onTabChange: (next: DashboardTabKey) => void
  onAddClick: () => void
}) {
  return (
    <Box
      sx={{
        mb: { xs: 2, md: 3 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      <Box
        sx={{
          display: 'inline-flex',
          gap: 0.75,
          p: 0.75,
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.12)',
          background: 'rgba(0,0,0,0.18)',
          backdropFilter: 'blur(18px)',
          flexWrap: 'wrap',
        }}
      >
        {tabs.map((t) => {
          const isActive = activeTab === t.key
          return (
            <Button
              key={t.key}
              size="small"
              onClick={() => onTabChange(t.key)}
              sx={{
                textTransform: 'none',
                fontWeight: 800,
                fontSize: 12.5,
                px: 1.7,
                py: 0.75,
                borderRadius: 999,
                color: isActive ? '#c7d2fe' : 'rgba(255,255,255,0.68)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.26) 0%, rgba(30, 64, 175, 0.18) 100%)'
                  : 'transparent',
                border: isActive ? '1px solid rgba(59, 130, 246, 0.35)' : '1px solid transparent',
                '&:hover': {
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.30) 0%, rgba(30, 64, 175, 0.22) 100%)'
                    : 'rgba(255,255,255,0.05)',
                },
              }}
            >
              {t.label}
            </Button>
          )
        })}
      </Box>

      <Button
        variant="contained"
        startIcon={<AddIcon sx={{ fontSize: 20 }} />}
        onClick={onAddClick}
        sx={{
          textTransform: 'none',
          fontWeight: 900,
          fontSize: 14,
          px: 3,
          py: 1.2,
          borderRadius: 999,
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.55) 0%, rgba(37, 99, 235, 0.35) 100%)',
          border: '1px solid rgba(59, 130, 246, 0.65)',
          color: '#e0e7ff',
          boxShadow: '0 12px 34px rgba(59, 130, 246, 0.35)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.70) 0%, rgba(37, 99, 235, 0.50) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.85)',
            transform: 'translateY(-2px)',
            boxShadow: '0 16px 48px rgba(59, 130, 246, 0.45)',
          },
        }}
      >
        Add Your Advertising Space
      </Button>
    </Box>
  )
}

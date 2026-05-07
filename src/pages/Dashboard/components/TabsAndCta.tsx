import { Box, Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

import { useTabsAndCtaStyles } from './TabsAndCta.styles.ts'

export type TabsAndCtaKey = 'locations' | 'bookings' | 'earnings' | 'upcoming'

export type TabsAndCtaProps = {
  tabs: Array<{ key: TabsAndCtaKey; label: string }>
  activeTab: TabsAndCtaKey
  onTabChange: (key: TabsAndCtaKey) => void
  onOpenAddDialog: () => void
}

export default function TabsAndCta({ tabs, activeTab, onTabChange, onOpenAddDialog }: TabsAndCtaProps) {
  const classes = useTabsAndCtaStyles()

  return (
    <Box className={classes.root}>
      <Box className={classes.tabsContainer}>
        {tabs.map((t) => {
          const isActive = activeTab === t.key
          return (
            <Button
              key={t.key}
              size="small"
              onClick={() => onTabChange(t.key)}
              className={isActive ? classes.tabButtonActive : classes.tabButton}
            >
              {t.label}
            </Button>
          )
        })}
      </Box>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onOpenAddDialog}
        className={classes.addSpaceButton}
      >
        Add Your Advertising Space
      </Button>
    </Box>
  )
}

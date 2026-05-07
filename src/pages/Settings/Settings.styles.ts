import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useSettingsStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    background:
      theme.palette.mode === 'dark'
        ? 'radial-gradient(ellipse at top, #2a2a2a 0%, #151515 40%, #000000 100%)'
        : 'radial-gradient(ellipse at top, #e5e7eb 0%, #f3f4f6 40%, #e5e7eb 100%)',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background:
        'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
      pointerEvents: 'none',
    },
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 240,
    minHeight: '100vh',
    color: theme.palette.text.primary,
    paddingTop: 32,
    paddingBottom: 32,
    paddingLeft: 32,
    paddingRight: 32,
    position: 'relative',
    zIndex: 1,
  },
}))

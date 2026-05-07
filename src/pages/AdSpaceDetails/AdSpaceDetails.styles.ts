import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useAdSpaceDetailsStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    background:
      theme.palette.mode === 'dark'
        ? 'radial-gradient(ellipse at top, #1a1a1a 0%, #0a0a0a 40%, #000000 100%)'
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
        'radial-gradient(900px 300px at 35% 0%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.00) 100%), linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
      pointerEvents: 'none',
    },
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 240,
    minHeight: '100vh',
    color: theme.palette.text.primary,
    paddingTop: 24,
    paddingBottom: 24,
    position: 'relative',
    zIndex: 1,
  },
  topBar: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  backButton: {
    marginTop: -4,
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#0f172a',
    border:
      theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(15,23,42,0.14)',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.78)',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.95)',
    },
  },
  titleBlock: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
  },
  titleText: {
    fontWeight: 900,
    fontSize: '1.75rem',
    lineHeight: 1.1,
  },
  subtitleText: {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.6)' : '#475569',
    marginTop: 4,
    fontWeight: 600,
  },
  detailsButton: {
    textTransform: 'none',
    fontWeight: 800,
    borderRadius: 8,
    height: 40,
    borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.14)',
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.78)',
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.85)' : '#0f172a',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.95)',
      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.24)',
    },
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 400px',
    gap: 28,
    alignItems: 'flex-start',
    '@media (max-width: 1200px)': {
      gridTemplateColumns: '1fr',
    },
  },
  sidebarColumn: {
    width: '100%',
    maxWidth: 400,
    justifySelf: 'end',
    alignSelf: 'start',
    position: 'sticky',
    top: 88,
    '@media (max-width: 1200px)': {
      maxWidth: 'unset',
      position: 'static',
      top: 'auto',
    },
  },
}))

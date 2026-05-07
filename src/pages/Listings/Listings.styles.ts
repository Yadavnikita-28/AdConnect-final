import { makeStyles } from '@mui/styles'

export const useListingsStyles = makeStyles(() => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    background: 'radial-gradient(ellipse at top, #2a2a2a 0%, #151515 40%, #000000 100%)',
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
    color: '#fff',
    paddingTop: 32,
    paddingBottom: 32,
    paddingLeft: 32,
    paddingRight: 32,
    position: 'relative',
    zIndex: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    fontWeight: 800,
    marginBottom: 4,
    background: 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.5px',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.95rem',
  },
  addButton: {
    background: 'linear-gradient(135deg, #4a4a4a 0%, #3a3a3a 100%)',
    paddingLeft: 28,
    paddingRight: 28,
    paddingTop: 12,
    paddingBottom: 12,
    border: '1px solid rgba(255, 255, 255, 0.25)',
    fontWeight: 700,
    boxShadow: '0 4px 20px rgba(255, 255, 255, 0.1)',
    textTransform: 'none',
    '&:hover': {
      background: 'linear-gradient(135deg, #5a5a5a 0%, #4a4a4a 100%)',
      border: '1px solid rgba(255, 255, 255, 0.35)',
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 24px rgba(255, 255, 255, 0.15)',
    },
  },
}))

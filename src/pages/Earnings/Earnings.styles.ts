import { makeStyles } from '@mui/styles'

export const useEarningsStyles = makeStyles(() => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    position: 'relative',
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 240,
    minHeight: '100vh',
    paddingTop: 24,
    paddingBottom: 32,
    paddingLeft: 16,
    paddingRight: 16,
    position: 'relative',
    zIndex: 1,
  },
  container: {
    maxWidth: 1200,
  },
}))

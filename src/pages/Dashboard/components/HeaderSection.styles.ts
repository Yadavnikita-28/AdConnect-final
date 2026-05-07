import { makeStyles } from '@mui/styles'

export const useHeaderSectionStyles = makeStyles(() => ({
  root: {
    marginBottom: 24,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
  },
  welcome: {
    fontSize: '1.75rem',
    fontWeight: 500,
    color: 'rgba(255,255,255,0.85)',
  },
  userName: {
    fontWeight: 800,
    color: '#fff',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  lockButton: {
    minWidth: 0,
    paddingLeft: 8,
    paddingRight: 8,
    borderRadius: 999,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(0,0,0,0.2)',
    color: 'rgba(255,255,255,0.85)',
  },
  profileButton: {
    gap: 8,
    borderRadius: 999,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(0,0,0,0.2)',
    color: 'rgba(255,255,255,0.9)',
    textTransform: 'none',
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 7,
    paddingBottom: 7,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.18)',
  },
  profileName: {
    fontSize: 14,
    fontWeight: 700,
  },
}))

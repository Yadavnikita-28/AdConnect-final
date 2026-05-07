import { makeStyles } from '@mui/styles'

export const useStatsGridStyles = makeStyles(() => ({
  root: {
    marginBottom: 20,
  },
  card: {
    backdropFilter: 'blur(20px)',
    borderRadius: 24,
    height: '100%',
    overflow: 'hidden',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
  },
  cardContent: {
    padding: '20px 24px',
  },
  value: {
    fontWeight: 900,
    marginBottom: 6,
    fontSize: 36,
    lineHeight: 1.2,
  },
  label: {
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 0.3,
    lineHeight: 1.4,
  },
}))

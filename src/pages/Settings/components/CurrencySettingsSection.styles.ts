import { makeStyles } from '@mui/styles'

export const useCurrencySettingsSectionStyles = makeStyles(() => ({
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    background:
      'linear-gradient(135deg, rgba(50, 50, 50, 0.6) 0%, rgba(35, 35, 35, 0.7) 50%, rgba(20, 20, 20, 0.85) 100%)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: 12,
    boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    '&:last-child': {
      borderBottom: 'none',
    },
  },
  label: {
    fontSize: '0.95rem',
    fontWeight: 500,
  },
  labelWithIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  rightControls: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
}))

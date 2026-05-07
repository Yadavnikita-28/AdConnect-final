import { makeStyles } from '@mui/styles'

export const useLoginStyles = makeStyles(() => ({
  container: {
    width: 'min(440px, 100%)',
  },
  form: {
    marginTop: 24,
    display: 'grid',
    rowGap: 18,
    '@media (min-width: 600px)': {
      marginTop: 32,
      rowGap: 24,
    },
  },
}))

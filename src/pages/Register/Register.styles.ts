import { makeStyles } from '@mui/styles'

export const useRegisterStyles = makeStyles(() => ({
  container: {
    width: 'min(480px, 100%)',
  },
  form: {
    marginTop: 24,
    display: 'grid',
    rowGap: 16,
    '@media (min-width: 600px)': {
      marginTop: 32,
      rowGap: 20,
    },
  },
}))

import { makeStyles } from '@mui/styles'

export const useSearchBarStyles = makeStyles(() => ({
	root: {
		display: 'grid',
		gridTemplateColumns: '1fr',
		gap: 0,
		backgroundColor: '#ffffff',
		borderRadius: 16,
		overflow: 'hidden',
		boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
		width: '100%',
		maxWidth: 1000,
		marginLeft: 'auto',
		marginRight: 'auto',
		marginBottom: 24,
		'@media (min-width: 900px)': {
			gridTemplateColumns: '1.5fr 1fr 1fr auto',
		},
	},
}))

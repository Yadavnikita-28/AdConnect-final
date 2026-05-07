import { makeStyles } from '@mui/styles'

export const useCallToActionCardStyles = makeStyles(() => ({
	root: {
		borderRadius: 24,
		textAlign: 'center',
		position: 'relative',
		overflow: 'hidden',
		border: 'none',
		height: '100%',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
	},
	title: {
		marginBottom: 6,
		textShadow: '0 2px 4px rgba(0,0,0,0.3)',
		fontSize: '1.5rem',
	},
	subtitle: {
		opacity: 0.9,
		fontSize: '0.875rem',
	},
}))

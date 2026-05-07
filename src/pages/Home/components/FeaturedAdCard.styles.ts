import { makeStyles } from '@mui/styles'

export const useFeaturedAdCardStyles = makeStyles(() => ({
	root: {
		backgroundColor: '#0a0a0a',
		borderRadius: 20,
		border: '1px solid #222',
		transition: 'transform 0.2s, box-shadow 0.2s',
		cursor: 'pointer',
	},
	mediaWrapper: {
		position: 'relative',
		height: 180,
		overflow: 'hidden',
	},
	title: {
		fontWeight: 700,
		textAlign: 'center',
		fontSize: '1rem',
	},
}))

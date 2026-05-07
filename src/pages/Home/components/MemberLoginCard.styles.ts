import { makeStyles } from '@mui/styles'

export const useMemberLoginCardStyles = makeStyles(() => ({
	root: {
		backgroundColor: 'rgba(10, 10, 10, 0.9)',
		border: '1px solid rgba(255,255,255,0.1)',
		borderRadius: 24,
		boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
	},
	content: {
		padding: 20,
	},
}))

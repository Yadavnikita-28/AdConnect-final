import { makeStyles } from '@mui/styles'
import type { Theme } from '@mui/material/styles'

export const useHomeStyles = makeStyles((theme: Theme) => ({
	root: {
		width: '100%',
		minHeight: '100vh',
		// Preserve existing dark background, add soft light gradient for light mode
		backgroundColor: theme.palette.mode === 'dark' ? '#000' : '#f9fafb',
		color: theme.palette.text.primary,
	},
	heroSection: {
		position: 'relative',
		minHeight: '100vh',
		width: '100%',
	},
	heroOverlay: {
		position: 'absolute',
		inset: 0,
		background:
			theme.palette.mode === 'dark'
				? 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.9) 100%), radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.5) 100%)'
				: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(15,23,42,0.08) 35%, rgba(15,23,42,0.10) 75%, rgba(15,23,42,0.30) 100%), radial-gradient(circle at center, transparent 0%, rgba(148,163,184,0.25) 100%)',
		zIndex: 0,
	},
}))

import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		minHeight: '100vh',
		display: 'flex',
		alignItems: 'stretch',
		backgroundColor: theme.palette.background.default,
	},
	brandPanel: {
		flex: '1 1 46%',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		padding: theme.spacing(8, 8),
		color: '#fff',
		position: 'relative',
		overflow: 'hidden',
		backgroundColor: '#15215b',
		backgroundImage:
			'linear-gradient(165deg, rgba(19, 30, 91, 0.95) 0%, rgba(21, 33, 91, 0.88) 48%, rgba(0, 122, 57, 0.55) 100%)',
		[theme.breakpoints.down('md')]: {
			display: 'none',
		},
		'&::before': {
			content: '""',
			position: 'absolute',
			width: 280,
			height: 280,
			borderRadius: '50%',
			right: -80,
			top: -60,
			background: 'rgba(255, 255, 255, 0.06)',
		},
		'&::after': {
			content: '""',
			position: 'absolute',
			width: 220,
			height: 220,
			borderRadius: '50%',
			left: -70,
			bottom: -50,
			background: 'rgba(0, 147, 69, 0.18)',
		},
	},
	brandContent: {
		position: 'relative',
		zIndex: 1,
		maxWidth: 460,
	},
	brandEyebrow: {
		display: 'inline-block',
		fontSize: 12,
		fontWeight: 600,
		letterSpacing: '0.08em',
		textTransform: 'uppercase',
		padding: theme.spacing(0.75, 1.5),
		borderRadius: 999,
		backgroundColor: 'rgba(255, 255, 255, 0.12)',
		marginBottom: theme.spacing(3),
	},
	brandTitle: {
		fontSize: 32,
		fontWeight: 600,
		lineHeight: 1.3,
		marginBottom: theme.spacing(2.5),
	},
	brandSubtitle: {
		fontSize: 16,
		fontWeight: 400,
		lineHeight: 1.7,
		opacity: 0.92,
	},
	formPanel: {
		flex: '1 1 54%',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		padding: theme.spacing(4),
		backgroundColor: '#f7f8fb',
	},
	formCard: {
		width: '100%',
		maxWidth: 440,
		padding: theme.spacing(5, 4.5),
		borderRadius: 14,
		backgroundColor: '#fff',
		border: '1px solid #e3e8ef',
		boxShadow: '0 18px 40px rgba(19, 30, 91, 0.10)',
	},
	logoMark: {
		width: 48,
		height: 48,
		borderRadius: 12,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'rgba(0, 147, 69, 0.12)',
		color: theme.palette.primary.main,
		fontWeight: 700,
		fontSize: 18,
		marginBottom: theme.spacing(3),
	},
	title: {
		fontSize: 28,
		fontWeight: 600,
		color: '#2a2a2a',
		marginBottom: 8,
	},
	subtitle: {
		color: '#4e4e4e',
		fontSize: 14,
		fontWeight: 400,
		lineHeight: 1.5,
		marginBottom: 40,
	},
	// Keep fields in a column with clear gaps (ICM-style field spacing).
	fields: {
		display: 'flex',
		flexDirection: 'column',
		gap: 8,
		marginBottom: 8,
	},
	field: {
		width: '100%',
		'& .MuiOutlinedInput-root': {
			minHeight: 52,
		},
		// Reserve helper-text height so spacing stays steady with/without errors.
		'& .MuiFormHelperText-root': {
			minHeight: 20,
			marginLeft: 2,
		},
	},
	submit: {
		marginTop: 20,
		minHeight: 46,
		boxShadow: '0 8px 18px rgba(0, 147, 69, 0.28)',
		'&:hover': {
			boxShadow: '0 10px 22px rgba(0, 147, 69, 0.34)',
		},
	},
	error: {
		marginBottom: theme.spacing(2),
	},
}));

export default style;

import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		minHeight: '100vh',
		display: 'flex',
		alignItems: 'stretch',
		backgroundColor: '#e8f5ee',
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
		backgroundColor: '#0f1a4d',
		backgroundImage:
			'radial-gradient(circle at 18% 22%, rgba(0, 180, 90, 0.35) 0%, transparent 42%), radial-gradient(circle at 88% 78%, rgba(83, 94, 170, 0.45) 0%, transparent 46%), linear-gradient(155deg, #131e5b 0%, #15215b 42%, #0a6b38 100%)',
		[theme.breakpoints.down('md')]: {
			display: 'none',
		},
		'&::before': {
			content: '""',
			position: 'absolute',
			width: 320,
			height: 320,
			borderRadius: '50%',
			right: -90,
			top: -70,
			background: 'rgba(255, 255, 255, 0.08)',
			border: '1px solid rgba(255, 255, 255, 0.12)',
		},
		'&::after': {
			content: '""',
			position: 'absolute',
			width: 240,
			height: 240,
			borderRadius: '50%',
			left: -80,
			bottom: -60,
			background: 'rgba(0, 147, 69, 0.28)',
			border: '1px solid rgba(4, 176, 84, 0.35)',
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
		color: '#d8ffe8',
		backgroundColor: 'rgba(0, 147, 69, 0.35)',
		border: '1px solid rgba(160, 240, 190, 0.35)',
		marginBottom: theme.spacing(3),
	},
	brandTitle: {
		fontSize: 32,
		fontWeight: 600,
		lineHeight: 1.3,
		marginBottom: theme.spacing(2.5),
		color: '#ffffff',
	},
	brandSubtitle: {
		fontSize: 16,
		fontWeight: 400,
		lineHeight: 1.7,
		color: 'rgba(220, 235, 255, 0.92)',
	},
	formPanel: {
		flex: '1 1 54%',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		padding: theme.spacing(4),
		backgroundImage:
			'radial-gradient(circle at 85% 12%, rgba(0, 147, 69, 0.12) 0%, transparent 28%), radial-gradient(circle at 10% 88%, rgba(19, 30, 91, 0.10) 0%, transparent 32%), linear-gradient(180deg, #f3f7fb 0%, #eaf6ef 100%)',
	},
	formCard: {
		width: '100%',
		maxWidth: 440,
		padding: theme.spacing(5, 4.5),
		borderRadius: 14,
		backgroundColor: '#fff',
		border: '1px solid rgba(0, 147, 69, 0.18)',
		boxShadow: '0 18px 40px rgba(19, 30, 91, 0.12)',
		position: 'relative',
		overflow: 'hidden',
		'&::before': {
			content: '""',
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			height: 5,
			background: 'linear-gradient(90deg, #009345 0%, #04b054 45%, #131e5b 100%)',
		},
	},
	logoMark: {
		width: 48,
		height: 48,
		borderRadius: 12,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		background: 'linear-gradient(145deg, rgba(0, 147, 69, 0.18) 0%, rgba(19, 30, 91, 0.12) 100%)',
		color: '#009345',
		border: '1px solid rgba(0, 147, 69, 0.25)',
		fontWeight: 700,
		fontSize: 18,
		marginBottom: theme.spacing(3),
	},
	title: {
		fontSize: 28,
		fontWeight: 600,
		color: '#131e5b',
		marginBottom: 8,
	},
	subtitle: {
		color: '#4e4e4e',
		fontSize: 14,
		fontWeight: 400,
		lineHeight: 1.5,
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
			backgroundColor: '#f8fbf9',
			'&:hover .MuiOutlinedInput-notchedOutline': {
				borderColor: '#009345',
			},
			'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
				borderColor: '#009345',
				borderWidth: 2,
			},
		},
		'& .MuiInputLabel-root.Mui-focused': {
			color: '#009345',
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
		background: 'linear-gradient(90deg, #009345 0%, #04b054 100%)',
		boxShadow: '0 8px 18px rgba(0, 147, 69, 0.32)',
		'&:hover': {
			background: 'linear-gradient(90deg, #007a39 0%, #009345 100%)',
			boxShadow: '0 10px 22px rgba(0, 147, 69, 0.4)',
		},
	},
}));

export default style;

import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	pageShell: {
		minHeight: '100vh',
		backgroundImage:
			'radial-gradient(circle at 90% 0%, rgba(0, 147, 69, 0.10) 0%, transparent 34%), radial-gradient(circle at 8% 100%, rgba(19, 30, 91, 0.08) 0%, transparent 36%), linear-gradient(180deg, #f3f7fb 0%, #eaf6ef 100%)',
	},
	root: {
		maxWidth: 1120,
		margin: '0 auto',
		padding: theme.spacing(3),
	},
	topBar: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
		gap: theme.spacing(2),
		marginBottom: theme.spacing(3),
		padding: theme.spacing(2.5, 3),
		borderRadius: 14,
		backgroundColor: 'rgba(255, 255, 255, 0.88)',
		border: '1px solid rgba(0, 147, 69, 0.16)',
		boxShadow: '0 10px 28px rgba(19, 30, 91, 0.08)',
		position: 'relative',
		overflow: 'hidden',
		'&::before': {
			content: '""',
			position: 'absolute',
			left: 0,
			top: 0,
			bottom: 0,
			width: 5,
			background: 'linear-gradient(180deg, #009345 0%, #131e5b 100%)',
		},
	},
	title: {
		marginBottom: theme.spacing(0.5),
		color: '#131e5b',
		fontWeight: 700,
	},
	subtitle: {
		color: '#4e6a5a',
	},
	logoutButton: {
		borderColor: '#131e5b',
		color: '#131e5b',
		'&:hover': {
			borderColor: '#009345',
			backgroundColor: 'rgba(0, 147, 69, 0.08)',
			color: '#009345',
		},
	},
	resultsCard: {
		padding: theme.spacing(2.5),
		marginTop: theme.spacing(2),
		border: '1px solid rgba(0, 147, 69, 0.16)',
		boxShadow: '0 12px 30px rgba(19, 30, 91, 0.08)',
		borderRadius: 14,
		backgroundColor: '#fff',
		position: 'relative',
		overflow: 'hidden',
		'&::before': {
			content: '""',
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			height: 4,
			background: 'linear-gradient(90deg, #009345 0%, #04b054 45%, #131e5b 100%)',
		},
	},
	resultsHeader: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: theme.spacing(2),
		'& .MuiTypography-h6': {
			color: '#131e5b',
			fontWeight: 700,
		},
	},
	countBadge: {
		display: 'inline-flex',
		alignItems: 'center',
		padding: theme.spacing(0.5, 1.25),
		borderRadius: 999,
		backgroundColor: 'rgba(0, 147, 69, 0.12)',
		color: '#007a39',
		fontWeight: 600,
		fontSize: 13,
	},
	emptyState: {
		padding: theme.spacing(4, 2),
		textAlign: 'center',
		color: '#4e6a5a',
		backgroundColor: 'rgba(0, 147, 69, 0.04)',
		borderRadius: 12,
		border: '1px dashed rgba(0, 147, 69, 0.28)',
	},
}));

export default style;

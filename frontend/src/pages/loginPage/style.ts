import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		minHeight: '100vh',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		padding: theme.spacing(3),
		background: `linear-gradient(160deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 42%, #90caf9 100%)`,
	},
	card: {
		width: '100%',
		maxWidth: 420,
		padding: theme.spacing(4),
		borderRadius: 16,
		boxShadow: '0 16px 40px rgba(13, 71, 161, 0.25)',
	},
	title: {
		marginBottom: theme.spacing(0.5),
		color: theme.palette.text.primary,
	},
	subtitle: {
		marginBottom: theme.spacing(3),
		color: theme.palette.text.secondary,
	},
	field: {
		marginBottom: theme.spacing(2),
	},
	submit: {
		marginTop: theme.spacing(1),
	},
	error: {
		marginBottom: theme.spacing(2),
	},
}));

export default style;

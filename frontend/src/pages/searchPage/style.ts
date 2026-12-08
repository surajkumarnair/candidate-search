import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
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
	},
	title: {
		marginBottom: theme.spacing(0.5),
	},
	subtitle: {
		color: theme.palette.text.secondary,
	},
	resultsCard: {
		padding: theme.spacing(2.5),
		marginTop: theme.spacing(2),
		border: `1px solid ${theme.palette.divider}`,
		boxShadow: '0 3px 8px rgba(0, 0, 0, 0.08)',
	},
	resultsHeader: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: theme.spacing(2),
	},
	emptyState: {
		padding: theme.spacing(4, 2),
		textAlign: 'center',
		color: theme.palette.text.secondary,
	},
	loadingRow: {
		display: 'flex',
		alignItems: 'center',
		gap: theme.spacing(1.5),
		padding: theme.spacing(3, 1),
		color: theme.palette.text.secondary,
	},
	error: {
		marginBottom: theme.spacing(2),
	},
}));

export default style;

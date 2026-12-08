import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		padding: theme.spacing(2.5),
		border: `1px solid ${theme.palette.divider}`,
		boxShadow: '0 3px 8px rgba(0, 0, 0, 0.08)',
		marginBottom: theme.spacing(2),
	},
	title: {
		marginBottom: theme.spacing(2),
	},
	field: {
		marginBottom: theme.spacing(0.5),
	},
	educationBox: {
		marginTop: theme.spacing(1),
		marginBottom: theme.spacing(2),
		padding: theme.spacing(1.5, 2),
		border: `1px solid ${theme.palette.divider}`,
		borderRadius: theme.shape.borderRadius,
		backgroundColor: theme.palette.grey[50],
	},
	educationTitle: {
		marginBottom: theme.spacing(1),
		fontWeight: 600,
	},
	actions: {
		display: 'flex',
		gap: theme.spacing(1.5),
		marginTop: theme.spacing(1),
	},
}));

export default style;

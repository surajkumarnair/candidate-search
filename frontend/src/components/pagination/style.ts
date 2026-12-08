import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: theme.spacing(2),
		marginTop: theme.spacing(2.5),
		flexWrap: 'wrap',
		paddingTop: theme.spacing(2),
		borderTop: '1px solid rgba(0, 147, 69, 0.14)',
	},
	meta: {
		color: '#4e6a5a',
		fontWeight: 500,
	},
	actions: {
		display: 'flex',
		gap: theme.spacing(1),
	},
	pageButton: {
		borderColor: 'rgba(0, 147, 69, 0.45)',
		color: '#009345',
		'&:hover': {
			borderColor: '#009345',
			backgroundColor: 'rgba(0, 147, 69, 0.10)',
		},
		'&.Mui-disabled': {
			borderColor: 'rgba(0, 0, 0, 0.12)',
		},
	},
}));

export default style;

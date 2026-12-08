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
	},
	meta: {
		color: theme.palette.text.secondary,
	},
	actions: {
		display: 'flex',
		gap: theme.spacing(1),
	},
}));

export default style;

import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	tableHead: {
		backgroundColor: theme.palette.grey[50],
	},
	headerCell: {
		fontWeight: 700,
		color: theme.palette.text.secondary,
		whiteSpace: 'nowrap',
	},
	bodyCell: {
		whiteSpace: 'nowrap',
	},
	chip: {
		fontWeight: 600,
	},
}));

export default style;

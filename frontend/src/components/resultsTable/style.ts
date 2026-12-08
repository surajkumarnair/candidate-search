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
	headerCellActive: {
		color: theme.palette.primary.main,
		backgroundColor: 'rgba(0, 147, 69, 0.06)',
	},
	sortLabel: {
		fontWeight: 700,
		color: 'inherit',
		'&.Mui-active': {
			color: theme.palette.primary.main,
			fontWeight: 700,
		},
		'& .MuiTableSortLabel-icon': {
			opacity: 0.35,
			color: 'inherit',
		},
		'&.Mui-active .MuiTableSortLabel-icon': {
			opacity: 1,
			color: theme.palette.primary.main,
		},
		'&:hover': {
			color: theme.palette.primary.main,
		},
	},
	visuallyHidden: {
		border: 0,
		clip: 'rect(0 0 0 0)',
		height: 1,
		margin: -1,
		overflow: 'hidden',
		padding: 0,
		position: 'absolute',
		top: 20,
		width: 1,
	},
	bodyCell: {
		whiteSpace: 'nowrap',
	},
	chip: {
		fontWeight: 600,
	},
}));

export default style;

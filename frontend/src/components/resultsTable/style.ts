import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((_theme: Theme) => ({
	tableHead: {
		background: 'linear-gradient(90deg, rgba(19, 30, 91, 0.06) 0%, rgba(0, 147, 69, 0.08) 100%)',
	},
	headerCell: {
		fontWeight: 700,
		color: '#131e5b',
		whiteSpace: 'nowrap',
		transition: 'background-color 0.2s ease, color 0.2s ease',
	},
	headerCellActive: {
		color: '#009345',
		backgroundColor: 'rgba(0, 147, 69, 0.14)',
	},
	sortLabel: {
		fontWeight: 700,
		color: 'inherit',
		'&.Mui-active': {
			color: '#009345',
			fontWeight: 700,
		},
		'& .MuiTableSortLabel-icon': {
			opacity: 0.35,
			color: 'inherit',
		},
		'&.Mui-active .MuiTableSortLabel-icon': {
			opacity: 1,
			color: '#009345',
		},
		'&:hover': {
			color: '#009345',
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
	bodyRow: {
		transition: 'background-color 0.15s ease, box-shadow 0.15s ease',
		cursor: 'default',
		'&:hover': {
			backgroundColor: 'rgba(0, 147, 69, 0.07) !important',
			boxShadow: 'inset 3px 0 0 #009345',
		},
	},
	bodyCell: {
		whiteSpace: 'nowrap',
	},
	nameCell: {
		fontWeight: 600,
		color: '#131e5b',
	},
	chip: {
		fontWeight: 600,
		borderColor: 'rgba(0, 147, 69, 0.45)',
		color: '#007a39',
		backgroundColor: 'rgba(0, 147, 69, 0.06)',
		transition: 'background-color 0.15s ease, transform 0.15s ease',
		'&:hover': {
			backgroundColor: 'rgba(0, 147, 69, 0.16)',
			transform: 'translateY(-1px)',
		},
	},
}));

export default style;

import { makeStyles } from '@mui/styles';
import type { Theme } from '@mui/material/styles';

const style = makeStyles((theme: Theme) => ({
	root: {
		padding: theme.spacing(2.5),
		border: '1px solid rgba(19, 30, 91, 0.12)',
		boxShadow: '0 12px 30px rgba(19, 30, 91, 0.08)',
		marginBottom: theme.spacing(2),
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
			background: 'linear-gradient(90deg, #131e5b 0%, #009345 100%)',
		},
	},
	title: {
		marginBottom: theme.spacing(2),
		color: '#131e5b',
		fontWeight: 700,
	},
	field: {
		marginBottom: theme.spacing(0.5),
		'& .MuiOutlinedInput-root': {
			backgroundColor: '#f8fbf9',
			transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
			'&:hover .MuiOutlinedInput-notchedOutline': {
				borderColor: '#009345',
			},
			'&.Mui-focused': {
				backgroundColor: '#fff',
				boxShadow: '0 0 0 3px rgba(0, 147, 69, 0.12)',
			},
			'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
				borderColor: '#009345',
			},
		},
		'& .MuiInputLabel-root.Mui-focused': {
			color: '#009345',
		},
	},
	educationBox: {
		marginTop: theme.spacing(1),
		marginBottom: theme.spacing(2),
		padding: theme.spacing(1.5, 2),
		border: '1px solid rgba(0, 147, 69, 0.18)',
		borderRadius: theme.shape.borderRadius,
		backgroundColor: 'rgba(0, 147, 69, 0.04)',
	},
	educationTitle: {
		marginBottom: theme.spacing(1),
		fontWeight: 600,
		color: '#131e5b',
	},
	educationOption: {
		marginRight: theme.spacing(1.5),
		borderRadius: 8,
		paddingRight: theme.spacing(1),
		transition: 'background-color 0.2s ease',
		'&:hover': {
			backgroundColor: 'rgba(0, 147, 69, 0.08)',
		},
		'& .Mui-checked': {
			color: '#009345',
		},
	},
	educationOptionSelected: {
		backgroundColor: 'rgba(0, 147, 69, 0.12)',
		'& .MuiFormControlLabel-label': {
			color: '#007a39',
			fontWeight: 600,
		},
	},
	actions: {
		display: 'flex',
		gap: theme.spacing(1.5),
		marginTop: theme.spacing(1),
	},
	searchButton: {
		background: 'linear-gradient(90deg, #009345 0%, #04b054 100%)',
		boxShadow: '0 8px 18px rgba(0, 147, 69, 0.28)',
		'&:hover': {
			background: 'linear-gradient(90deg, #007a39 0%, #009345 100%)',
			boxShadow: '0 10px 22px rgba(0, 147, 69, 0.36)',
		},
	},
	resetButton: {
		borderColor: '#131e5b',
		color: '#131e5b',
		'&:hover': {
			borderColor: '#009345',
			backgroundColor: 'rgba(0, 147, 69, 0.08)',
			color: '#009345',
		},
	},
}));

export default style;

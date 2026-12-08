import { createTheme } from '@mui/material/styles';

// Colors lean toward ICM login (navy + green primary action).
const theme = createTheme({
	palette: {
		mode: 'light',
		primary: {
			main: '#009345',
			dark: '#007a39',
			light: '#04b054',
			contrastText: '#ffffff',
		},
		secondary: {
			main: '#131e5b',
			dark: '#0c1440',
			light: '#535eaa',
		},
		error: {
			main: '#d32f2f',
			dark: '#b71c1c',
			light: '#ef5350',
			contrastText: '#ffffff',
		},
		background: {
			default: '#eef1f6',
			paper: '#ffffff',
		},
		text: {
			primary: '#2a2a2a',
			secondary: '#4e4e4e',
		},
		divider: '#bbc6d2',
	},
	typography: {
		fontFamily: 'Poppins, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
		h4: {
			fontWeight: 600,
		},
		h5: {
			fontWeight: 600,
		},
		h6: {
			fontWeight: 600,
		},
		button: {
			textTransform: 'none',
			fontWeight: 600,
		},
	},
	shape: {
		borderRadius: 10,
	},
	components: {
		MuiButton: {
			styleOverrides: {
				containedPrimary: {
					backgroundColor: '#009345',
					'&:hover': {
						backgroundColor: '#04b054',
					},
				},
			},
		},
		MuiOutlinedInput: {
			styleOverrides: {
				root: {
					backgroundColor: '#fff',
					'& .MuiOutlinedInput-notchedOutline': {
						borderColor: '#bbc6d2',
					},
					'&:hover .MuiOutlinedInput-notchedOutline': {
						borderColor: '#598fcc',
					},
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
						borderColor: '#131e5b',
					},
				},
			},
		},
	},
});

export default theme;

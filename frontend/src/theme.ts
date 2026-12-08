import { createTheme } from '@mui/material/styles';

// Small theme so makeStyles and MUI components share the same colors.
const theme = createTheme({
	palette: {
		mode: 'light',
		primary: {
			main: '#1565c0',
			dark: '#0d47a1',
			light: '#42a5f5',
		},
		secondary: {
			main: '#455a64',
		},
		background: {
			default: '#f4f6f8',
			paper: '#ffffff',
		},
		text: {
			primary: '#1a2332',
			secondary: '#5f6b7a',
		},
		divider: '#e3e8ef',
	},
	typography: {
		fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
		h4: {
			fontWeight: 700,
		},
		h5: {
			fontWeight: 700,
		},
		h6: {
			fontWeight: 600,
		},
	},
	shape: {
		borderRadius: 10,
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: 'none',
					fontWeight: 600,
				},
			},
		},
		MuiPaper: {
			styleOverrides: {
				rounded: {
					borderRadius: 12,
				},
			},
		},
	},
});

export default theme;

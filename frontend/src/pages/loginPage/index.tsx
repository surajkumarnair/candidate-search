import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material';
import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApiError } from '../../api/client';
import { useAuth } from '../../auth/AuthContext';
import style from './style';

const LoginPage = () => {
	const classes = style();
	const { isAuthenticated, login } = useAuth();
	const navigate = useNavigate();

	const [email, setEmail] = useState('anjali@example.com');
	const [password, setPassword] = useState('Password@123');
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	if (isAuthenticated) {
		return <Navigate to="/search" replace />;
	}

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault();
		setError('');
		setIsSubmitting(true);

		try {
			await login(email.trim(), password);
			navigate('/search', { replace: true });
		} catch (err) {
			if (err instanceof ApiError) {
				setError(err.message);
			} else {
				setError('Unable to sign in. Check that the API is running.');
			}
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<Box className={classes.root}>
			<Paper className={classes.card} component="form" onSubmit={handleSubmit} elevation={0}>
				<Typography variant="h4" className={classes.title}>
					Candidate Search
				</Typography>
				<Typography variant="body2" className={classes.subtitle}>
					Sign in to search candidate profiles.
				</Typography>

				<TextField
					className={classes.field}
					label="Email"
					type="email"
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					required
					fullWidth
					autoComplete="username"
				/>

				<TextField
					className={classes.field}
					label="Password"
					type="password"
					value={password}
					onChange={(event) => setPassword(event.target.value)}
					required
					fullWidth
					autoComplete="current-password"
				/>

				{error ? (
					<Alert severity="error" className={classes.error}>
						{error}
					</Alert>
				) : null}

				<Button
					className={classes.submit}
					type="submit"
					variant="contained"
					color="primary"
					fullWidth
					size="large"
					disabled={isSubmitting}
				>
					{isSubmitting ? 'Signing in…' : 'Login'}
				</Button>
			</Paper>
		</Box>
	);
};

export default LoginPage;

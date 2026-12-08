import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApiError } from '../../api/client';
import { useAuth } from '../../auth/AuthContext';
import { loginDefaultValues, loginSchema, type LoginFormValues } from './formHelper';
import style from './style';

const LoginPage = () => {
	const classes = style();
	const { isAuthenticated, login } = useAuth();
	const navigate = useNavigate();
	const [apiError, setApiError] = useState('');

	const {
		control,
		handleSubmit,
		formState: { isSubmitting },
	} = useForm<LoginFormValues>({
		resolver: yupResolver(loginSchema),
		defaultValues: loginDefaultValues,
		mode: 'onBlur',
	});

	if (isAuthenticated) {
		return <Navigate to="/search" replace />;
	}

	const onSubmit = async (values: LoginFormValues) => {
		setApiError('');

		try {
			await login(values.email.trim(), values.password);
			navigate('/search', { replace: true });
		} catch (err) {
			if (err instanceof ApiError) {
				setApiError(err.message || 'Unable to sign in.');
				return;
			}

			setApiError('Unable to sign in. Check that the API is running.');
		}
	};

	return (
		<Box className={classes.root}>
			<Box className={classes.brandPanel}>
				<Box className={classes.brandContent}>
					<Typography className={classes.brandEyebrow}>Candidate Search</Typography>
					<Typography className={classes.brandTitle}>
						Find the right candidates with clear filters and fast search.
					</Typography>
					<Typography className={classes.brandSubtitle}>
						Browse profiles by age, education, location, and activity — with results powered by the Candidate
						Search API.
					</Typography>
				</Box>
			</Box>

			<Box className={classes.formPanel}>
				<Box className={classes.formCard} component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
					<Box className={classes.logoMark}>CS</Box>
					<Typography className={classes.title}>Welcome back</Typography>
					<Typography className={classes.subtitle}>
						Sign in with your email and password to continue.
					</Typography>

					<Box className={classes.fields}>
						<Controller
							name="email"
							control={control}
							render={({ field, fieldState: { error } }) => (
								<TextField
									{...field}
									className={classes.field}
									label="Email"
									type="email"
									fullWidth
									autoComplete="username"
									error={Boolean(error)}
									helperText={error?.message ?? ' '}
								/>
							)}
						/>

						<Controller
							name="password"
							control={control}
							render={({ field, fieldState: { error } }) => (
								<TextField
									{...field}
									className={classes.field}
									label="Password"
									type="password"
									fullWidth
									autoComplete="current-password"
									error={Boolean(error)}
									helperText={error?.message ?? ' '}
								/>
							)}
						/>
					</Box>

					{apiError ? (
						<Alert severity="error" className={classes.error}>
							{apiError}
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
				</Box>
			</Box>
		</Box>
	);
};

export default LoginPage;

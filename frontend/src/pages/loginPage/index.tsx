import { Box, Button, TextField, Typography } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApiError } from '../../api/client';
import { useAuth } from '../../auth/AuthContext';
import { useToast } from '../../context/toastContext';
import { loginDefaultValues, loginSchema, type LoginFormValues } from './formHelper';
import style from './style';

const fieldSx = {
	'& .MuiOutlinedInput-root': { backgroundColor: '#f8fbf9' },
	'& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
		borderColor: '#009345',
	},
	'& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
		borderColor: '#009345',
	},
	'& .MuiInputLabel-root.Mui-focused': { color: '#009345' },
};

const LoginPage = () => {
	const classes = style();
	const { isAuthenticated, login } = useAuth();
	const { showToaster } = useToast();
	const navigate = useNavigate();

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
		try {
			await login(values.email.trim(), values.password);
			showToaster('Signed in successfully.', 'success');
			navigate('/search', { replace: true });
		} catch (err) {
			if (err instanceof ApiError) {
				showToaster(err.message || 'Unable to sign in.', 'error');
				return;
			}

			showToaster('Unable to sign in. Check that the API is running.', 'error');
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
					<Typography className={classes.title}>Welcome</Typography>
					<Typography className={classes.subtitle}>
						Sign in with your email and password to continue.
					</Typography>

					<Box className={classes.fields} sx={{ mt: 4 }}>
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
									sx={fieldSx}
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
									sx={fieldSx}
								/>
							)}
						/>
					</Box>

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

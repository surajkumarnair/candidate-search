import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApiError } from '../api/client';
import { useAuth } from '../auth/AuthContext';

export function LoginPage() {
	const { isAuthenticated, login } = useAuth();
	const navigate = useNavigate();

	const [email, setEmail] = useState('anjali@example.com');
	const [password, setPassword] = useState('Password@123');
	const [error, setError] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);

	if (isAuthenticated) {
		return <Navigate to="/search" replace />;
	}

	async function handleSubmit(event: FormEvent) {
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
	}

	return (
		<div className="page page-centered">
			<form className="card login-card" onSubmit={handleSubmit}>
				<h1>Candidate Search</h1>
				<p className="muted">Sign in to search candidate profiles.</p>

				<label>
					Email
					<input
						type="email"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						required
						autoComplete="username"
					/>
				</label>

				<label>
					Password
					<input
						type="password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						required
						autoComplete="current-password"
					/>
				</label>

				{error ? <p className="error">{error}</p> : null}

				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? 'Signing in…' : 'Login'}
				</button>
			</form>
		</div>
	);
}

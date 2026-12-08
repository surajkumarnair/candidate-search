import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { ToastProvider } from './context/toastContext';
import LoginPage from './pages/loginPage';
import SearchPage from './pages/searchPage';

const App = () => {
	return (
		<AuthProvider>
			<ToastProvider>
				<Routes>
					<Route path="/login" element={<LoginPage />} />
					<Route
						path="/search"
						element={
							<ProtectedRoute>
								<SearchPage />
							</ProtectedRoute>
						}
					/>
					<Route path="/" element={<Navigate to="/search" replace />} />
					<Route path="*" element={<Navigate to="/search" replace />} />
				</Routes>
			</ToastProvider>
		</AuthProvider>
	);
};

export default App;

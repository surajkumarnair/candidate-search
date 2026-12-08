import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { login as loginRequest } from '../api/authApi';
import { clearToken, getToken, setToken } from './tokenStorage';

type AuthContextValue = {
	isAuthenticated: boolean;
	login: (email: string, password: string) => Promise<void>;
	logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [token, setTokenState] = useState<string | null>(() => getToken());

	const value = useMemo<AuthContextValue>(
		() => ({
			isAuthenticated: Boolean(token),
			async login(email: string, password: string) {
				const response = await loginRequest({ email, password });
				setToken(response.token);
				setTokenState(response.token);
			},
			logout() {
				clearToken();
				setTokenState(null);
			},
		}),
		[token],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
	const context = useContext(AuthContext);

	if (!context) {
		throw new Error('useAuth must be used inside AuthProvider.');
	}

	return context;
}

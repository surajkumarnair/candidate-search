import { clearToken, getToken } from '../auth/tokenStorage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:5130';

export class ApiError extends Error {
	status: number;

	constructor(message: string, status: number) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
	}
}

type RequestOptions = {
	method?: string;
	body?: unknown;
	auth?: boolean;
	signal?: AbortSignal;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
	const headers: Record<string, string> = {
		Accept: 'application/json',
	};

	if (options.body !== undefined) {
		headers['Content-Type'] = 'application/json';
	}

	if (options.auth !== false) {
		const token = getToken();
		if (token) {
			headers.Authorization = `Bearer ${token}`;
		}
	}

	const response = await fetch(`${API_BASE_URL}${path}`, {
		method: options.method ?? 'GET',
		headers,
		body: options.body === undefined ? undefined : JSON.stringify(options.body),
		signal: options.signal,
	});

	if (response.status === 401) {
		clearToken();
		if (window.location.pathname !== '/login') {
			window.location.assign('/login');
		}
		throw new ApiError('Your session has expired. Please sign in again.', 401);
	}

	if (!response.ok) {
		const message = await readErrorMessage(response);
		throw new ApiError(message, response.status);
	}

	if (response.status === 204) {
		return undefined as T;
	}

	return (await response.json()) as T;
}

async function readErrorMessage(response: Response): Promise<string> {
	try {
		const data = (await response.json()) as {
			detail?: string;
			title?: string;
			errors?: Record<string, string[]>;
		};

		if (data.errors) {
			const firstFieldErrors = Object.values(data.errors)[0];
			if (firstFieldErrors?.length) {
				return firstFieldErrors[0];
			}
		}

		if (data.detail) {
			return data.detail;
		}

		if (data.title) {
			return data.title;
		}
	} catch {
		// Fall through to status text.
	}

	return response.statusText || 'Something went wrong.';
}

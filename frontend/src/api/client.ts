import { clearToken, getToken } from '../auth/tokenStorage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:5130';

export class ApiError extends Error {
	status: number;
	fieldErrors?: Record<string, string[]>;

	constructor(message: string, status: number, fieldErrors?: Record<string, string[]>) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
		this.fieldErrors = fieldErrors;
	}
}

type RequestOptions = {
	method?: string;
	body?: unknown;
	auth?: boolean;
	signal?: AbortSignal;
};

type ErrorPayload = {
	message: string;
	fieldErrors?: Record<string, string[]>;
};

export function isAbortError(error: unknown): boolean {
	return (
		(error instanceof DOMException && error.name === 'AbortError') ||
		(error instanceof Error && error.name === 'AbortError')
	);
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
	const headers: Record<string, string> = {
		Accept: 'application/json',
	};

	if (options.body !== undefined) {
		headers['Content-Type'] = 'application/json';
	}

	const requiresAuth = options.auth !== false;

	if (requiresAuth) {
		const token = getToken();
		if (token) {
			headers.Authorization = `Bearer ${token}`;
		}
	}

	let response: Response;

	try {
		response = await fetch(`${API_BASE_URL}${path}`, {
			method: options.method ?? 'GET',
			headers,
			body: options.body === undefined ? undefined : JSON.stringify(options.body),
			signal: options.signal,
		});
	} catch (error) {
		if (isAbortError(error)) {
			throw error;
		}

		throw new ApiError('Unable to reach the server. Check that the API is running.', 0);
	}

	// Only treat 401 as session expiry for authenticated API calls.
	// Login/register 401s must surface the server message (e.g. invalid credentials).
	if (response.status === 401 && requiresAuth) {
		clearToken();
		if (window.location.pathname !== '/login') {
			window.location.assign('/login');
		}
		throw new ApiError('Your session has expired. Please sign in again.', 401);
	}

	if (!response.ok) {
		const { message, fieldErrors } = await readErrorPayload(response);
		throw new ApiError(message, response.status, fieldErrors);
	}

	return (await response.json()) as T;
}

async function readErrorPayload(response: Response): Promise<ErrorPayload> {
	try {
		const data = (await response.json()) as {
			detail?: string;
			title?: string;
			errors?: Record<string, string[]>;
		};

		if (data.errors && Object.keys(data.errors).length > 0) {
			const firstFieldErrors = Object.values(data.errors).find((messages) => messages?.length);
			if (firstFieldErrors?.length) {
				return {
					message: formatErrorMessage(firstFieldErrors[0]),
					fieldErrors: data.errors,
				};
			}
		}

		if (data.detail) {
			return { message: formatErrorMessage(data.detail), fieldErrors: data.errors };
		}

		if (data.title) {
			return { message: formatErrorMessage(data.title), fieldErrors: data.errors };
		}
	} catch {
		// Fall through to status-based defaults.
	}

	return { message: getFallbackMessage(response.status) };
}

/** Sentence-case API messages for toast/UI display (e.g. minAge → Min age). */
function formatErrorMessage(message: string): string {
	const trimmed = message.trim();
	if (!trimmed) {
		return trimmed;
	}

	const withSpacedFields = trimmed
		.replace(/\bminAge\b/g, 'min age')
		.replace(/\bmaxAge\b/g, 'max age')
		.replace(/\bpageSize\b/g, 'page size')
		.replace(/\bcreatedFrom\b/g, 'created from')
		.replace(/\bcreatedTo\b/g, 'created to')
		.replace(/\blastLoginFrom\b/g, 'last login from')
		.replace(/\blastLoginTo\b/g, 'last login to')
		.replace(/\bsortOrder\b/g, 'sort order')
		.replace(/\bsortBy\b/g, 'sort by');

	return withSpacedFields.charAt(0).toUpperCase() + withSpacedFields.slice(1);
}

function getFallbackMessage(status: number): string {
	switch (status) {
		case 400:
			return 'The request is invalid.';
		case 401:
			return 'Invalid email or password.';
		case 403:
			return 'You do not have permission to do that.';
		case 404:
			return 'The requested resource was not found.';
		case 409:
			return 'This action conflicts with existing data.';
		case 500:
		case 502:
		case 503:
			return 'Something went wrong on the server. Please try again.';
		default:
			return 'Something went wrong. Please try again.';
	}
}

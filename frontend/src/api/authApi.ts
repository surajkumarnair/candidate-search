import type { LoginRequest, LoginResponse } from '../types/api';
import { apiRequest } from './client';

export function login(request: LoginRequest): Promise<LoginResponse> {
	return apiRequest<LoginResponse>('/api/auth/login', {
		method: 'POST',
		body: request,
		auth: false,
	});
}

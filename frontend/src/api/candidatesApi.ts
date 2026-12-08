import type { CandidateSearchResponse, SearchFilters } from '../types/api';
import { apiRequest } from './client';

export function searchCandidates(
	filters: SearchFilters,
	signal?: AbortSignal,
): Promise<CandidateSearchResponse> {
	const params = new URLSearchParams();

	params.set('page', String(filters.page));
	params.set('pageSize', String(filters.pageSize));

	if (filters.minAge.trim()) {
		params.set('minAge', filters.minAge.trim());
	}

	if (filters.maxAge.trim()) {
		params.set('maxAge', filters.maxAge.trim());
	}

	if (filters.gender.trim()) {
		params.set('gender', filters.gender.trim());
	}

	if (filters.location.trim()) {
		params.set('location', filters.location.trim());
	}

	if (filters.educations.length > 0) {
		params.set('education', filters.educations.join(','));
	}

	if (filters.createdFrom) {
		params.set('createdFrom', filters.createdFrom);
	}

	if (filters.createdTo) {
		params.set('createdTo', filters.createdTo);
	}

	if (filters.lastLoginFrom) {
		params.set('lastLoginFrom', filters.lastLoginFrom);
	}

	if (filters.lastLoginTo) {
		params.set('lastLoginTo', filters.lastLoginTo);
	}

	if (filters.sortBy) {
		params.set('sortBy', filters.sortBy);
	}

	if (filters.sortOrder) {
		params.set('sortOrder', filters.sortOrder);
	}

	return apiRequest<CandidateSearchResponse>(`/api/candidates/search?${params.toString()}`, {
		signal,
	});
}

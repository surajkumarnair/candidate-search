import type { SearchFilters } from '../../types/api';

/** Returns a user-facing validation message, or null when filters are valid. */
export function getSearchValidationError(filters: SearchFilters): string | null {
	const minAge = filters.minAge.trim();
	const maxAge = filters.maxAge.trim();

	if (minAge !== '') {
		const parsed = Number(minAge);
		if (!Number.isInteger(parsed) || parsed < 0) {
			return 'Min age must be a whole number of 0 or more.';
		}
	}

	if (maxAge !== '') {
		const parsed = Number(maxAge);
		if (!Number.isInteger(parsed) || parsed < 0) {
			return 'Max age must be a whole number of 0 or more.';
		}
	}

	if (minAge !== '' && maxAge !== '' && Number(minAge) > Number(maxAge)) {
		return 'Min age cannot be greater than max age.';
	}

	if (filters.createdFrom && filters.createdTo && filters.createdFrom > filters.createdTo) {
		return 'Created from cannot be after created to.';
	}

	if (filters.lastLoginFrom && filters.lastLoginTo && filters.lastLoginFrom > filters.lastLoginTo) {
		return 'Last login from cannot be after last login to.';
	}

	return null;
}

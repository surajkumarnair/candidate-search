export type LoginRequest = {
	email: string;
	password: string;
};

export type LoginResponse = {
	token: string;
	expiresIn: number;
};

export type CandidateListItem = {
	id: number;
	name: string;
	age: number;
	education: string;
	location: string;
	gender: string;
	createdAt: string;
	lastLoginAt: string | null;
};

export type CandidateSearchResponse = {
	page: number;
	pageSize: number;
	totalCount: number;
	items: CandidateListItem[];
};

export type SearchFilters = {
	page: number;
	pageSize: number;
	minAge: string;
	maxAge: string;
	gender: string;
	location: string;
	educations: string[];
	createdFrom: string;
	createdTo: string;
	lastLoginFrom: string;
	lastLoginTo: string;
	sortBy: string;
	sortOrder: string;
};

export const EDUCATION_OPTIONS = ['B.Tech', 'M.Tech', 'MBA', 'MCA', 'PhD'] as const;

export const GENDER_OPTIONS = ['', 'Male', 'Female', 'Other'] as const;

export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
	page: 1,
	pageSize: 10,
	minAge: '',
	maxAge: '',
	gender: '',
	location: '',
	educations: [],
	createdFrom: '',
	createdTo: '',
	lastLoginFrom: '',
	lastLoginTo: '',
	sortBy: 'createdAt',
	sortOrder: 'desc',
};

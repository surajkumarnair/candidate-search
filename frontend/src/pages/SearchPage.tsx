import { useCallback, useEffect, useState } from 'react';
import { searchCandidates } from '../api/candidatesApi';
import { ApiError } from '../api/client';
import { useAuth } from '../auth/AuthContext';
import { Pagination } from '../components/Pagination';
import { ResultsTable } from '../components/ResultsTable';
import { SearchFilters } from '../components/SearchFilters';
import {
	DEFAULT_SEARCH_FILTERS,
	type CandidateListItem,
	type SearchFilters as SearchFiltersModel,
} from '../types/api';

export function SearchPage() {
	const { logout } = useAuth();
	const [filters, setFilters] = useState<SearchFiltersModel>(DEFAULT_SEARCH_FILTERS);
	const [items, setItems] = useState<CandidateListItem[]>([]);
	const [totalCount, setTotalCount] = useState(0);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const [hasSearched, setHasSearched] = useState(false);

	const runSearch = useCallback(async (nextFilters: SearchFiltersModel) => {
		setIsLoading(true);
		setError('');
		setHasSearched(true);

		try {
			const response = await searchCandidates(nextFilters);
			setItems(response.items);
			setTotalCount(response.totalCount);
			setFilters((current) => ({
				...current,
				page: response.page,
				pageSize: response.pageSize,
			}));
		} catch (err) {
			if (err instanceof ApiError && err.status === 401) {
				return;
			}

			setItems([]);
			setTotalCount(0);

			if (err instanceof ApiError) {
				setError(err.message);
			} else {
				setError('Unable to load candidates. Check that the API is running.');
			}
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		void runSearch(DEFAULT_SEARCH_FILTERS);
	}, [runSearch]);

	function handleSearch() {
		void runSearch({ ...filters, page: 1 });
	}

	function handleReset() {
		setFilters(DEFAULT_SEARCH_FILTERS);
		void runSearch(DEFAULT_SEARCH_FILTERS);
	}

	function handlePageChange(page: number) {
		const next = { ...filters, page };
		setFilters(next);
		void runSearch(next);
	}

	return (
		<div className="page">
			<header className="top-bar">
				<div>
					<h1>Candidate Search</h1>
					<p className="muted">Filter and browse candidate profiles.</p>
				</div>
				<button type="button" className="secondary" onClick={logout}>
					Logout
				</button>
			</header>

			<SearchFilters
				filters={filters}
				onChange={setFilters}
				onSearch={handleSearch}
				onReset={handleReset}
				disabled={isLoading}
			/>

			<section className="card results-card">
				<h2>Results</h2>

				{isLoading ? <p className="muted">Loading candidates…</p> : null}
				{error ? <p className="error">{error}</p> : null}

				{!isLoading && !error && hasSearched && items.length === 0 ? (
					<p className="muted">No candidates match your filters.</p>
				) : null}

				{!isLoading && items.length > 0 ? (
					<>
						<ResultsTable items={items} />
						<Pagination
							page={filters.page}
							pageSize={filters.pageSize}
							totalCount={totalCount}
							onPageChange={handlePageChange}
							disabled={isLoading}
						/>
					</>
				) : null}
			</section>
		</div>
	);
}

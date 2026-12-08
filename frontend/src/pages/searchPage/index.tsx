import { Alert, Box, Button, CircularProgress, Paper, Typography } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { searchCandidates } from '../../api/candidatesApi';
import { ApiError } from '../../api/client';
import { useAuth } from '../../auth/AuthContext';
import Pagination from '../../components/pagination';
import ResultsTable from '../../components/resultsTable';
import SearchFilters from '../../components/searchFilters';
import {
	DEFAULT_SEARCH_FILTERS,
	type CandidateListItem,
	type SearchFilters as SearchFiltersModel,
} from '../../types/api';
import style from './style';

const SearchPage = () => {
	const classes = style();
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

	const handleSearch = () => {
		void runSearch({ ...filters, page: 1 });
	};

	const handleReset = () => {
		setFilters(DEFAULT_SEARCH_FILTERS);
		void runSearch(DEFAULT_SEARCH_FILTERS);
	};

	const handlePageChange = (page: number) => {
		const next = { ...filters, page };
		setFilters(next);
		void runSearch(next);
	};

	return (
		<Box className={classes.root}>
			<Box className={classes.topBar}>
				<Box>
					<Typography variant="h4" className={classes.title}>
						Candidate Search
					</Typography>
					<Typography variant="body2" className={classes.subtitle}>
						Filter and browse candidate profiles.
					</Typography>
				</Box>
				<Button variant="outlined" color="secondary" onClick={logout}>
					Logout
				</Button>
			</Box>

			<SearchFilters
				filters={filters}
				onChange={setFilters}
				onSearch={handleSearch}
				onReset={handleReset}
				disabled={isLoading}
			/>

			<Paper className={classes.resultsCard} elevation={0}>
				<Box className={classes.resultsHeader}>
					<Typography variant="h6">Results</Typography>
					{!isLoading && totalCount > 0 ? (
						<Typography variant="body2" color="textSecondary">
							{totalCount} candidates
						</Typography>
					) : null}
				</Box>

				{isLoading ? (
					<Box className={classes.loadingRow}>
						<CircularProgress size={22} />
						<Typography variant="body2">Loading candidates…</Typography>
					</Box>
				) : null}

				{error ? (
					<Alert severity="error" className={classes.error}>
						{error}
					</Alert>
				) : null}

				{!isLoading && !error && hasSearched && items.length === 0 ? (
					<Box className={classes.emptyState}>
						<Typography variant="subtitle1">No candidates match your filters</Typography>
						<Typography variant="body2">Try adjusting age, education, or location.</Typography>
					</Box>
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
			</Paper>
		</Box>
	);
};

export default SearchPage;

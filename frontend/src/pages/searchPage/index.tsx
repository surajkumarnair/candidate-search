import { Box, Button, Paper, Typography } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { searchCandidates } from '../../api/candidatesApi';
import { ApiError, isAbortError } from '../../api/client';
import { useAuth } from '../../auth/AuthContext';
import Pagination from '../../components/pagination';
import ResultsTable, { type SortableColumn } from '../../components/resultsTable';
import ResultsTableSkeleton from '../../components/resultsTable/ResultsTableSkeleton';
import SearchFilters from '../../components/searchFilters';
import { useToast } from '../../context/toastContext';
import {
	DEFAULT_SEARCH_FILTERS,
	type CandidateListItem,
	type SearchFilters as SearchFiltersModel,
} from '../../types/api';
import style from './style';

const SearchPage = () => {
	const classes = style();
	const { logout } = useAuth();
	const { showToaster } = useToast();
	const [filters, setFilters] = useState<SearchFiltersModel>(DEFAULT_SEARCH_FILTERS);
	const [items, setItems] = useState<CandidateListItem[]>([]);
	const [totalCount, setTotalCount] = useState(0);
	const [isLoading, setIsLoading] = useState(false);
	const [hasSearched, setHasSearched] = useState(false);
	const abortRef = useRef<AbortController | null>(null);

	const runSearch = useCallback(
		async (nextFilters: SearchFiltersModel, options?: { notifySuccess?: boolean }) => {
			abortRef.current?.abort();
			const controller = new AbortController();
			abortRef.current = controller;

			setIsLoading(true);
			setHasSearched(true);

			try {
				const response = await searchCandidates(nextFilters, controller.signal);
				setItems(response.items);
				setTotalCount(response.totalCount);
				setFilters((current) => ({
					...current,
					page: response.page,
					pageSize: response.pageSize,
				}));

				if (options?.notifySuccess) {
					if (response.totalCount === 0) {
						showToaster('No candidates matched your filters.', 'info');
					} else {
						showToaster(`Found ${response.totalCount} candidates.`, 'success');
					}
				}
			} catch (err) {
				if (isAbortError(err)) {
					return;
				}

				if (err instanceof ApiError && err.status === 401) {
					return;
				}

				setItems([]);
				setTotalCount(0);

				if (err instanceof ApiError) {
					showToaster(err.message, 'error');
				} else {
					showToaster('Unable to load candidates. Check that the API is running.', 'error');
				}
			} finally {
				if (abortRef.current === controller) {
					setIsLoading(false);
				}
			}
		},
		[showToaster],
	);

	useEffect(() => {
		void runSearch(DEFAULT_SEARCH_FILTERS, { notifySuccess: false });

		return () => {
			abortRef.current?.abort();
		};
	}, [runSearch]);

	const handleSearch = () => {
		void runSearch({ ...filters, page: 1 }, { notifySuccess: true });
	};

	const handleReset = () => {
		setFilters(DEFAULT_SEARCH_FILTERS);
		void runSearch(DEFAULT_SEARCH_FILTERS, { notifySuccess: true });
	};

	const handlePageChange = (page: number) => {
		const next = { ...filters, page };
		setFilters(next);
		void runSearch(next, { notifySuccess: true });
	};

	const handleSortChange = (column: SortableColumn) => {
		const isSameColumn = filters.sortBy === column;
		let nextOrder = 'asc';

		if (isSameColumn) {
			nextOrder = filters.sortOrder === 'asc' ? 'desc' : 'asc';
		} else if (column === 'createdAt' || column === 'lastLoginAt') {
			nextOrder = 'desc';
		}

		const next = {
			...filters,
			sortBy: column,
			sortOrder: nextOrder,
			page: 1,
		};
		setFilters(next);
		void runSearch(next, { notifySuccess: true });
	};

	const handleLogout = () => {
		logout();
		showToaster('Signed out successfully.', 'success');
	};

	return (
		<Box className={classes.pageShell}>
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
					<Button
						variant="outlined"
						color="secondary"
						className={classes.logoutButton}
						onClick={handleLogout}
						sx={{
							borderColor: '#131e5b',
							color: '#131e5b',
							'&:hover': {
								borderColor: '#009345',
								backgroundColor: 'rgba(0, 147, 69, 0.08)',
								color: '#009345',
							},
						}}
					>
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
							<Typography component="span" className={classes.countBadge}>
								{totalCount} candidates
							</Typography>
						) : null}
					</Box>

				{isLoading ? (
					<ResultsTableSkeleton
						rowCount={filters.pageSize}
						sortBy={filters.sortBy}
						sortOrder={filters.sortOrder}
					/>
				) : null}

				{!isLoading && hasSearched && items.length === 0 ? (
					<Box className={classes.emptyState}>
						<Typography variant="subtitle1">No candidates match your filters</Typography>
						<Typography variant="body2">Try adjusting age, education, or location.</Typography>
					</Box>
				) : null}

				{!isLoading && items.length > 0 ? (
					<>
						<ResultsTable
							items={items}
							sortBy={filters.sortBy}
							sortOrder={filters.sortOrder}
							onSortChange={handleSortChange}
							disabled={isLoading}
						/>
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
		</Box>
	);
};

export default SearchPage;

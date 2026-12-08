import {
	Skeleton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TableSortLabel,
} from '@mui/material';
import style from './style';

type Props = {
	rowCount?: number;
	sortBy?: string;
	sortOrder?: string;
};

const COLUMN_COUNT = 7;

const ResultsTableSkeleton = ({ rowCount = 8, sortBy = 'createdAt', sortOrder = 'desc' }: Props) => {
	const classes = style();
	const rows = Array.from({ length: rowCount }, (_, index) => index);
	const activeDirection = sortOrder === 'asc' ? 'asc' : 'desc';

	const renderSortableHeader = (label: string, column: string) => {
		const isActive = sortBy === column;

		return (
			<TableCell
				className={`${classes.headerCell} ${isActive ? classes.headerCellActive : ''}`}
				sortDirection={isActive ? activeDirection : false}
			>
				<TableSortLabel
					active={isActive}
					direction={isActive ? activeDirection : 'asc'}
					className={classes.sortLabel}
					disabled
				>
					{label}
				</TableSortLabel>
			</TableCell>
		);
	};

	return (
		<TableContainer>
			<Table size="small">
				<TableHead className={classes.tableHead}>
					<TableRow>
						<TableCell className={classes.headerCell}>Name</TableCell>
						{renderSortableHeader('Age', 'age')}
						<TableCell className={classes.headerCell}>Education</TableCell>
						<TableCell className={classes.headerCell}>Location</TableCell>
						<TableCell className={classes.headerCell}>Gender</TableCell>
						{renderSortableHeader('Created', 'createdAt')}
						{renderSortableHeader('Last login', 'lastLoginAt')}
					</TableRow>
				</TableHead>
				<TableBody>
					{rows.map((row) => (
						<TableRow key={row}>
							{Array.from({ length: COLUMN_COUNT }, (_, column) => (
								<TableCell key={column} className={classes.bodyCell}>
									<Skeleton variant="text" height={28} width={column === 0 ? '70%' : '55%'} />
								</TableCell>
							))}
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default ResultsTableSkeleton;

import {
	Box,
	Chip,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TableSortLabel,
} from '@mui/material';
import type { CandidateListItem } from '../../types/api';
import style from './style';

export type SortableColumn = 'age' | 'createdAt' | 'lastLoginAt';

type Props = {
	items: CandidateListItem[];
	sortBy: string;
	sortOrder: string;
	onSortChange: (sortBy: SortableColumn) => void;
	disabled?: boolean;
};

const ResultsTable = ({ items, sortBy, sortOrder, onSortChange, disabled }: Props) => {
	const classes = style();
	const activeDirection = sortOrder === 'asc' ? 'asc' : 'desc';

	const renderSortableHeader = (label: string, column: SortableColumn) => {
		const isActive = sortBy === column;

		return (
			<TableCell
				className={`${classes.headerCell} ${isActive ? classes.headerCellActive : ''}`}
				sortDirection={isActive ? activeDirection : false}
			>
				<TableSortLabel
					active={isActive}
					direction={isActive ? activeDirection : 'asc'}
					onClick={() => onSortChange(column)}
					disabled={disabled}
					className={classes.sortLabel}
					hideSortIcon={false}
				>
					{label}
					{isActive ? (
						<Box component="span" className={classes.visuallyHidden}>
							{activeDirection === 'desc' ? 'sorted descending' : 'sorted ascending'}
						</Box>
					) : null}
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
					{items.map((item) => (
						<TableRow key={item.id} hover className={classes.bodyRow}>
							<TableCell className={`${classes.bodyCell} ${classes.nameCell}`}>{item.name}</TableCell>
							<TableCell className={classes.bodyCell}>{item.age}</TableCell>
							<TableCell className={classes.bodyCell}>
								<Chip
									className={classes.chip}
									label={item.education}
									size="small"
									variant="outlined"
									sx={{
										borderColor: 'rgba(0, 147, 69, 0.45)',
										color: '#007a39',
										backgroundColor: 'rgba(0, 147, 69, 0.06)',
										fontWeight: 600,
										'&:hover': {
											backgroundColor: 'rgba(0, 147, 69, 0.16)',
										},
									}}
								/>
							</TableCell>
							<TableCell className={classes.bodyCell}>{item.location}</TableCell>
							<TableCell className={classes.bodyCell}>{item.gender}</TableCell>
							<TableCell className={classes.bodyCell}>{item.createdAt}</TableCell>
							<TableCell className={classes.bodyCell}>{item.lastLoginAt ?? '—'}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default ResultsTable;

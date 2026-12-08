import {
	Chip,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import type { CandidateListItem } from '../../types/api';
import style from './style';

type Props = {
	items: CandidateListItem[];
};

const ResultsTable = ({ items }: Props) => {
	const classes = style();

	return (
		<TableContainer>
			<Table size="small">
				<TableHead className={classes.tableHead}>
					<TableRow>
						<TableCell className={classes.headerCell}>Name</TableCell>
						<TableCell className={classes.headerCell}>Age</TableCell>
						<TableCell className={classes.headerCell}>Education</TableCell>
						<TableCell className={classes.headerCell}>Location</TableCell>
						<TableCell className={classes.headerCell}>Gender</TableCell>
						<TableCell className={classes.headerCell}>Created</TableCell>
						<TableCell className={classes.headerCell}>Last login</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{items.map((item) => (
						<TableRow key={item.id} hover>
							<TableCell className={classes.bodyCell}>{item.name}</TableCell>
							<TableCell className={classes.bodyCell}>{item.age}</TableCell>
							<TableCell className={classes.bodyCell}>
								<Chip className={classes.chip} label={item.education} size="small" color="primary" variant="outlined" />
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

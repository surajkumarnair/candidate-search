import { Box, Button, Typography } from '@mui/material';
import style from './style';

type Props = {
	page: number;
	pageSize: number;
	totalCount: number;
	onPageChange: (page: number) => void;
	disabled?: boolean;
};

const Pagination = ({ page, pageSize, totalCount, onPageChange, disabled }: Props) => {
	const classes = style();
	const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
	const isFirst = page <= 1;
	const isLast = page >= totalPages;

	return (
		<Box className={classes.root}>
			<Typography variant="body2" className={classes.meta}>
				Page {page} of {totalPages} ({totalCount} total)
			</Typography>
			<Box className={classes.actions}>
				<Button
					variant="outlined"
					size="small"
					disabled={disabled || isFirst}
					onClick={() => onPageChange(page - 1)}
				>
					Previous
				</Button>
				<Button
					variant="outlined"
					size="small"
					disabled={disabled || isLast}
					onClick={() => onPageChange(page + 1)}
				>
					Next
				</Button>
			</Box>
		</Box>
	);
};

export default Pagination;

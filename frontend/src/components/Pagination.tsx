type Props = {
	page: number;
	pageSize: number;
	totalCount: number;
	onPageChange: (page: number) => void;
	disabled?: boolean;
};

export function Pagination({ page, pageSize, totalCount, onPageChange, disabled }: Props) {
	const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
	const isFirst = page <= 1;
	const isLast = page >= totalPages;

	return (
		<div className="pagination">
			<button type="button" disabled={disabled || isFirst} onClick={() => onPageChange(page - 1)}>
				Previous
			</button>
			<span>
				Page {page} of {totalPages} ({totalCount} total)
			</span>
			<button type="button" disabled={disabled || isLast} onClick={() => onPageChange(page + 1)}>
				Next
			</button>
		</div>
	);
}

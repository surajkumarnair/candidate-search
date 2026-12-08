import type { CandidateListItem } from '../types/api';

type Props = {
	items: CandidateListItem[];
};

export function ResultsTable({ items }: Props) {
	return (
		<div className="table-wrap">
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Age</th>
						<th>Education</th>
						<th>Location</th>
						<th>Gender</th>
						<th>Created</th>
						<th>Last login</th>
					</tr>
				</thead>
				<tbody>
					{items.map((item) => (
						<tr key={item.id}>
							<td>{item.name}</td>
							<td>{item.age}</td>
							<td>{item.education}</td>
							<td>{item.location}</td>
							<td>{item.gender}</td>
							<td>{item.createdAt}</td>
							<td>{item.lastLoginAt ?? '—'}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

import type { SearchFilters as SearchFiltersModel } from '../types/api';
import { EDUCATION_OPTIONS, GENDER_OPTIONS } from '../types/api';

type Props = {
	filters: SearchFiltersModel;
	onChange: (next: SearchFiltersModel) => void;
	onSearch: () => void;
	onReset: () => void;
	disabled?: boolean;
};

export function SearchFilters({ filters, onChange, onSearch, onReset, disabled }: Props) {
	function updateField<K extends keyof SearchFiltersModel>(key: K, value: SearchFiltersModel[K]) {
		onChange({ ...filters, [key]: value, page: 1 });
	}

	function toggleEducation(education: string) {
		const selected = filters.educations.includes(education)
			? filters.educations.filter((item) => item !== education)
			: [...filters.educations, education];

		updateField('educations', selected);
	}

	return (
		<section className="card filters-card">
			<h2>Filters</h2>

			<div className="filters-grid">
				<label>
					Min age
					<input
						type="number"
						min={0}
						value={filters.minAge}
						onChange={(event) => updateField('minAge', event.target.value)}
					/>
				</label>

				<label>
					Max age
					<input
						type="number"
						min={0}
						value={filters.maxAge}
						onChange={(event) => updateField('maxAge', event.target.value)}
					/>
				</label>

				<label>
					Gender
					<select
						value={filters.gender}
						onChange={(event) => updateField('gender', event.target.value)}
					>
						{GENDER_OPTIONS.map((option) => (
							<option key={option || 'any'} value={option}>
								{option || 'Any'}
							</option>
						))}
					</select>
				</label>

				<label>
					Location
					<input
						type="text"
						placeholder="e.g. Kochi"
						value={filters.location}
						onChange={(event) => updateField('location', event.target.value)}
					/>
				</label>

				<label>
					Created from
					<input
						type="date"
						value={filters.createdFrom}
						onChange={(event) => updateField('createdFrom', event.target.value)}
					/>
				</label>

				<label>
					Created to
					<input
						type="date"
						value={filters.createdTo}
						onChange={(event) => updateField('createdTo', event.target.value)}
					/>
				</label>

				<label>
					Last login from
					<input
						type="date"
						value={filters.lastLoginFrom}
						onChange={(event) => updateField('lastLoginFrom', event.target.value)}
					/>
				</label>

				<label>
					Last login to
					<input
						type="date"
						value={filters.lastLoginTo}
						onChange={(event) => updateField('lastLoginTo', event.target.value)}
					/>
				</label>
			</div>

			<fieldset className="education-fieldset">
				<legend>Education</legend>
				<div className="checkbox-row">
					{EDUCATION_OPTIONS.map((education) => (
						<label key={education} className="checkbox-label">
							<input
								type="checkbox"
								checked={filters.educations.includes(education)}
								onChange={() => toggleEducation(education)}
							/>
							{education}
						</label>
					))}
				</div>
			</fieldset>

			<div className="button-row">
				<button type="button" onClick={onSearch} disabled={disabled}>
					Search
				</button>
				<button type="button" className="secondary" onClick={onReset} disabled={disabled}>
					Reset
				</button>
			</div>
		</section>
	);
}

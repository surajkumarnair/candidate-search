import {
	Box,
	Button,
	Checkbox,
	FormControl,
	FormControlLabel,
	FormGroup,
	Grid,
	InputLabel,
	MenuItem,
	Paper,
	Select,
	TextField,
	Typography,
} from '@mui/material';
import type { SearchFilters as SearchFiltersModel } from '../../types/api';
import { EDUCATION_OPTIONS, GENDER_OPTIONS } from '../../types/api';
import style from './style';

type Props = {
	filters: SearchFiltersModel;
	onChange: (next: SearchFiltersModel) => void;
	onSearch: () => void;
	onReset: () => void;
	disabled?: boolean;
};

const SearchFilters = ({ filters, onChange, onSearch, onReset, disabled }: Props) => {
	const classes = style();

	const updateField = <K extends keyof SearchFiltersModel>(key: K, value: SearchFiltersModel[K]) => {
		onChange({ ...filters, [key]: value, page: 1 });
	};

	const toggleEducation = (education: string) => {
		const selected = filters.educations.includes(education)
			? filters.educations.filter((item) => item !== education)
			: [...filters.educations, education];

		updateField('educations', selected);
	};

	return (
		<Paper className={classes.root} elevation={0}>
			<Typography variant="h6" className={classes.title}>
				Filters
			</Typography>

			<Grid container spacing={2}>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Min age"
						type="number"
						value={filters.minAge}
						onChange={(event) => updateField('minAge', event.target.value)}
						fullWidth
						size="small"
						inputProps={{ min: 0 }}
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Max age"
						type="number"
						value={filters.maxAge}
						onChange={(event) => updateField('maxAge', event.target.value)}
						fullWidth
						size="small"
						inputProps={{ min: 0 }}
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<FormControl fullWidth size="small" className={classes.field}>
						<InputLabel id="gender-label">Gender</InputLabel>
						<Select
							labelId="gender-label"
							label="Gender"
							value={filters.gender}
							onChange={(event) => updateField('gender', event.target.value)}
						>
							{GENDER_OPTIONS.map((option) => (
								<MenuItem key={option || 'any'} value={option}>
									{option || 'Any'}
								</MenuItem>
							))}
						</Select>
					</FormControl>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Location"
						placeholder="e.g. Kochi"
						value={filters.location}
						onChange={(event) => updateField('location', event.target.value)}
						fullWidth
						size="small"
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Created from"
						type="date"
						value={filters.createdFrom}
						onChange={(event) => updateField('createdFrom', event.target.value)}
						fullWidth
						size="small"
						InputLabelProps={{ shrink: true }}
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Created to"
						type="date"
						value={filters.createdTo}
						onChange={(event) => updateField('createdTo', event.target.value)}
						fullWidth
						size="small"
						InputLabelProps={{ shrink: true }}
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Last login from"
						type="date"
						value={filters.lastLoginFrom}
						onChange={(event) => updateField('lastLoginFrom', event.target.value)}
						fullWidth
						size="small"
						InputLabelProps={{ shrink: true }}
					/>
				</Grid>
				<Grid item xs={12} sm={6} md={3}>
					<TextField
						className={classes.field}
						label="Last login to"
						type="date"
						value={filters.lastLoginTo}
						onChange={(event) => updateField('lastLoginTo', event.target.value)}
						fullWidth
						size="small"
						InputLabelProps={{ shrink: true }}
					/>
				</Grid>
			</Grid>

			<Box className={classes.educationBox}>
				<Typography variant="body2" className={classes.educationTitle}>
					Education
				</Typography>
				<FormGroup row>
					{EDUCATION_OPTIONS.map((education) => {
						const selected = filters.educations.includes(education);

						return (
							<FormControlLabel
								key={education}
								className={`${classes.educationOption} ${selected ? classes.educationOptionSelected : ''}`}
								control={
									<Checkbox
										checked={selected}
										onChange={() => toggleEducation(education)}
										color="primary"
										size="small"
										sx={{
											color: '#7aa890',
											'&.Mui-checked': { color: '#009345' },
										}}
									/>
								}
								label={education}
							/>
						);
					})}
				</FormGroup>
			</Box>

			<Box className={classes.actions}>
				<Button
					variant="contained"
					color="primary"
					className={classes.searchButton}
					onClick={onSearch}
					disabled={disabled}
					sx={{
						background: 'linear-gradient(90deg, #009345 0%, #04b054 100%)',
						'&:hover': {
							background: 'linear-gradient(90deg, #007a39 0%, #009345 100%)',
						},
					}}
				>
					Search
				</Button>
				<Button
					variant="outlined"
					color="secondary"
					className={classes.resetButton}
					onClick={onReset}
					disabled={disabled}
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
					Reset
				</Button>
			</Box>
		</Paper>
	);
};

export default SearchFilters;

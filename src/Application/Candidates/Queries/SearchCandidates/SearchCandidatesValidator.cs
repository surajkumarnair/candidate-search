using FluentValidation;

namespace CandidateSearch.Application.Candidates.Queries.SearchCandidates;

public sealed class SearchCandidatesValidator : AbstractValidator<SearchCandidatesQuery>
{
	public SearchCandidatesValidator()
	{
		RuleFor(query => query.MinAge)
			.GreaterThanOrEqualTo(0)
			.When(query => query.MinAge.HasValue);

		RuleFor(query => query.MaxAge)
			.GreaterThanOrEqualTo(0)
			.When(query => query.MaxAge.HasValue);

		RuleFor(query => query)
			.Must(query => !query.MinAge.HasValue || !query.MaxAge.HasValue || query.MinAge <= query.MaxAge)
			.WithMessage("minAge cannot be greater than maxAge.");

		RuleFor(query => query)
			.Must(query => !query.CreatedFrom.HasValue || !query.CreatedTo.HasValue || query.CreatedFrom <= query.CreatedTo)
			.WithMessage("createdFrom cannot be after createdTo.");

		RuleFor(query => query)
			.Must(query => !query.LastLoginFrom.HasValue || !query.LastLoginTo.HasValue || query.LastLoginFrom <= query.LastLoginTo)
			.WithMessage("lastLoginFrom cannot be after lastLoginTo.");

		RuleFor(query => query.SortOrder)
			.Must(BeValidSortOrder)
			.When(query => !string.IsNullOrWhiteSpace(query.SortOrder))
			.WithMessage("sortOrder must be 'asc' or 'desc'.");
	}

	private static bool BeValidSortOrder(string? sortOrder)
	{
		return sortOrder!.Equals("asc", StringComparison.OrdinalIgnoreCase)
			|| sortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase);
	}
}

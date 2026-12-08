using CandidateSearch.Application.Common.Models;
using FluentValidation;

namespace CandidateSearch.Application.Candidates.Queries.SearchCandidates;

public sealed class SearchCandidatesValidator : AbstractValidator<SearchCandidatesQuery>
{
	public SearchCandidatesValidator()
	{
		RuleFor(query => query.Page)
			.GreaterThanOrEqualTo(1)
			.WithMessage("Page must be at least 1.");

		RuleFor(query => query.PageSize)
			.InclusiveBetween(1, PagedQuery.MaxPageSize)
			.WithMessage($"Page size must be between 1 and {PagedQuery.MaxPageSize}.");

		RuleFor(query => query.MinAge)
			.GreaterThanOrEqualTo(0)
			.When(query => query.MinAge.HasValue)
			.WithMessage("Min age must be 0 or greater.");

		RuleFor(query => query.MaxAge)
			.GreaterThanOrEqualTo(0)
			.When(query => query.MaxAge.HasValue)
			.WithMessage("Max age must be 0 or greater.");

		RuleFor(query => query)
			.Must(query => !query.MinAge.HasValue || !query.MaxAge.HasValue || query.MinAge <= query.MaxAge)
			.WithMessage("Min age cannot be greater than max age.")
			.OverridePropertyName("minAge");

		RuleFor(query => query)
			.Must(query => !query.CreatedFrom.HasValue || !query.CreatedTo.HasValue || query.CreatedFrom <= query.CreatedTo)
			.WithMessage("Created from cannot be after created to.")
			.OverridePropertyName("createdFrom");

		RuleFor(query => query)
			.Must(query => !query.LastLoginFrom.HasValue || !query.LastLoginTo.HasValue || query.LastLoginFrom <= query.LastLoginTo)
			.WithMessage("Last login from cannot be after last login to.")
			.OverridePropertyName("lastLoginFrom");

		RuleFor(query => query.SortOrder)
			.Must(BeValidSortOrder)
			.When(query => !string.IsNullOrWhiteSpace(query.SortOrder))
			.WithMessage("Sort order must be 'asc' or 'desc'.");
	}

	private static bool BeValidSortOrder(string? sortOrder)
	{
		return sortOrder!.Equals("asc", StringComparison.OrdinalIgnoreCase)
			|| sortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase);
	}
}

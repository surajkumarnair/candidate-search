using CandidateSearch.Application.Candidates.Models;
using CandidateSearch.Application.Common.Models;
using MediatR;

namespace CandidateSearch.Application.Candidates.Queries.SearchCandidates;

public sealed class SearchCandidatesQuery : PagedQuery, IRequest<CandidateSearchResponse>
{
	// Matches the brief query name "page" while reusing PagedQuery.PageNumber.
	public int Page
	{
		get => PageNumber;
		set => PageNumber = value;
	}

	public int? MinAge { get; set; }

	public int? MaxAge { get; set; }

	public string? Gender { get; set; }

	public string? Location { get; set; }

	public string? Education { get; set; }

	public DateOnly? CreatedFrom { get; set; }

	public DateOnly? CreatedTo { get; set; }

	public DateOnly? LastLoginFrom { get; set; }

	public DateOnly? LastLoginTo { get; set; }

	// Brief uses sortOrder=asc|desc. Converted in the handler.
	public string? SortOrder { get; set; }
}

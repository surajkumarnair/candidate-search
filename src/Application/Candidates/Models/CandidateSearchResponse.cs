namespace CandidateSearch.Application.Candidates.Models;

public sealed record CandidateSearchResponse(
	int Page,
	int PageSize,
	int TotalCount,
	IReadOnlyList<CandidateListItemDto> Items);

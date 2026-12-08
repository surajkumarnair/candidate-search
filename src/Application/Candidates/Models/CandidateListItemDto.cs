namespace CandidateSearch.Application.Candidates.Models;

public sealed record CandidateListItemDto(
	int Id,
	string Name,
	int Age,
	string Education,
	string Location,
	string Gender,
	DateOnly CreatedAt,
	DateOnly? LastLoginAt);

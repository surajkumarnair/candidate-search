using CandidateSearch.Application.Candidates.Models;
using CandidateSearch.Application.Common.Exceptions;
using CandidateSearch.Application.Common.Extensions;
using CandidateSearch.Application.Common.Models;
using CandidateSearch.Application.Interfaces;
using CandidateSearch.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Application.Candidates.Queries.SearchCandidates;

public sealed class SearchCandidatesHandler(
	IApplicationDbContext dbContext,
	ICurrentUser currentUser,
	IDateTimeProvider dateTimeProvider) : IRequestHandler<SearchCandidatesQuery, CandidateSearchResponse>
{
	public async Task<CandidateSearchResponse> Handle(
		SearchCandidatesQuery request,
		CancellationToken cancellationToken)
	{
		var currentCandidateId = currentUser.CandidateId
			?? throw new UnauthorizedException("You must be signed in.");

		ApplySortOrder(request);

		var today = DateOnly.FromDateTime(dateTimeProvider.UtcNow.UtcDateTime);

		var candidates = dbContext.Candidates
			.AsNoTracking()
			.Where(candidate => candidate.Id != currentCandidateId);

		candidates = ApplyFilters(candidates, request, today);

		// Age sort uses DateOfBirth: younger people have later birth dates.
		var sortedCandidates = ApplyCandidateSort(candidates, request);

		var page = await sortedCandidates
			.Select(candidate => new CandidateRow(
				candidate.Id,
				candidate.Name,
				candidate.DateOfBirth,
				candidate.Education,
				candidate.Location,
				candidate.Gender,
				candidate.CreatedAt,
				candidate.LastLoginAt))
			.ToPagedResultAsync(request, cancellationToken);

		var items = page.Items
			.Select(row => new CandidateListItemDto(
				row.Id,
				row.Name,
				CalculateAge(row.DateOfBirth, today),
				row.Education,
				row.Location,
				row.Gender,
				DateOnly.FromDateTime(row.CreatedAt.UtcDateTime),
				row.LastLoginAt is null ? null : DateOnly.FromDateTime(row.LastLoginAt.Value.UtcDateTime)))
			.ToList();

		return new CandidateSearchResponse(page.PageNumber, page.PageSize, page.TotalCount, items);
	}

	private static void ApplySortOrder(SearchCandidatesQuery request)
	{
		if (string.IsNullOrWhiteSpace(request.SortBy) && string.IsNullOrWhiteSpace(request.SortOrder))
		{
			request.SortBy = "createdAt";
			request.SortDirection = SortDirection.Descending;
			return;
		}

		if (string.IsNullOrWhiteSpace(request.SortBy))
		{
			request.SortBy = "createdAt";
		}

		if (string.IsNullOrWhiteSpace(request.SortOrder))
		{
			request.SortDirection = SortDirection.Ascending;
			return;
		}

		request.SortDirection = request.SortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase)
			? SortDirection.Descending
			: SortDirection.Ascending;
	}

	private static IQueryable<Candidate> ApplyFilters(
		IQueryable<Candidate> candidates,
		SearchCandidatesQuery request,
		DateOnly today)
	{
		var filtered = candidates;

		if (request.MinAge is int minAge)
		{
			var maxBirthDate = today.AddYears(-minAge);
			filtered = filtered.Where(candidate => candidate.DateOfBirth <= maxBirthDate);
		}

		if (request.MaxAge is int maxAge)
		{
			var minBirthDate = today.AddYears(-(maxAge + 1)).AddDays(1);
			filtered = filtered.Where(candidate => candidate.DateOfBirth >= minBirthDate);
		}

		if (!string.IsNullOrWhiteSpace(request.Gender))
		{
			var gender = request.Gender.Trim().ToLower();
			filtered = filtered.Where(candidate => candidate.Gender.ToLower() == gender);
		}

		if (!string.IsNullOrWhiteSpace(request.Location))
		{
			var location = request.Location.Trim().ToLower();
			filtered = filtered.Where(candidate => candidate.Location.ToLower() == location);
		}

		var educationValues = ParseEducationValues(request.Education);
		if (educationValues.Count > 0)
		{
			// Single IN (...) query — EF translates Contains-over-list to SQL IN.
			filtered = filtered.Where(candidate => educationValues.Contains(candidate.Education));
		}

		if (request.CreatedFrom is DateOnly createdFrom)
		{
			var from = new DateTimeOffset(createdFrom.ToDateTime(TimeOnly.MinValue), TimeSpan.Zero);
			filtered = filtered.Where(candidate => candidate.CreatedAt >= from);
		}

		if (request.CreatedTo is DateOnly createdTo)
		{
			var toExclusive = new DateTimeOffset(createdTo.AddDays(1).ToDateTime(TimeOnly.MinValue), TimeSpan.Zero);
			filtered = filtered.Where(candidate => candidate.CreatedAt < toExclusive);
		}

		if (request.LastLoginFrom is DateOnly lastLoginFrom)
		{
			var from = new DateTimeOffset(lastLoginFrom.ToDateTime(TimeOnly.MinValue), TimeSpan.Zero);
			filtered = filtered.Where(candidate =>
				candidate.LastLoginAt != null && candidate.LastLoginAt >= from);
		}

		if (request.LastLoginTo is DateOnly lastLoginTo)
		{
			var toExclusive = new DateTimeOffset(lastLoginTo.AddDays(1).ToDateTime(TimeOnly.MinValue), TimeSpan.Zero);
			filtered = filtered.Where(candidate =>
				candidate.LastLoginAt != null && candidate.LastLoginAt < toExclusive);
		}

		return filtered;
	}

	private static IOrderedQueryable<Candidate> ApplyCandidateSort(
		IQueryable<Candidate> candidates,
		SearchCandidatesQuery request)
	{
		var sortBy = string.IsNullOrWhiteSpace(request.SortBy) ? "createdAt" : request.SortBy.Trim();

		if (sortBy.Equals("age", StringComparison.OrdinalIgnoreCase))
		{
			// Younger candidates have later birth dates, so age ASC => DateOfBirth DESC.
			var inverted = new SearchCandidatesQuery
			{
				Page = request.Page,
				PageSize = request.PageSize,
				SortBy = "dateOfBirth",
				SortDirection = request.SortDirection == SortDirection.Ascending
					? SortDirection.Descending
					: SortDirection.Ascending
			};

			return candidates.ApplySort(
				inverted,
				"dateOfBirth",
				candidate => candidate.Id,
				fields => fields.Add("dateOfBirth", candidate => candidate.DateOfBirth));
		}

		return candidates.ApplySort(
			request,
			"createdAt",
			candidate => candidate.Id,
			fields => fields
				.Add("createdAt", candidate => candidate.CreatedAt)
				.Add("lastLoginAt", candidate => candidate.LastLoginAt));
	}

	private static List<string> ParseEducationValues(string? education)
	{
		if (string.IsNullOrWhiteSpace(education))
		{
			return [];
		}

		return education
			.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
			.Where(value => value.Length > 0)
			.Distinct(StringComparer.OrdinalIgnoreCase)
			.Select(NormalizeEducation)
			.ToList();
	}

	private static string NormalizeEducation(string education)
	{
		return education.ToUpperInvariant() switch
		{
			"B.TECH" => "B.Tech",
			"M.TECH" => "M.Tech",
			"MBA" => "MBA",
			"MCA" => "MCA",
			"PHD" => "PhD",
			_ => education
		};
	}

	private static int CalculateAge(DateOnly dateOfBirth, DateOnly today)
	{
		var age = today.Year - dateOfBirth.Year;

		if (dateOfBirth > today.AddYears(-age))
		{
			age--;
		}

		return age;
	}

	private sealed record CandidateRow(
		int Id,
		string Name,
		DateOnly DateOfBirth,
		string Education,
		string Location,
		string Gender,
		DateTimeOffset CreatedAt,
		DateTimeOffset? LastLoginAt);
}

using CandidateSearch.Application.Common.Models;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Application.Common.Extensions;

public static class QueryableExtensions
{
	public static async Task<PagedResult<T>> ToPagedResultAsync<T>(
		this IQueryable<T> source,
		PagedQuery paging,
		CancellationToken cancellationToken)
	{
		var totalCount = await source.CountAsync(cancellationToken);

		var items = await source
			.Skip((paging.PageNumber - 1) * paging.PageSize)
			.Take(paging.PageSize)
			.ToListAsync(cancellationToken);

		return new PagedResult<T>(items, paging.PageNumber, paging.PageSize, totalCount);
	}
}

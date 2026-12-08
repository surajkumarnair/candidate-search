using System.Linq.Expressions;
using CandidateSearch.Application.Common.Exceptions;
using CandidateSearch.Application.Common.Models;

namespace CandidateSearch.Application.Common.Extensions;

public sealed class SortFields<T>
{
	private readonly Dictionary<string, Expression<Func<T, object?>>> fields = new(StringComparer.OrdinalIgnoreCase);

	public IEnumerable<string> Names => fields.Keys;

	public SortFields<T> Add(string name, Expression<Func<T, object?>> selector)
	{
		fields[name] = selector;
		return this;
	}

	public bool TryGet(string name, out Expression<Func<T, object?>> selector)
	{
		return fields.TryGetValue(name, out selector!);
	}
}

public static class SortExtensions
{
	// Only listed fields can be sorted. The tie breaker keeps paging stable when values match.
	public static IOrderedQueryable<T> ApplySort<T>(
		this IQueryable<T> source,
		PagedQuery query,
		string defaultField,
		Expression<Func<T, object?>> tieBreaker,
		Action<SortFields<T>> addFields)
	{
		var fields = new SortFields<T>();
		addFields(fields);

		var fieldName = string.IsNullOrWhiteSpace(query.SortBy) ? defaultField : query.SortBy.Trim();

		if (!fields.TryGet(fieldName, out var selector))
		{
			throw new BadRequestException($"Cannot sort by '{fieldName}'. Use one of: {string.Join(", ", fields.Names)}.");
		}

		if (query.SortDirection == SortDirection.Descending)
		{
			return source.OrderByDescending(selector).ThenByDescending(tieBreaker);
		}

		return source.OrderBy(selector).ThenBy(tieBreaker);
	}
}

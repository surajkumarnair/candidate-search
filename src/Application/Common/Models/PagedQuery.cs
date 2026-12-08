namespace CandidateSearch.Application.Common.Models;

public abstract class PagedQuery
{
	public const int DefaultPageSize = 20;
	public const int MaxPageSize = 100;

	private int pageNumber = 1;
	private int pageSize = DefaultPageSize;

	public int PageNumber
	{
		get => pageNumber;
		set => pageNumber = Math.Max(value, 1);
	}

	public int PageSize
	{
		get => pageSize;
		set => pageSize = Math.Clamp(value, 1, MaxPageSize);
	}

	public string? SortBy { get; set; }

	public SortDirection SortDirection { get; set; } = SortDirection.Ascending;
}

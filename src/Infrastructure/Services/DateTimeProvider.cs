using CandidateSearch.Application.Interfaces;

namespace CandidateSearch.Infrastructure.Services;

public sealed class DateTimeProvider : IDateTimeProvider
{
	public DateTimeOffset UtcNow => DateTimeOffset.UtcNow;
}

namespace CandidateSearch.Application.Interfaces;

public interface IDateTimeProvider
{
	DateTimeOffset UtcNow { get; }
}

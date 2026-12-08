namespace CandidateSearch.Domain.Entities;

public class Candidate
{
	public int Id { get; set; }

	public string Email { get; set; } = string.Empty;

	public string PasswordHash { get; set; } = string.Empty;

	public string Name { get; set; } = string.Empty;

	public DateOnly DateOfBirth { get; set; }

	public string Gender { get; set; } = string.Empty;

	public string Location { get; set; } = string.Empty;

	public string Education { get; set; } = string.Empty;

	public DateTimeOffset CreatedAt { get; set; }

	public DateTimeOffset? LastLoginAt { get; set; }
}

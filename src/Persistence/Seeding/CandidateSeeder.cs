using CandidateSearch.Application.Interfaces;
using CandidateSearch.Domain.Entities;
using CandidateSearch.Persistence.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace CandidateSearch.Persistence.Seeding;

public sealed class CandidateSeeder(
	ApplicationDbContext dbContext,
	IPasswordHasher passwordHasher,
	IDateTimeProvider dateTimeProvider,
	ILogger<CandidateSeeder> logger)
{
	public async Task SeedAsync(CancellationToken cancellationToken = default)
	{
		if (await dbContext.Candidates.AnyAsync(cancellationToken))
		{
			return;
		}

		var now = dateTimeProvider.UtcNow;
		var passwordHash = passwordHasher.Hash("CsDemo#Safe9247");

		var candidates = new List<Candidate>
		{
			Create("anjali@example.com", "Anjali", "1998-03-12", "Female", "Kochi", "M.Tech", now.AddDays(-40), now.AddDays(-2), passwordHash),
			Create("rahul@example.com", "Rahul", "1996-07-21", "Male", "Kochi", "MBA", now.AddDays(-38), now.AddDays(-5), passwordHash),
			Create("meera@example.com", "Meera", "1999-11-04", "Female", "Bengaluru", "B.Tech", now.AddDays(-35), now.AddDays(-1), passwordHash),
			Create("arjun@example.com", "Arjun", "1995-01-18", "Male", "Chennai", "MCA", now.AddDays(-33), null, passwordHash),
			Create("sara@example.com", "Sara", "1997-09-09", "Female", "Kochi", "PhD", now.AddDays(-30), now.AddDays(-8), passwordHash),
			Create("vikram@example.com", "Vikram", "1994-05-25", "Male", "Hyderabad", "B.Tech", now.AddDays(-28), now.AddDays(-3), passwordHash),
			Create("nisha@example.com", "Nisha", "2000-02-14", "Female", "Mumbai", "MBA", now.AddDays(-27), now.AddDays(-10), passwordHash),
			Create("dev@example.com", "Dev", "1993-12-01", "Male", "Bengaluru", "M.Tech", now.AddDays(-25), now.AddDays(-4), passwordHash),
			Create("priya@example.com", "Priya", "1998-08-30", "Female", "Pune", "B.Tech", now.AddDays(-24), null, passwordHash),
			Create("karan@example.com", "Karan", "1996-04-16", "Male", "Delhi", "MCA", now.AddDays(-22), now.AddDays(-6), passwordHash),
			Create("aisha@example.com", "Aisha", "1999-06-07", "Female", "Kochi", "MBA", now.AddDays(-20), now.AddDays(-1), passwordHash),
			Create("rohan@example.com", "Rohan", "1992-10-19", "Male", "Chennai", "PhD", now.AddDays(-18), now.AddDays(-12), passwordHash),
			Create("divya@example.com", "Divya", "1997-01-28", "Female", "Hyderabad", "M.Tech", now.AddDays(-17), now.AddDays(-7), passwordHash),
			Create("imran@example.com", "Imran", "1995-09-03", "Male", "Mumbai", "B.Tech", now.AddDays(-15), null, passwordHash),
			Create("lekha@example.com", "Lekha", "2001-03-22", "Female", "Kochi", "B.Tech", now.AddDays(-14), now.AddDays(-2), passwordHash),
			Create("suresh@example.com", "Suresh", "1991-07-11", "Male", "Bengaluru", "MBA", now.AddDays(-12), now.AddDays(-9), passwordHash),
			Create("fatima@example.com", "Fatima", "1998-12-25", "Female", "Delhi", "MCA", now.AddDays(-11), now.AddDays(-3), passwordHash),
			Create("naveen@example.com", "Naveen", "1994-02-08", "Male", "Pune", "M.Tech", now.AddDays(-9), now.AddDays(-1), passwordHash),
			Create("anita@example.com", "Anita", "1996-11-15", "Female", "Chennai", "PhD", now.AddDays(-8), null, passwordHash),
			Create("joseph@example.com", "Joseph", "1993-05-05", "Male", "Kochi", "B.Tech", now.AddDays(-7), now.AddDays(-4), passwordHash),
			Create("maya@example.com", "Maya", "1999-08-17", "Female", "Bengaluru", "MBA", now.AddDays(-6), now.AddDays(-2), passwordHash),
			Create("hari@example.com", "Hari", "1997-04-29", "Male", "Hyderabad", "MCA", now.AddDays(-5), now.AddDays(-1), passwordHash),
			Create("sneha@example.com", "Sneha", "2000-09-13", "Female", "Mumbai", "B.Tech", now.AddDays(-4), null, passwordHash),
			Create("omar@example.com", "Omar", "1995-06-20", "Male", "Delhi", "M.Tech", now.AddDays(-3), now.AddDays(-1), passwordHash),
			Create("rita@example.com", "Rita", "1992-01-02", "Female", "Pune", "PhD", now.AddDays(-2), now.AddDays(-1), passwordHash)
		};

		dbContext.Candidates.AddRange(candidates);
		await dbContext.SaveChangesAsync(cancellationToken);

		logger.LogInformation("Seeded {Count} sample candidates. Default password for seeded users: CsDemo#Safe9247", candidates.Count);
	}

	private static Candidate Create(
		string email,
		string name,
		string dateOfBirth,
		string gender,
		string location,
		string education,
		DateTimeOffset createdAt,
		DateTimeOffset? lastLoginAt,
		string passwordHash)
	{
		return new Candidate
		{
			Email = email,
			PasswordHash = passwordHash,
			Name = name,
			DateOfBirth = DateOnly.Parse(dateOfBirth),
			Gender = gender,
			Location = location,
			Education = education,
			CreatedAt = createdAt,
			LastLoginAt = lastLoginAt
		};
	}
}

public static class CandidateSeederExtensions
{
	public static async Task SeedCandidatesAsync(this IServiceProvider services)
	{
		using var scope = services.CreateScope();
		var seeder = scope.ServiceProvider.GetRequiredService<CandidateSeeder>();
		await seeder.SeedAsync();
	}
}

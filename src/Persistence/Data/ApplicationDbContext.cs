using CandidateSearch.Application.Interfaces;
using CandidateSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Persistence.Data;

public sealed class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
	: DbContext(options), IApplicationDbContext
{
	public DbSet<Candidate> Candidates => Set<Candidate>();

	protected override void OnModelCreating(ModelBuilder modelBuilder)
	{
		modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
		base.OnModelCreating(modelBuilder);
	}
}

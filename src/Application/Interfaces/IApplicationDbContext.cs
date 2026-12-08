using CandidateSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Application.Interfaces;

public interface IApplicationDbContext
{
	DbSet<Candidate> Candidates { get; }

	Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

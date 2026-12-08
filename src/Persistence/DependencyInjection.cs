using CandidateSearch.Application.Interfaces;
using CandidateSearch.Persistence.Data;
using CandidateSearch.Persistence.Seeding;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace CandidateSearch.Persistence;

public static class DependencyInjection
{
	public static IServiceCollection AddPersistence(this IServiceCollection services, IConfiguration configuration)
	{
		var connectionString = configuration.GetConnectionString("DefaultConnection")
			?? throw new InvalidOperationException("The DefaultConnection connection string is missing.");

		services.AddDbContext<ApplicationDbContext>(options => options.UseNpgsql(connectionString));
		services.AddScoped<IApplicationDbContext>(provider => provider.GetRequiredService<ApplicationDbContext>());
		services.AddScoped<CandidateSeeder>();

		return services;
	}
}

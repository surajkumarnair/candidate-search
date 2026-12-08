using System.Text;
using CandidateSearch.Application.Interfaces;
using CandidateSearch.Infrastructure.Identity;
using CandidateSearch.Infrastructure.Options;
using CandidateSearch.Infrastructure.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;

namespace CandidateSearch.Infrastructure;

public static class DependencyInjection
{
	private const int MinimumJwtKeyLengthInBytes = 32;

	public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
	{
		var jwtOptions = configuration.GetSection(JwtOptions.SectionName).Get<JwtOptions>()
			?? throw new InvalidOperationException("The Jwt settings are missing.");
		ValidateJwtKey(jwtOptions.Key);

		services.Configure<JwtOptions>(configuration.GetSection(JwtOptions.SectionName));
		services.AddSingleton<IDateTimeProvider, DateTimeProvider>();
		services.AddScoped<IJwtTokenService, JwtTokenService>();
		services.AddScoped<IPasswordHasher, PasswordHasher>();

		AddJwtAuthentication(services, jwtOptions);

		return services;
	}

	private static void ValidateJwtKey(string key)
	{
		if (Encoding.UTF8.GetByteCount(key) < MinimumJwtKeyLengthInBytes)
		{
			throw new InvalidOperationException(
				$"Jwt:Key must be at least {MinimumJwtKeyLengthInBytes} bytes long. Set it in user secrets or appsettings.");
		}
	}

	private static void AddJwtAuthentication(IServiceCollection services, JwtOptions jwtOptions)
	{
		services
			.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
			.AddJwtBearer(options =>
			{
				options.TokenValidationParameters = new TokenValidationParameters
				{
					ValidateIssuer = true,
					ValidateAudience = true,
					ValidateLifetime = true,
					ValidateIssuerSigningKey = true,
					ValidIssuer = jwtOptions.Issuer,
					ValidAudience = jwtOptions.Audience,
					IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtOptions.Key)),
					ClockSkew = TimeSpan.FromMinutes(1)
				};
			});

		services.AddAuthorization();
	}
}

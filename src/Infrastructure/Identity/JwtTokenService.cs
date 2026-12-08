using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using CandidateSearch.Application.Authentication.Models;
using CandidateSearch.Application.Interfaces;
using CandidateSearch.Infrastructure.Options;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace CandidateSearch.Infrastructure.Identity;

public sealed class JwtTokenService(
	IOptions<JwtOptions> options,
	IDateTimeProvider dateTimeProvider) : IJwtTokenService
{
	private readonly JwtOptions _jwtOptions = options.Value;

	public AccessTokenResult CreateAccessToken(int candidateId, string email)
	{
		var expiresAtUtc = dateTimeProvider.UtcNow.AddMinutes(_jwtOptions.AccessTokenMinutes);
		var expiresInSeconds = (int)(expiresAtUtc - dateTimeProvider.UtcNow).TotalSeconds;

		var token = new JwtSecurityToken(
			issuer: _jwtOptions.Issuer,
			audience: _jwtOptions.Audience,
			claims:
			[
				new Claim(ClaimTypes.NameIdentifier, candidateId.ToString()),
				new Claim(JwtRegisteredClaimNames.Sub, candidateId.ToString()),
				new Claim(ClaimTypes.Email, email)
			],
			expires: expiresAtUtc.UtcDateTime,
			signingCredentials: BuildSigningCredentials());

		var tokenText = new JwtSecurityTokenHandler().WriteToken(token);
		return new AccessTokenResult(tokenText, expiresInSeconds);
	}

	private SigningCredentials BuildSigningCredentials()
	{
		var keyBytes = Encoding.UTF8.GetBytes(_jwtOptions.Key);
		return new SigningCredentials(new SymmetricSecurityKey(keyBytes), SecurityAlgorithms.HmacSha256);
	}
}

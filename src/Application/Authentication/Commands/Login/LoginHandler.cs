using CandidateSearch.Application.Authentication.Models;
using CandidateSearch.Application.Common.Exceptions;
using CandidateSearch.Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Application.Authentication.Commands.Login;

public sealed class LoginHandler(
	IApplicationDbContext dbContext,
	IPasswordHasher passwordHasher,
	IJwtTokenService jwtTokenService,
	IDateTimeProvider dateTimeProvider) : IRequestHandler<LoginCommand, LoginResponse>
{
	private const string InvalidCredentialsMessage = "Invalid email or password.";

	public async Task<LoginResponse> Handle(LoginCommand request, CancellationToken cancellationToken)
	{
		var normalizedEmail = request.Email.Trim().ToLowerInvariant();

		var candidate = await dbContext.Candidates
			.FirstOrDefaultAsync(item => item.Email == normalizedEmail, cancellationToken);

		if (candidate is null || !passwordHasher.Verify(request.Password, candidate.PasswordHash))
		{
			throw new UnauthorizedException(InvalidCredentialsMessage);
		}

		candidate.LastLoginAt = dateTimeProvider.UtcNow;
		await dbContext.SaveChangesAsync(cancellationToken);

		var accessToken = jwtTokenService.CreateAccessToken(candidate.Id, candidate.Email);
		return new LoginResponse(accessToken.Token, accessToken.ExpiresInSeconds);
	}
}

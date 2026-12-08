using CandidateSearch.Application.Common.Exceptions;
using CandidateSearch.Application.Interfaces;
using CandidateSearch.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace CandidateSearch.Application.Authentication.Commands.Register;

public sealed class RegisterHandler(
	IApplicationDbContext dbContext,
	IPasswordHasher passwordHasher,
	IDateTimeProvider dateTimeProvider) : IRequestHandler<RegisterCommand, int>
{
	public async Task<int> Handle(RegisterCommand request, CancellationToken cancellationToken)
	{
		var normalizedEmail = request.Email.Trim().ToLowerInvariant();

		var emailAlreadyUsed = await dbContext.Candidates
			.AnyAsync(candidate => candidate.Email == normalizedEmail, cancellationToken);

		if (emailAlreadyUsed)
		{
			throw new ConflictException("An account with this email already exists.");
		}

		var candidate = new Candidate
		{
			Email = normalizedEmail,
			PasswordHash = passwordHasher.Hash(request.Password),
			Name = request.Name.Trim(),
			DateOfBirth = request.DateOfBirth,
			Gender = NormalizeTitleCase(request.Gender),
			Location = request.Location.Trim(),
			Education = NormalizeEducation(request.Education),
			CreatedAt = dateTimeProvider.UtcNow
		};

		dbContext.Candidates.Add(candidate);
		await dbContext.SaveChangesAsync(cancellationToken);

		return candidate.Id;
	}

	private static string NormalizeTitleCase(string value)
	{
		var trimmed = value.Trim();
		if (trimmed.Length == 0)
		{
			return trimmed;
		}

		return char.ToUpperInvariant(trimmed[0]) + trimmed[1..].ToLowerInvariant();
	}

	private static string NormalizeEducation(string education)
	{
		var trimmed = education.Trim();

		return trimmed.ToUpperInvariant() switch
		{
			"B.TECH" => "B.Tech",
			"M.TECH" => "M.Tech",
			"MBA" => "MBA",
			"MCA" => "MCA",
			"PHD" => "PhD",
			_ => trimmed
		};
	}
}

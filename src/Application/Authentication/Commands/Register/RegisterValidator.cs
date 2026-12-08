using FluentValidation;

namespace CandidateSearch.Application.Authentication.Commands.Register;

public sealed class RegisterValidator : AbstractValidator<RegisterCommand>
{
	private static readonly string[] AllowedEducations =
	[
		"B.Tech",
		"M.Tech",
		"MBA",
		"MCA",
		"PhD"
	];

	private static readonly string[] AllowedGenders =
	[
		"Male",
		"Female",
		"Other"
	];

	public RegisterValidator()
	{
		RuleFor(command => command.Email)
			.NotEmpty()
			.EmailAddress()
			.MaximumLength(256);

		RuleFor(command => command.Password)
			.NotEmpty()
			.MinimumLength(8)
			.Matches("[A-Z]").WithMessage("Password must contain at least one uppercase letter.")
			.Matches("[a-z]").WithMessage("Password must contain at least one lowercase letter.")
			.Matches("[0-9]").WithMessage("Password must contain at least one digit.")
			.Matches("[^a-zA-Z0-9]").WithMessage("Password must contain at least one special character.");

		RuleFor(command => command.Name)
			.NotEmpty()
			.MaximumLength(200);

		RuleFor(command => command.DateOfBirth)
			.Must(BeARealisticBirthDate)
			.WithMessage("Date of birth must be a realistic past date.");

		RuleFor(command => command.Gender)
			.NotEmpty()
			.Must(gender => AllowedGenders.Contains(gender, StringComparer.OrdinalIgnoreCase))
			.WithMessage($"Gender must be one of: {string.Join(", ", AllowedGenders)}.");

		RuleFor(command => command.Location)
			.NotEmpty()
			.MaximumLength(200);

		RuleFor(command => command.Education)
			.NotEmpty()
			.Must(education => AllowedEducations.Contains(education, StringComparer.OrdinalIgnoreCase))
			.WithMessage($"Education must be one of: {string.Join(", ", AllowedEducations)}.");
	}

	private static bool BeARealisticBirthDate(DateOnly dateOfBirth)
	{
		var today = DateOnly.FromDateTime(DateTime.UtcNow);
		var oldestAllowed = today.AddYears(-120);
		var youngestAllowed = today.AddYears(-16);

		return dateOfBirth >= oldestAllowed && dateOfBirth <= youngestAllowed;
	}
}

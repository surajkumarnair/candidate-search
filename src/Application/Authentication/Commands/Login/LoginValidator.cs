using FluentValidation;

namespace CandidateSearch.Application.Authentication.Commands.Login;

public sealed class LoginValidator : AbstractValidator<LoginCommand>
{
	public LoginValidator()
	{
		RuleFor(command => command.Email)
			.NotEmpty()
			.EmailAddress();

		RuleFor(command => command.Password)
			.NotEmpty();
	}
}

using MediatR;

namespace CandidateSearch.Application.Authentication.Commands.Register;

public sealed record RegisterCommand(
	string Email,
	string Password,
	string Name,
	DateOnly DateOfBirth,
	string Gender,
	string Location,
	string Education) : IRequest<int>;

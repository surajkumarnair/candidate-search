using CandidateSearch.Application.Authentication.Models;
using MediatR;

namespace CandidateSearch.Application.Authentication.Commands.Login;

public sealed record LoginCommand(string Email, string Password) : IRequest<LoginResponse>;

using CandidateSearch.Application.Authentication.Commands.Login;
using CandidateSearch.Application.Authentication.Commands.Register;
using CandidateSearch.Application.Authentication.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CandidateSearch.API.Controllers;

/// Register and login.
[ApiController]
[Route("api/auth")]
public sealed class AuthController(ISender sender) : ControllerBase
{
	/// Creates a new candidate account.
	[AllowAnonymous]
	[HttpPost("register")]
	[ProducesResponseType(typeof(object), StatusCodes.Status201Created)]
	[ProducesResponseType(StatusCodes.Status400BadRequest)]
	[ProducesResponseType(StatusCodes.Status409Conflict)]
	public async Task<IActionResult> Register(RegisterCommand command, CancellationToken cancellationToken)
	{
		var candidateId = await sender.Send(command, cancellationToken);
		return Created(string.Empty, new { id = candidateId });
	}

	/// Logs in and returns a JWT.
	[AllowAnonymous]
	[HttpPost("login")]
	[ProducesResponseType(typeof(LoginResponse), StatusCodes.Status200OK)]
	[ProducesResponseType(StatusCodes.Status400BadRequest)]
	[ProducesResponseType(StatusCodes.Status401Unauthorized)]
	public async Task<ActionResult<LoginResponse>> Login(LoginCommand command, CancellationToken cancellationToken)
	{
		var tokens = await sender.Send(command, cancellationToken);
		return Ok(tokens);
	}
}

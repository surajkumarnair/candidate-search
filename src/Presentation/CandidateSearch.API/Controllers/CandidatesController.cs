using CandidateSearch.Application.Candidates.Models;
using CandidateSearch.Application.Candidates.Queries.SearchCandidates;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CandidateSearch.API.Controllers;

/// Candidate search endpoints.
[ApiController]
[Authorize]
[Route("api/candidates")]
public sealed class CandidatesController(ISender sender) : ControllerBase
{
	/// Searches candidates with optional filters, sorting, and pagination.
	[HttpGet("search")]
	[ProducesResponseType(typeof(CandidateSearchResponse), StatusCodes.Status200OK)]
	[ProducesResponseType(StatusCodes.Status400BadRequest)]
	[ProducesResponseType(StatusCodes.Status401Unauthorized)]
	public async Task<ActionResult<CandidateSearchResponse>> Search(
		[FromQuery] SearchCandidatesQuery query,
		CancellationToken cancellationToken)
	{
		var result = await sender.Send(query, cancellationToken);
		return Ok(result);
	}
}

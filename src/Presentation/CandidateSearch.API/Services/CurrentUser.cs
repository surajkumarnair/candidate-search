using System.Security.Claims;
using CandidateSearch.Application.Interfaces;

namespace CandidateSearch.API.Services;

public sealed class CurrentUser(IHttpContextAccessor httpContextAccessor) : ICurrentUser
{
	public int? CandidateId
	{
		get
		{
			var value = httpContextAccessor.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier);
			return int.TryParse(value, out var candidateId) ? candidateId : null;
		}
	}
}

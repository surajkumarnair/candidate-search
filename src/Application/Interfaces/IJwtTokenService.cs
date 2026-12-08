using CandidateSearch.Application.Authentication.Models;

namespace CandidateSearch.Application.Interfaces;

public interface IJwtTokenService
{
	AccessTokenResult CreateAccessToken(int candidateId, string email);
}

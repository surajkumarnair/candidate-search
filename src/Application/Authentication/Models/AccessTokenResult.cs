namespace CandidateSearch.Application.Authentication.Models;

public sealed record AccessTokenResult(string Token, int ExpiresInSeconds);

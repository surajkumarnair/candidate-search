namespace CandidateSearch.Application.Authentication.Models;

public sealed record LoginResponse(string Token, int ExpiresIn);

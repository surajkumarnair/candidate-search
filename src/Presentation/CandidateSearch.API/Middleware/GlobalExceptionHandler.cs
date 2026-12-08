using CandidateSearch.Application.Common.Exceptions;
using FluentValidation;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace CandidateSearch.API.Middleware;

public sealed class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
	public async ValueTask<bool> TryHandleAsync(
		HttpContext httpContext,
		Exception exception,
		CancellationToken cancellationToken)
	{
		var problem = BuildProblem(exception);

		if (problem.Status == StatusCodes.Status500InternalServerError)
		{
			logger.LogError(exception, "An unexpected error occurred.");
		}

		httpContext.Response.StatusCode = problem.Status ?? StatusCodes.Status500InternalServerError;
		await httpContext.Response.WriteAsJsonAsync(problem, cancellationToken);

		return true;
	}

	private static ProblemDetails BuildProblem(Exception exception)
	{
		return exception switch
		{
			ValidationException validationException => BuildValidationProblem(validationException),
			NotFoundException => BuildProblem(StatusCodes.Status404NotFound, "Not found", exception.Message),
			UnauthorizedException => BuildProblem(StatusCodes.Status401Unauthorized, "Unauthorized", exception.Message),
			BadRequestException => BuildProblem(StatusCodes.Status400BadRequest, "Bad request", exception.Message),
			ConflictException => BuildProblem(StatusCodes.Status409Conflict, "Conflict", exception.Message),
			_ => BuildProblem(StatusCodes.Status500InternalServerError, "Server error", "An unexpected error occurred.")
		};
	}

	private static ValidationProblemDetails BuildValidationProblem(ValidationException exception)
	{
		var errors = exception.Errors
			.GroupBy(failure => failure.PropertyName)
			.ToDictionary(
				group => group.Key,
				group => group.Select(failure => failure.ErrorMessage).ToArray());

		return new ValidationProblemDetails(errors)
		{
			Status = StatusCodes.Status400BadRequest,
			Title = "Validation failed",
			Detail = "One or more fields are invalid."
		};
	}

	private static ProblemDetails BuildProblem(int statusCode, string title, string detail)
	{
		return new ProblemDetails
		{
			Status = statusCode,
			Title = title,
			Detail = detail
		};
	}
}

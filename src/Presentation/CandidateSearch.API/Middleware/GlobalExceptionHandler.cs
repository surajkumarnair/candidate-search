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
		var problem = BuildProblem(exception, httpContext);
		var statusCode = problem.Status ?? StatusCodes.Status500InternalServerError;

		LogException(exception, statusCode);

		httpContext.Response.StatusCode = statusCode;
		httpContext.Response.ContentType = "application/problem+json";
		await httpContext.Response.WriteAsJsonAsync(problem, cancellationToken);

		return true;
	}

	private void LogException(Exception exception, int statusCode)
	{
		if (statusCode >= StatusCodes.Status500InternalServerError)
		{
			logger.LogError(exception, "An unexpected error occurred.");
			return;
		}

		logger.LogWarning(exception, "Request failed with status {StatusCode}.", statusCode);
	}

	private static ProblemDetails BuildProblem(Exception exception, HttpContext httpContext)
	{
		var problem = exception switch
		{
			ValidationException validationException => BuildValidationProblem(validationException),
			NotFoundException => BuildProblem(StatusCodes.Status404NotFound, "Not found", exception.Message),
			UnauthorizedException => BuildProblem(StatusCodes.Status401Unauthorized, "Unauthorized", exception.Message),
			BadRequestException => BuildProblem(StatusCodes.Status400BadRequest, "Bad request", exception.Message),
			ConflictException => BuildProblem(StatusCodes.Status409Conflict, "Conflict", exception.Message),
			_ => BuildProblem(StatusCodes.Status500InternalServerError, "Server error", "An unexpected error occurred.")
		};

		problem.Instance = httpContext.Request.Path;
		problem.Extensions["traceId"] = httpContext.TraceIdentifier;

		return problem;
	}

	private static ValidationProblemDetails BuildValidationProblem(ValidationException exception)
	{
		var errors = exception.Errors
			.GroupBy(failure => string.IsNullOrWhiteSpace(failure.PropertyName) ? "request" : failure.PropertyName)
			.ToDictionary(
				group => group.Key,
				group => group.Select(failure => failure.ErrorMessage).Distinct().ToArray());

		return new ValidationProblemDetails(errors)
		{
			Status = StatusCodes.Status400BadRequest,
			Title = "Validation failed",
			Detail = errors.Values.SelectMany(messages => messages).FirstOrDefault()
				?? "One or more fields are invalid."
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

using CandidateSearch.API.Extensions;
using CandidateSearch.API.Middleware;
using CandidateSearch.API.Services;
using CandidateSearch.Application;
using CandidateSearch.Application.Interfaces;
using CandidateSearch.Infrastructure;
using CandidateSearch.Persistence;
using CandidateSearch.Persistence.Data;
using CandidateSearch.Persistence.Seeding;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUser, CurrentUser>();
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddPersistence(builder.Configuration);

builder.Services.AddControllers()
	.AddJsonOptions(options =>
		options.JsonSerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter()));
builder.Services.Configure<Microsoft.AspNetCore.Mvc.ApiBehaviorOptions>(options =>
{
	options.InvalidModelStateResponseFactory = context =>
	{
		var problem = new Microsoft.AspNetCore.Mvc.ValidationProblemDetails(context.ModelState)
		{
			Status = StatusCodes.Status400BadRequest,
			Title = "Validation failed",
			Detail = "One or more fields are invalid.",
			Instance = context.HttpContext.Request.Path
		};
		problem.Extensions["traceId"] = context.HttpContext.TraceIdentifier;

		return new Microsoft.AspNetCore.Mvc.BadRequestObjectResult(problem)
		{
			ContentTypes = { "application/problem+json" }
		};
	};
});
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();
builder.Services.AddApiSwagger();
builder.Services.AddCors(options =>
{
	options.AddPolicy("Frontend", policy =>
		policy.WithOrigins("http://localhost:3000", "http://127.0.0.1:3000")
			.AllowAnyHeader()
			.AllowAnyMethod());
});

var app = builder.Build();

await PrepareDatabaseAsync(app.Services);

app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
	app.UseSwagger();
	app.UseSwaggerUI();
}

app.UseCors("Frontend");
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();

static async Task PrepareDatabaseAsync(IServiceProvider services)
{
	using var scope = services.CreateScope();

	var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
	await dbContext.Database.MigrateAsync();

	var seeder = scope.ServiceProvider.GetRequiredService<CandidateSeeder>();
	await seeder.SeedAsync();
}

public partial class Program
{
}

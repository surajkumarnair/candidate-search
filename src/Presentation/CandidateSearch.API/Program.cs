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
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();
builder.Services.AddApiSwagger();

var app = builder.Build();

await PrepareDatabaseAsync(app.Services);

app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
	app.UseSwagger();
	app.UseSwaggerUI();
}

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

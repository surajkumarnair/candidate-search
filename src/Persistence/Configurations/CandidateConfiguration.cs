using CandidateSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CandidateSearch.Persistence.Configurations;

public sealed class CandidateConfiguration : IEntityTypeConfiguration<Candidate>
{
	public void Configure(EntityTypeBuilder<Candidate> builder)
	{
		builder.ToTable("candidates");

		builder.HasKey(candidate => candidate.Id);

		builder.Property(candidate => candidate.Email)
			.HasMaxLength(256)
			.IsRequired();

		builder.HasIndex(candidate => candidate.Email)
			.IsUnique();

		builder.Property(candidate => candidate.PasswordHash)
			.HasMaxLength(500)
			.IsRequired();

		builder.Property(candidate => candidate.Name)
			.HasMaxLength(200)
			.IsRequired();

		builder.Property(candidate => candidate.DateOfBirth)
			.HasColumnType("date")
			.IsRequired();

		builder.Property(candidate => candidate.Gender)
			.HasMaxLength(50)
			.IsRequired();

		builder.Property(candidate => candidate.Location)
			.HasMaxLength(200)
			.IsRequired();

		builder.Property(candidate => candidate.Education)
			.HasMaxLength(50)
			.IsRequired();

		builder.Property(candidate => candidate.CreatedAt)
			.IsRequired();

		builder.Property(candidate => candidate.LastLoginAt);
	}
}

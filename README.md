# Candidate Search

ASP.NET Core 8 Web API for candidate registration, JWT login, and database-level candidate search (filter, sort, paginate). Built with the same Clean Architecture style used in AppraisalHub, kept simple for readability.

Frontend is not included yet.

## Tech stack

- ASP.NET Core 8 Web API + Swagger
- Clean Architecture: Domain, Application, Infrastructure, Persistence, Presentation
- MediatR commands/queries, FluentValidation
- EF Core 8 + PostgreSQL (Npgsql)
- JWT Bearer auth, BCrypt password hashing

## Project structure

| Folder | What it holds |
| --- | --- |
| `src/Domain` | `Candidate` entity |
| `src/Application` | Register/login/search use cases, validation, interfaces |
| `src/Infrastructure` | JWT and BCrypt implementations |
| `src/Persistence` | EF Core DbContext, migrations, seed data |
| `src/Presentation/CandidateSearch.API` | Controllers, middleware, startup |

## Prerequisites

- .NET 8 SDK
- A PostgreSQL database you can reach over the network (local install is **not** required)

### PostgreSQL without installing software

If you cannot install PostgreSQL on your machine, use a free hosted database in the browser:

1. Create a free project at [Neon](https://neon.tech) (or Supabase / any Postgres host).
2. Copy the connection string they give you (it looks like `Host=...;Database=...;Username=...;Password=...` or a `postgresql://...` URI).
3. Put it in user secrets (see below). Do not commit real passwords.

The API still uses PostgreSQL via Npgsql — only the *host* changes.

## Setup

1. Set secrets (preferred) so passwords stay out of source control:

   ```powershell
   cd src\Presentation\CandidateSearch.API
   dotnet user-secrets init
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=YOUR_HOST;Port=5432;Database=neondb;Username=YOUR_USER;Password=YOUR_PASSWORD;SSL Mode=Require"
   dotnet user-secrets set "Jwt:Key" "a-long-dev-only-secret-key-at-least-32-chars"
   ```

   For Neon, open the dashboard → Connection details → use the Npgsql / .NET connection string (enable SSL).

2. Run the API:

   ```powershell
   dotnet run --project src\Presentation\CandidateSearch.API\CandidateSearch.API.csproj
   ```

   On first start the API applies migrations and seeds 25 sample candidates (password `Password@123`).

3. Open Swagger (check the console for the HTTPS port), for example `https://localhost:7xxx/swagger`.

## Main endpoints

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | No | Create account |
| `POST` | `/api/auth/login` | No | Get `{ token, expiresIn }` |
| `GET` | `/api/candidates/search` | Bearer JWT | Search candidates |

### Register body

```json
{
  "email": "user@example.com",
  "password": "Password@123",
  "name": "Anjali",
  "dateOfBirth": "1998-03-12",
  "gender": "Female",
  "location": "Kochi",
  "education": "M.Tech"
}
```

Profile fields beyond email/password are included so search works without a separate profile API.

### Search query parameters (all optional except paging defaults)

`page`, `pageSize`, `minAge`, `maxAge`, `gender`, `location`, `education` (comma-separated), `createdFrom`, `createdTo`, `lastLoginFrom`, `lastLoginTo`, `sortBy`, `sortOrder`

Example:

```
GET /api/candidates/search?education=B.Tech,M.Tech,MBA&minAge=25&maxAge=32&page=1&pageSize=20&sortBy=createdAt&sortOrder=desc
```

## Assumptions (where the brief was ambiguous)

- One `candidates` table holds both login credentials and profile fields.
- Age is derived from `date_of_birth`; age filters convert to birth-date bounds in SQL.
- Gender and location filters are case-insensitive exact matches.
- Education filter is a single SQL `IN (...)` from a comma-separated list. Stored values: `B.Tech`, `M.Tech`, `MBA`, `MCA`, `PhD`.
- Inclusive date filters: `createdFrom`/`createdTo` and `lastLoginFrom`/`lastLoginTo`.
- Candidates with `last_login_at = null` do **not** match last-login filters.
- Default sort when `sortBy`/`sortOrder` are omitted: `createdAt DESC`.
- Allowed `sortBy`: `createdAt`, `lastLoginAt`, `age`.
- The logged-in candidate is excluded in the EF/SQL query (`Id != current user`), not after loading results.
- Filtering, counting, sorting, and `Skip`/`Take` all run in PostgreSQL.

## Seeded users

All seeded accounts use password `Password@123`. Examples: `anjali@example.com`, `rahul@example.com`.

## Time spent / next steps

- Time spent: _fill in before submission_
- Next with more time: React UI, refresh tokens, docker-compose, search query unit tests, URL-synced filters

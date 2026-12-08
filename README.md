# Candidate Search

ASP.NET Core 8 Web API plus a React + TypeScript UI for candidate registration/login (JWT) and database-level candidate search (filter, sort, paginate). Backend follows the same Clean Architecture style used in AppraisalHub, kept simple for readability.

## Tech stack

**Backend**
- ASP.NET Core 8 Web API + Swagger
- Clean Architecture: Domain, Application, Infrastructure, Persistence, Presentation
- MediatR commands/queries, FluentValidation
- EF Core 8 + PostgreSQL (Npgsql)
- JWT Bearer auth, BCrypt password hashing

**Frontend**
- Vite + React + TypeScript
- React Router
- Plain `fetch` API client (JWT in `localStorage`)

## Project structure

| Folder | What it holds |
| --- | --- |
| `src/Domain` | `Candidate` entity |
| `src/Application` | Register/login/search use cases, validation, interfaces |
| `src/Infrastructure` | JWT and BCrypt implementations |
| `src/Persistence` | EF Core DbContext, migrations, seed data |
| `src/Presentation/CandidateSearch.API` | Controllers, middleware, startup |
| `frontend/` | React login + candidate search UI |

## Prerequisites

- .NET 8 SDK
- Node.js 18+ (for the frontend)
- A PostgreSQL database you can reach over the network (local install is **not** required)

### PostgreSQL without installing software

If you cannot install PostgreSQL on your machine, use a free hosted database in the browser:

1. Create a free project at [Neon](https://neon.tech) (or Supabase / any Postgres host).
2. Copy the connection string they give you.
3. Put it in user secrets (see below). Do not commit real passwords.

## Setup — Backend

1. Set secrets (preferred) so passwords stay out of source control:

   ```powershell
   cd src\Presentation\CandidateSearch.API
   dotnet user-secrets init
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=YOUR_HOST;Port=5432;Database=neondb;Username=YOUR_USER;Password=YOUR_PASSWORD;SSL Mode=Require"
   dotnet user-secrets set "Jwt:Key" "a-long-dev-only-secret-key-at-least-32-chars"
   ```

2. Run the API (HTTP profile used by the frontend):

   ```powershell
   $env:ASPNETCORE_ENVIRONMENT = "Development"
   dotnet run --project src\Presentation\CandidateSearch.API\CandidateSearch.API.csproj --urls http://127.0.0.1:5130
   ```

   On first start the API applies migrations and seeds 25 sample candidates (password `Password@123`).

3. Swagger: `http://127.0.0.1:5130/swagger`

CORS allows `http://localhost:5173` and `http://127.0.0.1:5173`.

## Setup — Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).  
API base URL comes from `frontend/.env.development` (`VITE_API_BASE_URL=http://127.0.0.1:5130`).

Seeded login for quick try: `anjali@example.com` / `Password@123`.

## Main API endpoints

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

### Search query parameters

`page`, `pageSize`, `minAge`, `maxAge`, `gender`, `location`, `education` (comma-separated), `createdFrom`, `createdTo`, `lastLoginFrom`, `lastLoginTo`, `sortBy`, `sortOrder`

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
- Frontend stores the JWT in `localStorage` and redirects to login on 401.

## Seeded users

All seeded accounts use password `Password@123`. Examples: `anjali@example.com`, `rahul@example.com`.

## Time spent / next steps

- Time spent: _fill in before submission_
- Next with more time: register UI, refresh tokens, docker-compose, search query unit tests, URL-synced filters, debounced search

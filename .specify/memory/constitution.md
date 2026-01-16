<!-- SYNC IMPACT REPORT
Version change: N/A -> 1.0.0
Modified principles: N/A
Added sections: All principles and sections from user input
Removed sections: Template placeholders
Templates requiring updates: N/A
Follow-up TODOs: None
-->

# Todo Full-Stack Web Application Constitution

## Core Principles

### Security-First Design
Security-first design with strict user isolation. All API access must be authenticated via JWT, and backend must never trust client-supplied user identity. Requests without valid JWT must return 401 Unauthorized, with no cross-user data access under any circumstance.

### Spec-Driven Development
Spec-driven development with zero manual coding. All functionality must be derived from written specs, with no implementation outside Claude Code + Spec-Kit Plus. All logic must trace back to specs and plans.

### Deterministic Reproducible Workflow
Deterministic, reproducible agentic workflow. All development processes must follow the spec → plan → tasks → implementation sequence to ensure consistency and traceability.

### Clear Separation of Concerns
Clear separation of concerns (frontend, backend, auth, data). Frontend and backend must communicate only via defined APIs, with no shared database sessions between frontend and backend.

### Production-Grade Architecture
Production-grade full-stack architecture. All task data must be persisted in PostgreSQL with no in-memory or temporary task storage, ensuring data persists correctly in Neon PostgreSQL.

## Additional Standards

### Technology Stack Requirements
- Frontend: Next.js 16+ using App Router
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT
- Environment-based secrets (BETTER_AUTH_SECRET required)

### Authentication & Security Standards
- Better Auth must issue JWT tokens on user login
- JWT must be attached using Authorization: Bearer header
- FastAPI must verify JWT signature and expiry
- Authenticated user_id must match URL user_id
- No cross-user data access under any circumstance

### Data & API Standards
- All task data must be persisted in PostgreSQL
- No in-memory or temporary task storage
- CRUD operations must be user-scoped
- Completion toggle must be idempotent
- API responses must be JSON-serializable
- Error responses must be explicit and consistent

### Frontend Standards
- Responsive UI across desktop and mobile
- Auth-aware API client with automatic JWT attachment
- UI must reflect backend state accurately
- No hardcoded user data or mock responses

## Development Workflow
- Implement all 5 Basic Level features
- Multi-user support is mandatory
- No manual coding or ad-hoc fixes
- Success criteria: Users can sign up, sign in, and manage tasks; each user only sees and modifies their own tasks; all endpoints are protected by JWT authentication; application functions end-to-end as a secure web app

## Governance
This constitution supersedes all other development practices. All implementations must comply with these principles. Amendments require documentation of the change, approval from project maintainers, and a migration plan for existing code. All pull requests and code reviews must verify compliance with these principles. Complexity must be justified against these core principles.

**Version**: 1.0.0 | **Ratified**: 2026-01-13 | **Last Amended**: 2026-01-13

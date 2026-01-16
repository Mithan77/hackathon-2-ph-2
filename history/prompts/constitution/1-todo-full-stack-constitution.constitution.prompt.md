---
id: 1
title: "Todo Full-Stack Constitution"
stage: constitution
date: "2026-01-13"
surface: "agent"
model: "default"
feature: "todo-app"
branch: "main"
user: "user"
command: "/sp.constitution"
labels: ["constitution", "spec", "todo-app"]
spec: null
ticket: null
adr: null
pr: null
outcome: "Successfully created project constitution based on provided principles"
evaluation: "Constitution template filled with specific principles and standards for the Todo Full-Stack Web Application"
---

# Prompt History Record: Todo Full-Stack Constitution

## PROMPT_TEXT

Project: Todo Full-Stack Web Application (Authentication, Backend API, Frontend)

Core principles:
- Security-first design with strict user isolation
- Spec-driven development with zero manual coding
- Deterministic, reproducible agentic workflow
- Clear separation of concerns (frontend, backend, auth, data)
- Production-grade full-stack architecture

Key standards:
- All functionality must be derived from written specs
- No implementation outside Claude Code + Spec-Kit Plus
- All API access must be authenticated via JWT
- Backend must never trust client-supplied user identity
- Task ownership must be enforced on every operation
- REST endpoints must follow consistent HTTP semantics
- Frontend and backend must communicate only via defined APIs

Technology standards:
- Frontend: Next.js 16+ using App Router
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT
- Environment-based secrets (BETTER_AUTH_SECRET required)

Authentication & Security standards:
- Better Auth must issue JWT tokens on user login
- JWT must be attached using Authorization: Bearer header
- FastAPI must verify JWT signature and expiry
- Authenticated user_id must match URL user_id
- Requests without valid JWT must return 401 Unauthorized
- No cross-user data access under any circumstance

Data & API standards:
- All task data must be persisted in PostgreSQL
- No in-memory or temporary task storage
- CRUD operations must be user-scoped
- Completion toggle must be idempotent
- API responses must be JSON-serializable
- Error responses must be explicit and consistent

Frontend standards:
- Responsive UI across desktop and mobile
- Auth-aware API client with automatic JWT attachment
- UI must reflect backend state accurately
- No hardcoded user data or mock responses

Constraints:
- Implement all 5 Basic Level features
- Multi-user support is mandatory
- No shared database sessions between frontend and backend
- No manual coding or ad-hoc fixes
- All logic must trace back to specs and plans

Success criteria:
- Users can sign up, sign in, and manage tasks
- Each user only sees and modifies their own tasks
- All endpoints are protected by JWT authentication
- Data persists correctly in Neon PostgreSQL
- Application functions end-to-end as a secure web app
- Entire development process is spec → plan → tasks → implementation

## RESPONSE_TEXT

Created a comprehensive constitution for the Todo Full-Stack Web Application based on the provided principles. The constitution includes:

1. Core principles: Security-first design, spec-driven development, deterministic workflow, separation of concerns, and production-grade architecture
2. Additional standards: Technology stack requirements, authentication & security standards, data & API standards, and frontend standards
3. Development workflow: Implementation requirements and success criteria
4. Governance: Amendment procedures and compliance requirements

The constitution has been saved to `.specify/memory/constitution.md` with version 1.0.0. Additionally, I've updated the template files to align with the new constitution:
- Updated plan-template.md to include constitution checks
- Updated spec-template.md to include specific functional requirements based on the principles
- Updated tasks-template.md to include technology-specific tasks and security considerations

The constitution will serve as the authoritative guide for all future development decisions in the project.
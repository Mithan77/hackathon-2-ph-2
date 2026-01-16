---

description: "Task list template for feature implementation"
---

# Tasks: Multi-User Task Management with Authentication

**Input**: Design documents from `/specs/001-multi-user-task-auth/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure with separate backend and frontend directories
- [X] T002 Initialize Python project with FastAPI, SQLModel, and Better Auth dependencies
- [X] T003 [P] Initialize Next.js 16+ project with App Router for frontend
- [X] T004 [P] Configure linting and formatting tools for both Python and JavaScript

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Setup Neon Serverless PostgreSQL database schema and migrations framework
- [X] T006 [P] Implement Better Auth authentication/authorization framework with JWT
- [X] T007 [P] Setup API routing and middleware structure for JWT verification
- [X] T008 Create base models/entities that all stories depend on using SQLModel
- [X] T009 Configure error handling and logging infrastructure
- [X] T010 Setup environment configuration management with BETTER_AUTH_SECRET
- [X] T011 [P] Implement user isolation mechanisms to prevent cross-user data access

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Registration and Authentication (Priority: P1) 🎯 MVP

**Goal**: Enable users to create accounts, log in, and securely access their personal task list with data isolation from other users

**Independent Test**: Can be fully tested by registering a new user, logging in, and verifying that a JWT token is issued and accepted by protected endpoints.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

- [ ] T012 [P] [US1] Contract test for auth endpoints in tests/contract/test_auth.py
- [ ] T013 [P] [US1] Integration test for user registration and login flow in tests/integration/test_auth_flow.py

### Implementation for User Story 1

- [X] T014 [P] [US1] Create User model in backend/src/models/user.py
- [X] T015 [P] [US1] Create UserBase schema in backend/src/models/user.py
- [X] T016 [US1] Implement authentication service in backend/src/services/auth.py
- [X] T017 [US1] Implement JWT verification middleware in backend/src/middleware/jwt_middleware.py
- [X] T018 [US1] Implement auth endpoints in backend/src/api/auth.py
- [X] T019 [US1] Add validation and error handling for auth endpoints
- [X] T020 [US1] Create frontend auth service in frontend/src/services/authService.ts
- [X] T021 [US1] Create ProtectedRoute component in frontend/src/components/ProtectedRoute.tsx
- [X] T022 [US1] Create login page in frontend/src/app/login/page.tsx
- [X] T023 [US1] Create signup page in frontend/src/app/signup/page.tsx
- [X] T024 [US1] Add JWT utility functions in frontend/src/utils/jwtUtils.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Task Management (Priority: P2)

**Goal**: Allow authenticated users to create, view, update, and delete their personal tasks with assurance that they can only see and modify their own tasks

**Independent Test**: Can be fully tested by creating tasks as one user, logging in as another user, and verifying that each user only sees their own tasks.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T025 [P] [US2] Contract test for task endpoints in tests/contract/test_tasks.py
- [ ] T026 [P] [US2] Integration test for task management flow in tests/integration/test_task_management.py

### Implementation for User Story 2

- [X] T027 [P] [US2] Create Task model in backend/src/models/task.py
- [X] T028 [P] [US2] Create TaskBase schema in backend/src/models/task.py
- [X] T029 [US2] Implement task service in backend/src/services/task_service.py
- [X] T030 [US2] Implement task endpoints in backend/src/api/tasks.py
- [X] T031 [US2] Add user isolation checks to task endpoints
- [X] T032 [US2] Add validation and error handling for task operations
- [X] T033 [US2] Create Task type definition in frontend/src/types/Task.ts
- [X] T034 [US2] Create TaskList component in frontend/src/components/TaskList.tsx
- [X] T035 [US2] Create TaskForm component in frontend/src/components/TaskForm.tsx
- [X] T036 [US2] Create dashboard page in frontend/src/app/dashboard/page.tsx
- [X] T037 [US2] Implement API client with JWT attachment in frontend/src/services/apiClient.ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Task Completion (Priority: P3)

**Goal**: Allow authenticated users to mark their tasks as complete or incomplete with assurance that only they can modify the completion status of their own tasks

**Independent Test**: Can be fully tested by creating tasks, marking them as complete/incomplete, and verifying the status updates correctly.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T038 [P] [US3] Contract test for task completion endpoint in tests/contract/test_task_completion.py
- [ ] T039 [P] [US3] Integration test for task completion flow in tests/integration/test_task_completion.py

### Implementation for User Story 3

- [X] T040 [P] [US3] Add toggle completion endpoint in backend/src/api/tasks.py
- [X] T041 [US3] Update task service with completion toggle functionality in backend/src/services/task_service.py
- [X] T042 [US3] Add completion-specific validation and error handling
- [X] T043 [US3] Update TaskList component to include completion toggling in frontend/src/components/TaskList.tsx
- [X] T044 [US3] Add optimistic UI updates for completion status in frontend components

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] Additional unit tests (if requested) in tests/unit/
- [ ] TXXX Security hardening
- [ ] TXXX Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for auth endpoints in tests/contract/test_auth.py"
Task: "Integration test for user registration and login flow in tests/integration/test_auth_flow.py"

# Launch all models for User Story 1 together:
Task: "Create User model in backend/src/models/user.py"
Task: "Create UserBase schema in backend/src/models/user.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
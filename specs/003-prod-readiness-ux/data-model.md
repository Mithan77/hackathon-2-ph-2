# Data Model: Production Readiness & User Experience

## Phase 1: Design & Contracts

### Entity: UI State
- **Fields**:
  - state_type (String): Type of UI state (loading, error, success, empty, normal)
  - message (String): Optional message to display to the user
  - action (String): Optional action to take (retry, navigate, etc.)
  - timestamp (DateTime): When the state was entered

- **Validation Rules**:
  - state_type must be one of the predefined values
  - message should be user-friendly and actionable
  - action should be valid and achievable

- **State Transitions**:
  - Normal → Loading (when initiating async operation)
  - Loading → Success (when operation completes successfully)
  - Loading → Error (when operation fails)
  - Loading → Empty (when operation completes but no data exists)
  - Error → Loading (when user retries operation)

### Entity: Auth State
- **Fields**:
  - status (String): Authentication status (authenticated, unauthenticated, token_expired)
  - user_id (UUID): ID of the authenticated user (if applicable)
  - token_expires_at (DateTime): Time when the current token expires
  - last_activity (DateTime): Last activity timestamp for session management

- **Validation Rules**:
  - status must be one of the predefined values
  - user_id must be valid when status is authenticated
  - token_expires_at must be in the future when status is authenticated

- **State Transitions**:
  - Unauthenticated → Authenticated (after successful login)
  - Authenticated → Token_Expired (when token expires)
  - Token_Expired → Unauthenticated (after failed refresh)
  - Authenticated → Unauthenticated (after logout)

### Entity: Environment Config
- **Fields**:
  - required_vars (List<String>): List of required environment variables
  - validation_rules (Dict<String, String>): Validation rules for each variable
  - startup_checks (List<String>): Checks to perform at startup
  - error_messages (Dict<String, String>): User-friendly error messages

- **Validation Rules**:
  - All required_vars must be present
  - Values must conform to validation_rules
  - startup_checks must pass before application starts

### Entity: User Feedback
- **Fields**:
  - type (String): Type of feedback (success, error, warning, info)
  - message (String): Message to display to the user
  - duration (Integer): Duration to display the message (in ms)
  - dismissible (Boolean): Whether the message can be dismissed by the user

- **Validation Rules**:
  - type must be one of the predefined values
  - message must be user-friendly and actionable
  - duration must be positive

- **State Transitions**:
  - Created → Displayed (when shown to user)
  - Displayed → Dismissed (when user dismisses or duration expires)

### Relationships
- UI State ↔ Auth State (UI state may change based on auth state)
- Environment Config → UI State (misconfiguration leads to error state)
- User Feedback → UI State (feedback affects UI state)
- Auth State → User Feedback (auth events trigger feedback)
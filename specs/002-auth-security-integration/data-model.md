# Data Model: JWT Authentication & Security Integration

## Phase 1: Design & Contracts

### Entity: JWT Token
- **Fields**:
  - header (JSON): Token header containing algorithm and token type
  - payload (JSON): Token claims including user identity and metadata
  - signature (String): Encrypted signature for token validation
  - expiration (DateTime): Time when token becomes invalid

- **Claims in Payload**:
  - sub (Subject): User ID (UUID) identifying the user
  - email (String): User's email address
  - exp (Expiration Time): Unix timestamp when token expires
  - iat (Issued At): Unix timestamp when token was issued
  - jti (JWT ID): Unique identifier for the token (optional)

- **Validation Rules**:
  - Token must have valid signature matching shared secret
  - Token must not be expired at time of request
  - Token must contain required claims (sub, exp)
  - Token subject (sub) must correspond to a valid user

### Entity: Authenticated Request Context
- **Fields**:
  - user_id (UUID): Extracted user identifier from JWT
  - email (String): Extracted user email from JWT
  - token_valid (Boolean): Whether the JWT signature is valid
  - token_expired (Boolean): Whether the JWT has expired
  - permissions (List<String>): User permissions (if applicable)

- **Validation Rules**:
  - Context must be created only from valid JWT tokens
  - User_id must correspond to an existing user in the system
  - Context must be validated before processing request

### Entity: Security Policy
- **Rules**:
  - All API endpoints require valid JWT token unless explicitly public
  - User ID from JWT must match resource owner in request path
  - Database queries must be filtered by authenticated user ID
  - Cross-user access attempts must be rejected with 403 Forbidden

- **Enforcement Points**:
  - API Gateway/Middleware: Token validation
  - Service Layer: User identity verification
  - Data Access Layer: Query filtering by user ID

### State Transitions
- Unauthenticated Request → Token Validation → Authenticated Request Context
- Valid Token → User Identity Extraction → Authorized Request Processing
- Invalid Token → Unauthorized Response (401)
- Valid Token + Insufficient Permissions → Forbidden Response (403)

### Relationships
- JWT Token → Authenticated Request Context (one-to-one for each request)
- Authenticated Request Context → Security Policy (validation relationship)
- Authenticated Request Context → User Entity (lookup relationship)
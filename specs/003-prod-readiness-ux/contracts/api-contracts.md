# API Contracts: Production Readiness & User Experience

## Enhanced Error Response Format

All error responses follow the format:
```json
{
  "detail": "User-friendly error message",
  "error_code": "SYSTEM_DEFINED_ERROR_CODE",
  "timestamp": "ISO 8601 formatted timestamp",
  "retry_after": "Optional - seconds to wait before retrying"
}
```

### Common Error Codes
- `AUTH_EXPIRED_TOKEN`: JWT token has expired
- `AUTH_INVALID_CREDENTIALS`: Invalid login credentials
- `AUTH_UNAUTHORIZED_ACCESS`: Attempted access to protected resource without valid token
- `VALIDATION_ERROR`: Request validation failed
- `RESOURCE_NOT_FOUND`: Requested resource does not exist
- `SERVER_ERROR`: Unexpected server error
- `RATE_LIMIT_EXCEEDED`: Too many requests from the same client
- `CONFIGURATION_ERROR`: Server misconfiguration

## Enhanced Success Response Format

All success responses follow the format:
```json
{
  "message": "User-friendly success message",
  "data": { ... }, // The actual response data
  "timestamp": "ISO 8601 formatted timestamp"
}
```

## Loading State Indicators

### API Response Headers
- `X-Processing-Time`: Time taken to process the request (for performance monitoring)
- `X-Request-ID`: Unique identifier for the request (for debugging)

## Environment Configuration Validation

### GET /api/config/health
Check system health and configuration
- Response: 200 OK {status: "healthy", timestamp: "...", config_valid: true/false}
- Used for startup validation and health checks

### GET /api/config/ready
Check if system is ready to serve requests
- Response: 200 OK {ready: true, timestamp: "...", details: {...}}
- Used for deployment readiness checks

## Error Handling Behavior Contracts

### 401 Unauthorized Responses
- All endpoints requiring authentication return 401 when JWT is missing, invalid, or expired
- Response: 401 {detail: "Session expired. Please log in again.", error_code: "AUTH_EXPIRED_TOKEN"}
- Frontend should redirect to login page and clear auth state

### 403 Forbidden Responses
- When authenticated user attempts to access another user's resources
- Response: 403 {detail: "Access to requested resource is forbidden", error_code: "AUTH_FORBIDDEN_ACCESS"}

### 422 Validation Error Responses
- When request data fails validation
- Response: 422 {detail: "Validation error", error_code: "VALIDATION_ERROR", errors: [...]}

### 500 Server Error Responses
- When unexpected server error occurs
- Response: 500 {detail: "An unexpected error occurred. Please try again later.", error_code: "SERVER_ERROR"}

## Frontend State Management Contracts

### Loading States
- API requests should include loading indicators in UI
- Long-running operations (>1s) should show progress indicators
- Skeleton screens should be shown during initial data loads

### Empty States
- When no tasks exist for a user, return empty array []
- Frontend should display friendly empty state message with possible actions

### Error States
- Network errors should show appropriate messaging
- Server errors should show user-friendly messages without exposing system details
- Retry mechanisms should be provided where appropriate

## Authentication State Contracts

### Token Expiration Handling
- When JWT expires during session, API returns 401
- Frontend detects 401 responses and redirects to login
- User context should be preserved where possible after re-authentication

### Logout Behavior
- POST /api/auth/logout clears server-side session (if applicable)
- Frontend clears local storage and redirects to login
- All pending requests should be cancelled on logout

## User Feedback Contracts

### Success Messages
- Successful operations return clear success messages
- Success messages should confirm what happened and next steps if applicable

### Error Messages
- Error messages should be user-friendly and actionable
- Technical details should be logged server-side but not exposed to users
- Provide guidance on how to resolve common errors
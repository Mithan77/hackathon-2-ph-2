# API Contracts: JWT Authentication & Security Integration

## Authentication Endpoints (Public - No JWT Required)

### POST /api/auth/register
Register a new user account
- Request: {email: string, password: string}
- Response: 201 Created {id: string, email: string} or 400/409 for errors

### POST /api/auth/login
Authenticate user and return JWT
- Request: {email: string, password: string}
- Response: 200 OK {access_token: string, token_type: "bearer"} or 401 for invalid credentials

### POST /api/auth/logout
Logout user (client-side token removal)
- Request: Headers: {Authorization: "Bearer {token}"}
- Response: 200 OK {} or 401 for invalid token

## Protected Endpoints (JWT Required)

### GET /api/tasks
Retrieve all tasks for the authenticated user
- Headers: {Authorization: "Bearer {valid_token}"}
- Response: 200 OK [{id: string, title: string, description: string, completed: boolean, created_at: datetime, updated_at: datetime}] or 401/403 for errors

### POST /api/tasks
Create a new task for the authenticated user
- Headers: {Authorization: "Bearer {valid_token}"}
- Request: {title: string, description?: string}
- Response: 201 Created {id: string, title: string, description: string, completed: boolean, created_at: datetime, updated_at: datetime, user_id: string} or 400/401/403 for errors

### GET /api/tasks/{id}
Retrieve a specific task by ID
- Headers: {Authorization: "Bearer {valid_token}"}
- Response: 200 OK {id: string, title: string, description: string, completed: boolean, created_at: datetime, updated_at: datetime, user_id: string} or 401/403/404 for errors

### PUT /api/tasks/{id}
Update a specific task by ID
- Headers: {Authorization: "Bearer {valid_token}"}
- Request: {title?: string, description?: string}
- Response: 200 OK {id: string, title: string, description: string, completed: boolean, created_at: datetime, updated_at: datetime, user_id: string} or 400/401/403/404 for errors

### DELETE /api/tasks/{id}
Delete a specific task by ID
- Headers: {Authorization: "Bearer {valid_token}"}
- Response: 204 No Content or 401/403/404 for errors

### PATCH /api/tasks/{id}/toggle-complete
Toggle the completion status of a specific task
- Headers: {Authorization: "Bearer {valid_token}"}
- Response: 200 OK {id: string, title: string, description: string, completed: boolean, created_at: datetime, updated_at: datetime, user_id: string} or 401/403/404 for errors

## Security Behavior Contracts

### Invalid JWT Token
- Any endpoint requiring authentication with invalid/expired JWT
- Response: 401 Unauthorized {detail: "Could not validate credentials"}

### Cross-User Access Attempt
- Authenticated user attempting to access another user's resources
- Response: 403 Forbidden {detail: "Access to requested resource is forbidden"}

### Missing JWT Token
- Any endpoint requiring authentication without Authorization header
- Response: 401 Unauthorized {detail: "Not authenticated"}

## Error Responses

All error responses follow the format:
```json
{
  "detail": "Error message"
}
```

### Common Error Codes
- 400: Bad Request (malformed request, validation error)
- 401: Unauthorized (missing or invalid JWT token)
- 403: Forbidden (attempting to access another user's resources)
- 404: Not Found (requested resource doesn't exist)
- 409: Conflict (resource already exists, e.g., duplicate email)
- 500: Internal Server Error (unexpected server error)
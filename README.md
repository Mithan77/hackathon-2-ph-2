# Todo Full-Stack Web Application

A production-ready, multi-user task management application with JWT-based authentication and responsive design.

## Features

- **Multi-user support**: Each user has their own task list with strict data isolation
- **JWT-based authentication**: Secure login and session management
- **Responsive design**: Works on desktop, tablet, and mobile devices
- **Full CRUD operations**: Create, read, update, and delete tasks
- **Task completion**: Mark tasks as complete/incomplete
- **Secure API**: All endpoints protected with JWT authentication
- **User-friendly UI**: Intuitive interface with loading states and error handling

## Prerequisites

- Node.js 18+ for the frontend
- Python 3.11+ for the backend
- Access to a PostgreSQL database (Neon Serverless recommended)
- Better Auth compatible environment

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and JWT secret
   ```

5. Run database migrations:
   ```bash
   alembic upgrade head
   ```

6. Start the backend server:
   ```bash
   uvicorn src.main:app --reload
 
   ```
   The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend  # From project root
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your backend API URL
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

## Configuration

### Environment Variables

#### Backend (.env)
- `DATABASE_URL`: Connection string for PostgreSQL database
- `BETTER_AUTH_SECRET`: Secret key for JWT signing (min 32 characters)
- `BETTER_AUTH_URL`: Base URL for the application (e.g., http://localhost:3000)

#### Frontend (.env.local)
- `NEXT_PUBLIC_API_BASE_URL`: Base URL for backend API (e.g., http://localhost:8000/api)

## Running the Application

1. Start the backend server (see above)
2. Start the frontend server (see above)
3. Open your browser to `http://localhost:3000`
4. Register a new account or log in with an existing account
5. Start managing your tasks!

## API Documentation

Once the backend is running, you can access the API documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Security Features

- All API endpoints require valid JWT tokens
- Users can only access and modify their own tasks
- JWT tokens are validated for expiration and authenticity
- Passwords are securely hashed using bcrypt
- Environment variables are validated at startup

## Architecture

The application follows a clean architecture with:
- **Frontend**: Next.js 16+ with App Router for responsive UI
- **Backend**: FastAPI with SQLModel for robust API handling
- **Database**: PostgreSQL for reliable data persistence
- **Authentication**: JWT-based with Better Auth principles
- **Security**: Strict user isolation enforced on every request

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify your PostgreSQL connection string is correct
   - Ensure your database is accessible from your network

2. **JWT Authentication Issues**
   - Confirm that `BETTER_AUTH_SECRET` is identical in both frontend and backend
   - Check that JWT tokens are being properly included in requests

3. **CORS Errors**
   - Verify that your frontend URL is included in the backend's CORS settings

4. **Environment Configuration Errors**
   - Ensure all required environment variables are set
   - Check that the application has access to necessary resources

## Production Deployment

For production deployment:
1. Use proper environment variables for production
2. Set up a reverse proxy (nginx, Apache)
3. Configure SSL certificates
4. Set up a process manager (PM2, systemd) for the backend
5. Use a database connection pooler for better performance

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
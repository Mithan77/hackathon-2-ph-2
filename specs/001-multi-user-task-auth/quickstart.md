# Quickstart Guide: Multi-User Task Management Application

## Overview
This guide will help you quickly set up and run the full-stack todo application with multi-user support and JWT-based authentication.

## Prerequisites
- Node.js 18+ for the frontend
- Python 3.11+ for the backend
- Access to Neon Serverless PostgreSQL database
- Better Auth compatible environment

## Setup Instructions

### 1. Clone and Navigate to Repository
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
- `DATABASE_URL`: Connection string for Neon Serverless PostgreSQL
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

## API Testing

Once the backend is running, you can test the API endpoints directly:
- Documentation available at `http://localhost:8000/docs` (Swagger UI)
- Alternative documentation at `http://localhost:8000/redoc` (Redoc)

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify your Neon PostgreSQL connection string is correct
   - Ensure your database is accessible from your network

2. **JWT Authentication Issues**
   - Confirm that `BETTER_AUTH_SECRET` is identical in both frontend and backend
   - Check that JWT tokens are being properly included in requests

3. **Cross-Origin Resource Sharing (CORS) Errors**
   - Verify that your frontend URL is included in the backend's CORS settings

4. **Migration Issues**
   - Run `alembic revision --autogenerate -m "initial"` to create new migration if needed
   - Run `alembic upgrade head` to apply pending migrations

## Next Steps

- Explore the API documentation at `/docs`
- Customize the UI components in the `frontend/src/components` directory
- Add additional task features like due dates, categories, or priorities
- Implement additional user management features
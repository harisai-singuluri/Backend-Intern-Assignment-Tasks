# Backend Developer Intern — Tasks Assignment

This project contains a backend (Node.js + Express + MongoDB) and a frontend (React) implementing:
- User registration & login (bcrypt + JWT)
- Role-based access (user/admin)
- CRUD APIs for Tasks (title, description, completed)
- API versioning (/api/v1), validation, centralized error handling
- Swagger docs available at /api-docs
- Docker & docker-compose for local run

## Quick start (docker)
1. Copy backend/.env.example to backend/.env and set JWT_SECRET if you want.
2. Run:
   ```
   docker-compose up --build
   ```
3. Backend: http://localhost:4000
   Swagger: http://localhost:4000/api-docs
4. Frontend: set REACT_APP_API_URL=http://localhost:4000/api/v1 and run in frontend/:
   ```
   npm install
   npm start
   ```

## What to submit
- GitHub repo with both backend/ and frontend/
- Swagger URL or Postman collection (included)
- Short scalability note included in SCALE.md


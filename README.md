# Movie Management API (Express + MongoDB)

A cleanly layered REST API with:
- Express handlers (Controller) -> Service -> DAO (Mongoose) layers
- Validation, error handling, and OpenAPI/Swagger auto-generation
- Unit/integration tests using Node's built-in `node:test` and `supertest`
- MongoDB via Mongoose, with a default in-memory DB for easy execution
- Environment-based configuration via dotenv (.env support)
- Dockerfile for containerized deployment

## Tech Stack
- Runtime: Node.js
- Web: Express
- DB: MongoDB (Mongoose), mongodb-memory-server (dev/test fallback)
- Docs: swagger-jsdoc + swagger-ui-express (OpenAPI 3)
- Tests: node:test + supertest
- Config: dotenv

## Endpoints

- GET /movies — List all movies (supports pagination via `page` and `limit`)
- GET /movies/{id} — Get a movie by ID  
- POST /movies — Create a new movie  
- PUT /movies/{id} — Update an existing movie  
- DELETE /movies/{id} — Delete movie by ID  
- Docs:
  - Swagger UI: GET /api-docs
  - OpenAPI JSON: GET /api-docs.json

### Pagination
`GET /movies` supports:
- `page` (integer, default 1, min 1)
- `limit` (integer, default 10, max 100)
Response includes:
\`\`\`
{
  "data": [ ... ],
  "meta": { "page": 1, "limit": 10, "total": 23, "totalPages": 3 }
}
\`\`\`

## Run locally 
1) Node.js 18+.  
2) Install deps for the server (if not using v0's inferred modules):
   - From project root:
     - cd server && npm install
3) Install root dev dependencies (required for tests at project root):
   - From project root: `npm install`
4) Create `.env` (optional). See `.env.example`. Typical vars:
   - `PORT=3001`
   - `MONGODB_URI=mongodb+srv://user:pass@cluster/db` (omit to use in-memory DB)
5) Start:  
   - From project root: `node server/index.js`  
     or inside server: `npm start`
6) Open http://localhost:3001/api-docs

## Run with Docker
- Build: `docker build -t movie-api .`
- Run (in-memory DB): `docker run -p 3001:3001 movie-api`
- Run with real Mongo:
  - `docker run -p 3001:3001 -e MONGODB_URI="mongodb+srv://user:pass@cluster/db" -e PORT=3001 movie-api`
- Swagger will be at http://localhost:3001/api-docs

## Tests
- Prerequisite (once): from project root, run `npm install` to install dev dependencies (e.g., supertest).
- From project root: `node --test scripts/run-tests.js`
- Or inside server: `npm test`
Tests spin up an in-memory MongoDB automatically and include CRUD, Swagger, and pagination coverage.

## Project Structure
- server/
  - config/db.js           # Mongo connection (real or in-memory)
  - models/movie.model.js  # Mongoose schema
  - dao/movie.dao.js       # Data access methods (paginated list)
  - services/movie.service.js
  - handlers/movie.handler.js
  - routes/movie.routes.js
  - middleware/{validate,error}.js
  - utils/app-error.js
  - openapi.js             # Swagger/OpenAPI setup
  - app.js                 # Express app wiring
  - index.js               # Server entry (port & DB connect + dotenv)
  - package.json           # server dependencies (type: module)
- scripts/
  - run-tests.js           # node:test + supertest
  - start-server.js        # convenience server start
- Dockerfile               # Production image for the API
- .env.example             # Example env vars
- .dockerignore            # Build context pruning

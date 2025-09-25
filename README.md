# CraftSets (minimal fullstack scaffold)

## Requirements
- Go 1.20+
- Node.js 18+
- pnpm/npm/yarn
- Docker & Docker Compose (optional)

## Run locally (dev)
### Backend
```
cd backend
go mod download
go run ./cmd/server
```
Server runs on :8080

### Frontend
```
cd frontend
npm install
npm run dev
```
Frontend runs on :5173

## Run with Docker Compose
```
docker-compose up --build
```

## Notes
- Admin password is set via `ADMIN_PASSWORD` env.
- This scaffold uses SQLite for simplicity.
- For production use Postgres, set `JWT_SECRET` properly and enable HTTPS.

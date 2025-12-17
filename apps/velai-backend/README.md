# Velai Backend

A Go-based backend API for the Velai application.

## Prerequisites

- Go 1.23 or higher
- Node.js (for Nx commands)

## Getting Started

### Install dependencies

```bash
nx run velai-backend:install
```

### Run the development server

```bash
nx serve velai-backend
```

The server will start on `http://localhost:8080`

### Build the application

```bash
nx build velai-backend
```

The compiled binary will be in `dist/apps/velai-backend/`

### Run tests

```bash
nx test velai-backend
```

### Format code

```bash
nx run velai-backend:fmt
```

### Tidy dependencies

```bash
nx run velai-backend:tidy
```

## API Endpoints

- `GET /api/v1/health` - Health check endpoint
- `GET /api/v1/` - Welcome message

## Project Structure

```
velai-backend/
├── cmd/
│   └── server/          # Application entry point
│       └── main.go
├── internal/
│   ├── handlers/        # HTTP request handlers
│   └── middleware/      # HTTP middleware (CORS, logging, etc.)
├── pkg/
│   └── config/          # Configuration management
├── go.mod               # Go module definition
└── project.json         # Nx project configuration
```

## Environment Variables

- `PORT` - Server port (default: 8080)
- `ENVIRONMENT` - Environment name (default: development)

## Technologies Used

- [Gorilla Mux](https://github.com/gorilla/mux) - HTTP router and URL matcher

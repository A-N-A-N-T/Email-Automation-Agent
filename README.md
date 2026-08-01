# Email Automation Agent

An AI-powered email automation platform that generates professional emails using a multi-agent LangGraph pipeline, connects to Gmail via OAuth, and lets users compose, review, and send emails — all from a beautiful dashboard.

## Architecture

```
┌──────────┐      ┌──────────────┐      ┌────────────────┐
│ Frontend │─────▶│   Backend    │─────▶│   AI Service   │
│  React   │ http │  Node.js     │ http │     Python     │
│  Vite    │ 5173 │  Express     │ 5000 │    FastAPI     │
└──────────┘      │  Mongoose    │      │    LangGraph   │
                  └──────┬───────┘      │    Mistral AI  │
                         │              └────────────────┘
                         ▼
                     MongoDB
```

## Prerequisites

- **Node.js** (v18+)
- **Python** (3.10+)
- **MongoDB** (local or Atlas)
- **Mistral AI API key** (or Gemini API key)

## Quick Start

### 1. Backend (Node.js/Express)

```bash
cd backend
cp .env.example .env   # Add your credentials
npm install
npm run dev             # Starts on http://localhost:5000
```

### 2. AI Service (Python/FastAPI)

```bash
cd ai-service
cp .env.example .env   # Add your LLM API key
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### 3. Frontend (React/Vite)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev             # Starts on http://localhost:5173
```

## Environment Variables

### Backend (`.env`)

| Variable | Description | Default |
|---|---|---|
| `PORT` | Backend port | `5000` |
| `MONGODB_URI` | MongoDB connection string | (required) |
| `JWT_SECRET` | JWT signing secret | (required) |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `FRONTEND_URL` | Frontend URL for redirects | `http://localhost:5173` |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | (required for Gmail) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | (required for Gmail) |
| `GOOGLE_REDIRECT_URI` | Google OAuth callback URL | `http://localhost:5000/api/v1/google/callback` |
| `AI_SERVICE_URL` | AI service URL | `http://127.0.0.1:8000` |

### AI Service (`.env`)

| Variable | Description | Default |
|---|---|---|
| `LLM_PROVIDER` | `mistral` or `gemini` | `mistral` |
| `MISTRAL_API_KEY` | Mistral AI API key | (required if mistral) |
| `GEMINI_API_KEY` | Google Gemini API key | (required if gemini) |
| `BACKEND_URL` | Backend URL | `http://localhost:5000` |

### Frontend (`.env`)

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api/v1` |

## API Endpoints

### Backend (`/api/v1`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/logout` | Logout user | Yes |
| GET | `/google/connect` | Redirect to Google OAuth | Yes |
| GET | `/google/callback` | Google OAuth callback | No |
| GET | `/email/profile` | Get Gmail profile | Yes |
| POST | `/email/send` | Send email via Gmail | Yes |
| POST | `/ai/generate-email` | Generate email with AI | Yes |
| POST | `/ai/send-email` | Send AI-generated email | Yes |
| GET | `/health` | Health check | No |

### AI Service (`/ai`)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/llm-test` | Test LLM connection |
| POST | `/generate-email` | Generate email via LangGraph pipeline |
| POST | `/send-email` | Send email via backend |

## AI Email Generation Pipeline

The AI service uses a **multi-agent LangGraph pipeline**:

1. **Planner Agent** — Analyzes the user's prompt to extract intent, tone, and recipient type
2. **Writer Agent** — Writes a polished email based on the plan
3. **Reviewer Agent** — Critiques the email (grammar, clarity, professionalism)
4. **Rewriter Agent** — Fixes issues flagged by the reviewer (loops with retry limit)

The pipeline automatically retries with feedback if the email isn't perfect, up to `max_retries`.

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project and enable the **Gmail API**
3. Create OAuth 2.0 credentials (Web application)
4. Add redirect URI: `http://localhost:5000/api/v1/google/callback`
5. Copy the Client ID and Client Secret into `backend/.env`

## Testing

```bash
# Backend
cd backend && npm run dev

# AI service
cd ai-service && python -m uvicorn main:app --host 0.0.0.0 --port 8000

# Frontend
cd frontend && npm run dev
```

Open `http://localhost:5173` and register your account.

## Security Notes

> **IMPORTANT**: Before going to production:
> 1. **Rotate ALL API keys** — The current `.env` files contain real secrets that were committed during development. Generate new ones.
> 2. Set `secure: true` on cookies when using HTTPS.
> 3. Use strong, unique `JWT_SECRET`.
> 4. Never commit `.env` files to version control (they are gitignored).

## Project Structure

```
├── backend/            # Node.js Express backend
│   └── src/
│       ├── config/     # Env & DB configuration
│       ├── middleware/ # Auth, error, validation
│       ├── modules/    # Feature modules
│       │   ├── auth/   # Register, login, JWT
│       │   ├── google/ # Gmail OAuth integration
│       │   ├── email/  # Send & profile routes
│       │   └── ai/     # AI proxy routes
│       └── shared/     # Shared constants & utils
├── frontend/           # React + Vite frontend
│   └── src/
│       ├── components/ # UI components
│       ├── pages/      # Login, Register, Dashboard
│       ├── redux/      # State management
│       ├── routes/     # Protected routes
│       └── services/   # API client services
└── ai-service/         # Python FastAPI AI service
    └── app/
        ├── agents/     # LangGraph agents
        ├── graph/      # Pipeline graph & routers
        ├── prompts/    # LLM prompts
        ├── schemas/    # Pydantic models
        ├── services/   # Business logic
        └── tools/      # Gmail tool integration
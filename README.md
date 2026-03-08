# 🤖 AI Chatbot

A modern, full-stack AI chatbot powered by a **local LLM** via [Ollama](https://ollama.ai). All conversations stay private — no API keys, no cloud, no data leaving your machine.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.1-000000?logo=flask&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-Gemma_3-purple)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Local AI Inference** | 100% offline — runs Gemma 3 via Ollama on your hardware |
| **Real-Time Streaming** | Server-Sent Events deliver token-by-token responses |
| **Modern Dark UI** | Glassmorphism, gradient accents, smooth animations |
| **Responsive Design** | Optimized for desktop, tablet, and mobile |
| **Modular Architecture** | Clean separation of concerns across frontend and backend |
| **Configurable** | All settings via environment variables |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, CSS3 Custom Properties, Inter font |
| Backend | Flask 3.1, Flask-CORS, python-dotenv |
| AI Engine | Ollama (Gemma 3 model) |
| Communication | HTTP + Server-Sent Events (SSE) |

---

## 📋 Prerequisites

- **Node.js** ≥ 16 & **npm** — [nodejs.org](https://nodejs.org/)
- **Python** ≥ 3.8 & **pip** — [python.org](https://www.python.org/downloads/)
- **Ollama** — [ollama.ai](https://ollama.ai/)

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Pranjal180206/chatbot.git
cd chatbot
```

### 2. Pull the AI model

```bash
ollama pull gemma3
```

### 3. Set up the backend

```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # edit .env if needed
python app.py
```

The API server starts at **http://localhost:8000**.

### 4. Set up the frontend

Open a **new terminal**:

```bash
cd frontend
npm install
cp .env.example .env.local   # edit if needed
npm start
```

The app opens at **http://localhost:3000**.

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `FLASK_DEBUG` | `false` | Enable Flask debug mode |
| `FLASK_HOST` | `0.0.0.0` | Server bind address |
| `FLASK_PORT` | `8000` | Server port |
| `CORS_ORIGINS` | `http://localhost:3000` | Allowed CORS origins (comma-separated) |
| `OLLAMA_HOST` | `http://localhost:11434` | Ollama API endpoint |
| `MODEL_NAME` | `gemma3` | LLM model to use |
| `MAX_PROMPT_LENGTH` | `4000` | Maximum allowed prompt length |
| `SYSTEM_PROMPT` | *(built-in)* | System instruction for the AI |

### Frontend (`frontend/.env.local`)

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_API_URL` | `http://localhost:8000` | Backend API base URL |

---

## 📁 Project Structure

```
chatbot/
├── backend/
│   ├── routes/
│   │   ├── __init__.py        # Blueprint registration
│   │   ├── chat.py            # POST /chat endpoint
│   │   └── health.py          # GET /health endpoint
│   ├── services/
│   │   ├── __init__.py
│   │   └── ollama_service.py  # Ollama LLM interaction layer
│   ├── utils/
│   │   ├── __init__.py
│   │   ├── errors.py          # Custom exceptions & error handlers
│   │   └── logger.py          # Structured logging setup
│   ├── app.py                 # Application factory
│   ├── config.py              # Environment-based configuration
│   ├── requirements.txt       # Pinned Python dependencies
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html         # SEO-optimized HTML shell
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInput.js       # Input field + send button
│   │   │   ├── MessageBubble.js   # Single message display
│   │   │   ├── TypingIndicator.js # Animated typing dots
│   │   │   └── WelcomeMessage.js  # Empty-state welcome
│   │   ├── constants/
│   │   │   └── index.js          # App-wide constants
│   │   ├── hooks/
│   │   │   └── useChat.js        # Chat state & logic hook
│   │   ├── services/
│   │   │   └── api.js            # Backend API service layer
│   │   ├── utils/
│   │   │   └── formatMessage.js  # Safe markdown formatter
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── Chat.js               # Main chat orchestrator
│   │   └── index.js
│   ├── package.json
│   └── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🔒 Security

- **No `dangerouslySetInnerHTML`** — all message rendering uses safe React elements
- **Input validation** — prompt length limits enforced on both client and server
- **Scoped CORS** — configurable allowed origins (no wildcard in production)
- **No exposed secrets** — all sensitive config via `.env` files (gitignored)
- **Structured error responses** — no stack traces leak to the client

---

## 🛣️ Future Improvements

- [ ] Conversation history persistence (localStorage or database)
- [ ] Multi-turn context (send previous messages for coherent conversations)
- [ ] Model selection dropdown (switch between Ollama models)
- [ ] User authentication for multi-user deployments
- [ ] Docker Compose for one-command deployment
- [ ] End-to-end and unit test suites
- [ ] Rate limiting on the chat endpoint
- [ ] WebSocket upgrade for lower-latency streaming

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](./LICENSE) for details.

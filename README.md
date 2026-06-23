# 🤖 AI-Powered Coding Mentor

> An intelligent full-stack code assistant that **teaches thinking**, not just answers.

Built with **FastAPI + LangChain + OpenAI** (backend) and **React + Vite + CodeMirror** (frontend).

---

## 🏗️ Project Structure

```
ai-coding-mentor/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── api/
│   │   │   └── routes.py        # /analyze and /chat endpoints
│   │   ├── core/
│   │   │   └── config.py        # Settings (OpenAI key, model, etc.)
│   │   └── services/
│   │       └── mentor_service.py # LangChain + prompt engineering
│   ├── requirements.txt
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── App.jsx              # Root component + state management
    │   ├── components/
    │   │   ├── Header.jsx       # Top navigation bar
    │   │   ├── ProblemPanel.jsx # Left: problem description
    │   │   ├── EditorPanel.jsx  # Center: CodeMirror editor
    │   │   └── AIPanel.jsx      # Right: AI analysis + chat
    │   ├── utils/
    │   │   ├── api.js           # Axios API calls
    │   │   └── constants.js     # Languages, actions, sample problems
    │   ├── index.css            # Global styles + markdown CSS
    │   └── main.jsx             # React entry
    ├── index.html
    ├── package.json
    └── vite.config.js           # Proxy → localhost:8000
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- OpenAI API Key

---

### 🐍 Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your OpenAI API key:
#   OPENAI_API_KEY=sk-...

# Start the server
uvicorn app.main:app --reload --port 8000
```

Backend runs at: http://localhost:8000
API docs at: http://localhost:8000/docs

---

### ⚛️ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: http://localhost:5173

---

## 🎯 Features

| Feature | Description |
|---|---|
| 📖 **Explain Code** | Line-by-line breakdown in plain English |
| 🐛 **Find Bug** | Detects syntax errors, logical bugs + fixes |
| ⚡ **Optimize** | Complexity analysis + optimized solution |
| 🧭 **Guide Me** | Socratic hints — teaches thinking, not answers |
| 💬 **Chat** | Contextual Q&A with full conversation memory |
| 🌐 **Multi-language** | Python, JavaScript, Java, C++ |
| 📝 **Sample Problems** | 3 built-in problems (Two Sum, Reverse String, Max Subarray) |

---

## 🔌 API Reference

### POST `/api/v1/analyze`
```json
{
  "problem": "Two Sum problem description",
  "code": "def two_sum(nums, target): ...",
  "language": "python",
  "action": "optimize"   // explain | findBug | optimize | guide
}
```

### POST `/api/v1/chat`
```json
{
  "problem": "...",
  "code": "...",
  "language": "python",
  "question": "Why is this O(n²)?",
  "history": [{"role": "user", "content": "..."}, ...]
}
```

---

## 🤝 Resume Bullet Points

> **AI-Powered Coding Mentor** — Full-stack AI learning tool
> - Developed with **FastAPI**, **LangChain**, and **Groq Llama 3** to deliver real-time coding guidance
> - Engineered 4 distinct prompt workflows: code explanation, bug detection, complexity optimization, and Socratic guidance
> - Built a **React + Vite** frontend with **CodeMirror 6** supporting Python, JS, Java, C++
> - Integrated local code execution sandbox with real-time Console Output panel directly on screen
> - Integrated contextual multi-turn chat with conversation history for personalized learning sessions

---

## 🔧 Environment Variables

| Variable | Default | Description |
|---|---|---|
| `OPENAI_API_KEY` | *(required)* | Your Groq (or OpenAI) API key |
| `MODEL_NAME` | `llama-3.3-70b-versatile` | Groq model to use |
| `TEMPERATURE` | `0.3` | Response creativity (0=deterministic) |

# Enterprise AI Customer Support Chatbot

An AI-powered customer support assistant that answers customer questions in real time, remembers the conversation, and keeps a professional tone. It is built with a Flask backend, the Groq LLM API, and a responsive HTML/CSS/JavaScript interface.

**Live demo:** _add your Vercel link here_

## Screenshots

| Chat interface | Conversation memory |
|---|---|
| ![Chat interface](screenshots/chat.png) | ![Memory](screenshots/memory.png) |

> Add your own screenshots to a `screenshots/` folder before submitting.

## Features

- **AI chat:** customers send a message and receive a context-aware reply from a Groq-hosted LLM.
- **Conversation memory:** the frontend sends the recent conversation with each request, so the assistant can follow up on earlier questions.
- **Professional persona:** a configurable system prompt sets the assistant's tone, scope, and escalation rules.
- **Error handling:** empty messages, oversized input, missing API keys, invalid keys, rate limits, and upstream API failures all return clear messages to the user.
- **Secure configuration:** secrets live in `.env`, which is excluded from Git. `.env.example` documents every setting.
- **Responsive UI:** works on desktop and mobile, with a typing indicator, keyboard shortcuts, and a "New chat" reset.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python, Flask |
| LLM | Groq API (`llama-3.3-70b-versatile` by default) |
| Config | python-dotenv |
| Frontend | HTML, CSS, vanilla JavaScript |
| Deployment | Vercel |

## Project Structure

```
enterprise-ai-chatbot/
├── app.py                # Flask server, Groq integration, error handling
├── requirements.txt      # Python dependencies
├── .env.example          # Template for environment variables
├── .gitignore            # Keeps .env and other local files out of Git
├── vercel.json           # Vercel deployment config
├── README.md
├── templates/
│   └── index.html        # Chat page
└── static/
    ├── style.css         # Styling
    └── script.js         # Chat logic and API calls
```

## How It Works

1. The user types a message in the browser. `script.js` validates it and appends it to the chat.
2. The browser sends `POST /api/chat` with the new message and the recent history.
3. `app.py` validates the input, builds the message list (system prompt, trimmed history, new message), and calls the Groq chat completion API.
4. The reply returns as JSON. The frontend displays it and saves the exchange to the history for the next turn.

Conversation memory is kept in the browser, so it works on serverless hosts like Vercel where server-side memory does not persist between requests. The server only keeps the last 20 messages and caps each message at 2,000 characters.

## Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/enterprise-ai-chatbot.git
cd enterprise-ai-chatbot
```

### 2. Create a virtual environment

```bash
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

```bash
cp .env.example .env        # Windows: copy .env.example .env
```

Open `.env` and add your Groq API key. You can create one for free at https://console.groq.com/keys.

```env
GROQ_API_KEY=your_real_key_here
```

### 5. Run the app

```bash
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Chat interface |
| `GET` | `/api/health` | Status check and whether the API key is configured |
| `POST` | `/api/chat` | Send a message and receive a reply |

**Request body (`/api/chat`):**

```json
{
  "message": "How do I reset my password?",
  "history": [
    { "role": "user", "content": "Hi" },
    { "role": "assistant", "content": "Hello! How can I help?" }
  ]
}
```

**Response:**

```json
{ "reply": "To reset your password, ...", "model": "llama-3.3-70b-versatile" }
```

**Error responses** include an `error` field with a readable message and an appropriate HTTP status (`400` for invalid input, `429` for rate limits, `500` for configuration problems, `502` for upstream failures).

## Deployment on Vercel

1. Push the project to GitHub. `.env` is ignored, so your key is not uploaded.
2. In Vercel, click **Add New → Project** and import the repository.
3. Under **Settings → Environment Variables**, add `GROQ_API_KEY` (and optionally `COMPANY_NAME` and `GROQ_MODEL`).
4. Deploy. Vercel uses `vercel.json` to run `app.py` as a Python function.

## Customizing the Assistant

Edit `SYSTEM_PROMPT` in `app.py` to change the persona, scope, or escalation policy. Set `COMPANY_NAME` in `.env` to brand the assistant. In a production setting, you would connect the assistant to your knowledge base or order system (for example with retrieval-augmented generation) so it answers from verified company data rather than general knowledge.

## Future Improvements

- Retrieval-augmented generation over FAQ and policy documents
- Human handoff with ticket creation
- Persistent conversation storage (PostgreSQL or Redis)
- User authentication and per-customer history
- Analytics dashboard for common questions and resolution rates

## Author

**Rameesha Fatima**, AI & Data Science learner, Karachi, Pakistan
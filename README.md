# Zyvora AI — Enterprise Customer Support Assistant

An intelligent, AI-powered customer support chatbot designed to deliver fast, context-aware, and professional customer interactions.

Zyvora AI combines a Flask backend with Groq-powered language models and a responsive web interface to create a smooth conversational support experience. It maintains recent conversation context, handles common customer queries, and provides clear responses through a modern chat interface.

**Live Demo:** [Add your Vercel deployment URL](https://vercel.com/)

**GitHub Repository:** [Add your repository URL](https://github.com/)

---

## Overview

Zyvora AI is an enterprise-style customer support assistant built to demonstrate how modern language models can improve digital customer interactions.

Users can ask questions, receive AI-generated responses, and continue conversations without losing recent context. The application uses a lightweight Flask API and a browser-based frontend, making it suitable for local development and serverless deployment.

## Key Features

- **AI-Powered Conversations** — Generates natural-language responses using the Groq API.
- **Context-Aware Chat** — Uses recent conversation history to support relevant follow-up questions.
- **Professional Assistant Persona** — Configurable system instructions define the assistant's tone and behavior.
- **Responsive Interface** — Designed to work across desktop and mobile screens.
- **Real-Time Interaction** — Sends messages asynchronously without reloading the page.
- **Typing Indicator** — Provides visual feedback while the assistant is generating a response.
- **New Chat Functionality** — Allows users to reset the current conversation.
- **Input Validation** — Handles empty and oversized messages.
- **Error Handling** — Provides readable feedback for API configuration issues, rate limits, and upstream failures.
- **Environment-Based Configuration** — Keeps sensitive API credentials outside the source code.

## Technology Stack

| Layer | Technology |
|---|---|
| Backend | Python, Flask |
| AI Integration | Groq API |
| Language Model | Llama 3.3 70B Versatile |
| Frontend | HTML5, CSS3, JavaScript |
| Configuration | Python-dotenv |
| API Communication | REST API, JSON |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## Application Architecture

```text
              USER
                |
                v
       Responsive Web Interface
          HTML / CSS / JS
                |
                v
          Flask REST API
                |
          Input Validation
                |
                v
       Conversation Context
                |
                v
           Groq API
                |
                v
         Language Model
                |
                v
       AI-Generated Response
                |
                v
        Chat Interface
```

## Project Structure

```text
enterprise-ai-chatbot/
│
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── vercel.json
├── README.md
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── screenshots/
    ├── chat.png
    └── conversation.png
```

## How It Works

1. The user enters a question through the Zyvora AI chat interface.
2. JavaScript validates the message and sends a POST request to `/api/chat`.
3. The request includes the new message and recent conversation history.
4. Flask validates the request and prepares the conversation messages.
5. The backend sends the conversation to the Groq API.
6. The language model generates a response.
7. Flask returns the response as JSON.
8. JavaScript displays the answer and updates the conversation history.

**Conversation Context:** Recent messages are maintained in the browser and sent with subsequent requests. This allows the assistant to understand follow-up questions without relying on persistent server-side memory.

## Screenshots

Add actual screenshots of your application inside the `screenshots/` folder.

| Chat Interface | Conversation |
|---|---|
| ![Zyvora AI Chat](screenshots/chat.png) | ![Zyvora AI Conversation](screenshots/conversation.png) |

## Getting Started

Follow these steps to run Zyvora AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/enterprise-ai-chatbot.git
cd enterprise-ai-chatbot
```

Replace `YOUR-USERNAME` with your GitHub username.

### 2. Create a Virtual Environment

**Windows:**

```powershell
python -m venv venv
venv\Scripts\activate
```

**macOS / Linux:**

```bash
python -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a local environment file:

```powershell
copy .env.example .env
```

Add your Groq API key to `.env`:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
COMPANY_NAME=Zyvora AI
```

Get your API key from [Groq Console](https://console.groq.com/keys).

**Security Note:** Never upload your real `.env` file or API key to GitHub.

### 5. Run the Application

```bash
python app.py
```

Open your browser:

```text
http://127.0.0.1:5000
```

## API Documentation

Zyvora AI exposes the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Loads the chatbot interface |
| GET | `/api/health` | Checks application and API configuration status |
| POST | `/api/chat` | Processes a message and returns an AI response |

### Chat Request

**Endpoint:** `POST /api/chat`

```json
{
  "message": "How can I reset my password?",
  "history": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hello! How can I help you?"
    }
  ]
}
```

### Successful Response

```json
{
  "reply": "You can reset your password through the account settings.",
  "model": "llama-3.3-70b-versatile"
}
```

The exact response depends on the model output and application implementation.

## Error Handling

The application is designed to handle common request and API failures with readable error responses.

| Status Code | Meaning |
|---|---|
| 400 | Invalid request or message |
| 429 | API rate limit reached |
| 500 | Server configuration or internal error |
| 502 | Upstream AI service failure |

## Deployment on Vercel

To deploy Zyvora AI:

1. Push the project to a GitHub repository.
2. Open [Vercel](https://vercel.com/).
3. Select **Add New → Project**.
4. Import your GitHub repository.
5. Configure the required environment variables:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
COMPANY_NAME=Zyvora AI
```

6. Verify the project configuration and deployment settings.
7. Deploy the application.
8. Open the generated deployment URL and test the chatbot.

**Important:** The Vercel deployment configuration must match the Flask application structure and runtime requirements.

## Security Considerations

- API credentials are stored in environment variables.
- `.env` should be excluded through `.gitignore`.
- `.env.example` provides a template without exposing secrets.
- User input is validated before processing.
- Conversation history should be limited to a reasonable size.
- API errors should be handled without exposing secret credentials.

## Future Enhancements

Potential improvements for future versions include:

- Retrieval-Augmented Generation (RAG) using company FAQs and support documents.
- Human support escalation and ticket creation.
- Persistent conversation storage using PostgreSQL or Redis.
- User authentication and customer-specific chat history.
- Admin dashboard and conversation analytics.
- Multilingual customer support.
- Knowledge-base integration for more reliable company-specific answers.

## Learning Outcomes

This project demonstrates practical implementation of:

- Flask backend development.
- REST API design and JSON communication.
- Large Language Model integration.
- Prompt engineering and assistant configuration.
- Conversation context management.
- Frontend and backend integration.
- Environment-based secret management.
- GitHub version control and deployment workflows.

## Author

**Rameesha Fatima**  
AI & Data Science Learner

[GitHub](https://github.com/Rameeshafatima-png)

[LinkedIn](https://www.linkedin.com/in/rameesha-fatima-821b43377/)

---

**Zyvora AI — Intelligent Conversations. Better Customer Experiences.**

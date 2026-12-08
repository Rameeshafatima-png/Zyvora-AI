import os

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request
from groq import APIError, AuthenticationError, Groq, RateLimitError

load_dotenv()

app = Flask(__name__)

MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")
COMPANY_NAME = os.getenv("COMPANY_NAME", "our company")
MAX_HISTORY_MESSAGES = 20   # how many prior messages the model sees
MAX_MESSAGE_CHARS = 2000    # guard against oversized input

SYSTEM_PROMPT = f"""You are the enterprise customer support assistant for {COMPANY_NAME}.

Your responsibilities:
- Answer customer questions politely, clearly, and accurately.
- Keep responses concise and easy to scan. Use short paragraphs or numbered steps when explaining a process.
- Use the conversation history to stay consistent and avoid asking for information the customer already gave.
- If you do not know an answer or lack access to account-specific data, say so honestly and offer the next best step, such as contacting a human support agent.
- Never invent order numbers, prices, policies, or account details.
- For billing disputes, account security issues, or legal matters, recommend contacting a human agent through the official support channel.
- Stay professional and empathetic, even when the customer is frustrated.
"""


def get_client():
    """Return a Groq client, or None when the API key is missing."""
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return None
    return Groq(api_key=api_key)


def build_messages(message, history):
    """Combine the system prompt, trimmed history, and the new user message."""
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    for item in history[-MAX_HISTORY_MESSAGES:]:
        if not isinstance(item, dict):
            continue
        role = item.get("role")
        content = item.get("content")
        # Only accept user/assistant turns from the client; never let it inject a system prompt.
        if role in ("user", "assistant") and isinstance(content, str) and content.strip():
            messages.append({"role": role, "content": content[:MAX_MESSAGE_CHARS]})

    messages.append({"role": "user", "content": message})
    return messages


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify(status="ok", model=MODEL, api_key_configured=bool(os.getenv("GROQ_API_KEY")))


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    history = data.get("history") or []

    if not isinstance(history, list):
        return jsonify(error="History must be a list of messages."), 400

    if not message:
        return jsonify(error="Please enter a message before sending."), 400

    if len(message) > MAX_MESSAGE_CHARS:
        return jsonify(error=f"Message is too long. Limit is {MAX_MESSAGE_CHARS} characters."), 400

    try:
        client = get_client()
    except Exception as exc:
        app.logger.exception("Could not create Groq client: %s", exc)
        return jsonify(error="Could not initialize the AI service. Check GROQ_API_KEY and installed packages."), 500

    if client is None:
        return jsonify(error="Server configuration error: GROQ_API_KEY is missing. Add it to your .env file."), 500

    messages = build_messages(message, history)

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=0.4,
            max_tokens=700,
        )
        reply = (response.choices[0].message.content or "").strip()
        if not reply:
            return jsonify(error="The assistant returned an empty response. Please try again."), 502
        return jsonify(reply=reply, model=MODEL)

    except AuthenticationError:
        app.logger.error("Groq rejected the API key.")
        return jsonify(error="The configured API key is invalid. Please check GROQ_API_KEY."), 500
    except RateLimitError:
        return jsonify(error="We are receiving too many requests right now. Please wait a moment and try again."), 429
    except APIError as exc:
        app.logger.error("Groq API error: %s", exc)
        return jsonify(error="The AI service is temporarily unavailable. Please try again shortly."), 502
    except Exception as exc:
        app.logger.exception("Unexpected error: %s", exc)
        return jsonify(error="An unexpected error occurred. Please try again."), 500

    

if __name__ == "__main__":
    app.run(debug=True, port=int(os.getenv("PORT", 5000)))
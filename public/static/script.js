const chatWindow = document.getElementById("chat-window");
const welcome = document.getElementById("welcome");
const examplesGrid = document.getElementById("examples");
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const resetBtn = document.getElementById("reset-btn");

const MAX_HISTORY = 20;

const EXAMPLES = [
  { icon: "🔑", title: "Password reset", text: "How do I reset my password?" },
  { icon: "📦", title: "Order tracking", text: "Where can I track my order?" },
  { icon: "💳", title: "Billing", text: "Why was I charged twice this month?" },
  { icon: "🔄", title: "Returns", text: "What is your return policy?" },
  { icon: "🚚", title: "Shipping", text: "How long does shipping usually take?" },
  { icon: "🛠️", title: "Technical issue", text: "The app keeps crashing on my phone. What should I do?" },
];

let history = [];   // [{ role, content }]
let busy = false;

/* ---------- Helpers ---------- */

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function scrollToBottom() {
  const main = document.querySelector(".main");
  main.scrollTop = main.scrollHeight;
}

function setBusy(state) {
  busy = state;
  sendBtn.disabled = state;
  input.disabled = state;
  document.querySelectorAll(".example-card").forEach((btn) => (btn.disabled = state));
}

function autoResize() {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 160) + "px";
}

function hideWelcome() {
  welcome.classList.add("hidden");
}

/* ---------- Rendering ---------- */

function createRow(role, isError = false) {
  const row = document.createElement("div");
  row.className = `message ${role}${isError ? " error" : ""}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "AI";

  const wrap = document.createElement("div");
  wrap.className = "msg-wrap";

  row.append(avatar, wrap);
  return { row, wrap };
}


function addMessage(role, content) {
    const row = document.createElement("div");
    row.className = `message-row ${role}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = role === "assistant" ? "Z" : "Y";

    const contentBox = document.createElement("div");
    contentBox.className = "message-content";

    const name = document.createElement("div");
    name.className = "message-name";
    name.textContent = role === "assistant" ? "Zyvora AI" : "You";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    if (role === "assistant" && window.marked) {
        bubble.innerHTML = marked.parse(content);
    } else {
        bubble.textContent = content;
    }

    contentBox.append(name, bubble);
    row.append(avatar, contentBox);
    messages.appendChild(row);

    messages.scrollTop = messages.scrollHeight;
}


function showTyping() {
  const { row, wrap } = createRow("assistant");
  row.classList.add("typing");
  wrap.innerHTML = '<div class="bubble"><span></span><span></span><span></span></div>';
  chatWindow.appendChild(row);
  scrollToBottom();
  return row;
}

function renderExamples() {
  examplesGrid.innerHTML = "";
  EXAMPLES.forEach((ex) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "example-card";

    const icon = document.createElement("div");
    icon.className = "example-icon";
    icon.textContent = ex.icon;

    const title = document.createElement("div");
    title.className = "example-title";
    title.textContent = ex.title;

    const text = document.createElement("div");
    text.className = "example-text";
    text.textContent = ex.text;

    card.append(icon, title, text);
    card.addEventListener("click", () => {
      if (busy) return;
      sendMessage(ex.text);
    });
    examplesGrid.appendChild(card);
  });
}

/* ---------- Core logic ---------- */

async function sendMessage(text) {
  hideWelcome();
  setBusy(true);
  addMessage("user", text);
  const typing = showTyping();

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, history }),
    });

    const data = await res.json().catch(() => ({}));
    typing.remove();

    if (!res.ok) {
      addMessage("assistant", data.error || `Something went wrong (status ${res.status}).`, true);
      return;
    }

    history.push({ role: "user", content: text });
    history.push({ role: "assistant", content: data.reply });
    history = history.slice(-MAX_HISTORY);

    addMessage("assistant", data.reply);
  } catch (err) {
    typing.remove();
    addMessage("assistant", "Network error. Please check your connection and try again.", true);
  } finally {
    setBusy(false);
    input.focus();
  }
}

function handleSubmit(event) {
  event.preventDefault();
  if (busy) return;

  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  input.value = "";
  autoResize();
  sendMessage(text);
}

function resetChat() {
  if (busy) return;
  history = [];
  chatWindow.innerHTML = "";
  welcome.classList.remove("hidden");
  input.focus();
}

/* ---------- Events ---------- */

form.addEventListener("submit", handleSubmit);
input.addEventListener("input", autoResize);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

resetBtn.addEventListener("click", resetChat);

/* ---------- Init ---------- */

renderExamples();
input.focus();
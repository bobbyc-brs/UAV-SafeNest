Here’s a complete `README.md` for your SkyNest chatbot backend, designed to onboard new developers quickly and clearly:

```markdown
# 🛩️ SkyNest Chatbot Backend

SkyNest is a secure, intelligent chatbot backend that answers questions about our UAV child transport service. It uses structured documentation (in LaTeX) and integrates with the Perplexity API to provide accurate, context-aware responses to parents, schools, and curious users.

---

## 🚀 Features

- Parses LaTeX documentation into searchable sections
- Answers user questions using local documentation or Perplexity API fallback
- Secure API key handling via `.env`
- Simple Express-based architecture
- Ready to connect to a React frontend

---

## 📁 Project Structure

```
sky-nest-backend/
├── .env                      # Contains PERPLEXITY_API_KEY
├── index.js                 # Server entry point
├── routes/
│   └── chat.js              # Chat endpoint
├── services/
│   ├── perplexity.js        # Perplexity API wrapper
│   └── docSearch.js         # Local documentation search
├── utils/
│   └── latexParser.js       # Parses LaTeX into sections
├── data/
│   └── policy_manual.tex    # Source documentation
```

---

## 🧑‍💻 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-org/sky-nest-backend.git
cd sky-nest-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your `.env` file

Create a `.env` file in the root directory:

```env
PERPLEXITY_API_KEY=your_perplexity_api_key_here
```

### 4. Start the server

```bash
node index.js
```

Server runs on `http://localhost:3000`

---

## 🧪 Testing the Chat Endpoint

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How are parents billed if they miss the release window?"}'
```

---

## 🧠 How It Works

1. User sends a question to `/api/chat`
2. Server searches parsed LaTeX documentation for relevant answers
3. If no match is found, it queries the Perplexity API
4. Response is returned with a `source` tag: `local` or `perplexity`

---

## 🛡️ Security Notes

- API key is stored securely in `.env`
- Do not expose the key in frontend code
- Rate limiting and logging can be added for production use

---

## 🧩 Optional Enhancements

- Add semantic search with embeddings (e.g., FAISS, OpenAI)
- Deploy to Render, Railway, or Fly.io
- Add logging and analytics
- Connect to React frontend (see `sky-nest-client`)

---

## 📄 License

MIT License — feel free to fork, extend, and contribute.

---

## 🤝 Contributors

- Bobby — Founder, Architect, and Visionary
- [Your Name Here] — Developer

---

Let me know if you'd like a matching README for the React frontend or deployment instructions next.
```
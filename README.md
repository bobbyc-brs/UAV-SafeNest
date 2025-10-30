Absolutely, Bobby. Here's a comprehensive `README.md` for the entire SkyNest project — covering the purpose, architecture, frontend, backend, setup instructions, and developer onboarding.

---

```markdown
# 🛩️ SkyNest: UAV Child Transport Assistant

SkyNest is a smart, secure, and scalable chatbot system designed to support a UAV-based child transport service. It answers questions from parents, schools, and curious users using structured documentation and AI-powered reasoning.

The system includes:
- A React frontend for user interaction
- A Node.js backend for documentation search and Perplexity API integration
- Semantic search powered by Cohere embeddings
- LaTeX-based documentation for policies, operations, and billing

---

## 🎯 Purpose

SkyNest aims to:
- Provide instant, accurate answers about UAV child transport policies
- Help parents and schools understand billing, safety, and scheduling
- Use AI to enhance trust and accessibility in autonomous transport

---

## 🧱 Architecture Overview

```
sky-nest/
├── sky-nest-client/       # React frontend
├── sky-nest-backend/      # Node.js backend
│   ├── data/              # LaTeX documentation + embeddings
│   ├── routes/            # Chat endpoint
│   ├── services/          # Perplexity + semantic search
│   ├── utils/             # LaTeX parser
│   └── scripts/           # Embedding generator
```

---

## 🌐 Frontend: `sky-nest-client`

### Features
- Chat interface for asking questions
- Displays responses from documentation or Perplexity
- Shows source of each answer (`local`, `semantic`, or `perplexity`)

### Setup

```bash
cd sky-nest-client
npm install
npm start
```

Frontend runs on `http://localhost:3001` by default.

---

## 🔧 Backend: `sky-nest-backend`

### Features
- Parses LaTeX documentation into searchable sections
- Uses Cohere embeddings for semantic search
- Falls back to Perplexity API for broader reasoning
- Secure API key handling via `.env`

### Setup

```bash
cd sky-nest-backend
npm install
```

Create a `.env` file:

```env
COHERE_API_KEY=your_cohere_api_key
PERPLEXITY_API_KEY=your_perplexity_api_key
```

Generate embeddings:

```bash
node scripts/embedDocs.js
```

Start the server:

```bash
node index.js
```

Backend runs on `http://localhost:3000`

---

## 🔄 How It Works

1. User sends a question via the frontend
2. Backend checks for semantic match in LaTeX documentation
3. If match found → returns answer from docs
4. If no match → sends query to Perplexity API
5. Response is returned with source tag

---

## 🧪 Testing

### Chat Endpoint

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What happens if parents miss the release window?"}'
```

---

## 🛡️ Security Notes

- API keys are stored securely in `.env`
- Never expose keys in frontend code
- Rate limiting and logging recommended for production

---

## 🧩 Future Enhancements

- Deploy backend to Render or Railway
- Add voice input to frontend
- Integrate Pinecone or FAISS for scalable vector search
- Add admin dashboard for analytics and feedback

---

## 📄 License

MIT License — open for contribution and extension.

---

## 🤝 Contributors

- Bobby — Founder, Architect, and Visionary
- [Your Name Here] — Developer

---

## 📬 Contact

For questions, ideas, or collaboration:
📧 support@skynest.ai (placeholder)

```

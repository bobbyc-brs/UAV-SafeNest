Here’s how to integrate Cohere embeddings into your SkyNest Node.js backend for semantic search. This setup will let you embed your LaTeX documentation and user queries, then match them using cosine similarity.

---

## 🧱 Step-by-Step Setup

### 1. 📦 Install Cohere SDK

```bash
npm install cohere-ai
```

---

### 2. 🔑 Add to `.env`

```env
COHERE_API_KEY=your_cohere_api_key_here
```

---

### 3. 🧠 Embed Documentation (`scripts/embedDocs.js`)

```js
const fs = require('fs');
const path = require('path');
const cohere = require('cohere-ai');
const { parseLatexToSections } = require('../utils/latexParser');

cohere.init(process.env.COHERE_API_KEY);

async function embedDocs() {
  const doc = parseLatexToSections(path.join(__dirname, '../data/policy_manual.tex'));
  const sections = Object.entries(doc).map(([section, content]) => `${section}: ${content}`);

  const response = await cohere.embed({
    texts: sections,
    model: 'embed-english-v3.0',
  });

  const embeddings = sections.map((text, i) => ({
    section: text.split(':')[0],
    content: text.split(':').slice(1).join(':').trim(),
    embedding: response.body.embeddings[i],
  }));

  fs.writeFileSync('./data/embeddings.json', JSON.stringify(embeddings, null, 2));
  console.log('Embeddings saved.');
}

embedDocs();
```

---

### 4. 🔍 Semantic Search (`services/semanticSearch.js`)

```js
const fs = require('fs');
const cohere = require('cohere-ai');
cohere.init(process.env.COHERE_API_KEY);

const embeddings = JSON.parse(fs.readFileSync('./data/embeddings.json'));

function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (normA * normB);
}

async function semanticSearch(query) {
  const response = await cohere.embed({
    texts: [query],
    model: 'embed-english-v3.0',
  });

  const queryEmbedding = response.body.embeddings[0];
  const scored = embeddings.map(e => ({
    section: e.section,
    content: e.content,
    score: cosineSimilarity(queryEmbedding, e.embedding),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored[0].score > 0.8 ? scored[0] : null;
}

module.exports = { semanticSearch };
```

---

### 5. 🔄 Update Chat Route (`routes/chat.js`)

```js
const { semanticSearch } = require('../services/semanticSearch');

router.post('/', async (req, res) => {
  const { message } = req.body;

  const semanticHit = await semanticSearch(message);
  if (semanticHit) {
    return res.json({ source: 'semantic', response: semanticHit.content });
  }

  const perplexityResponse = await askPerplexity(message);
  res.json({ source: 'perplexity', response: perplexityResponse.answer });
});
```

---

## ✅ Next Steps
- Run `node scripts/embedDocs.js` to generate embeddings
- Test with real queries
- Tune similarity threshold (e.g., 0.8) for best results

Would you like help setting up FAISS or Pinecone for scalable vector storage next? Or want to add semantic search to your README?
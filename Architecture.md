Absolutely — here’s a solid Node.js starter architecture for your chatbot that uses your LaTeX documentation and integrates with the Perplexity API.

---

## 🧱 Project Structure

```
uav-chatbot/
├── server/
│   ├── index.js              # Express server
│   ├── routes/
│   │   └── chat.js           # Chat endpoint
│   ├── services/
│   │   ├── perplexity.js     # Perplexity API wrapper
│   │   └── docSearch.js      # Local doc search logic
│   └── utils/
│       └── latexParser.js    # LaTeX to JSON parser
├── data/
│   └── policy_manual.tex     # Your LaTeX documentation
├── client/                   # Optional frontend (React, etc.)
├── .env
├── package.json
└── README.md
```

---

## ⚙️ 1. Install Dependencies

```bash
npm init -y
npm install express axios dotenv body-parser
```

---

## 🧠 2. Perplexity API Wrapper (`services/perplexity.js`)

```js
const axios = require('axios');

const askPerplexity = async (query) => {
  const response = await axios.post(
    'https://api.perplexity.ai/v1/query',
    { query },
    { headers: { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}` } }
  );
  return response.data;
};

module.exports = { askPerplexity };
```

---

## 📄 3. LaTeX Parser (Basic) (`utils/latexParser.js`)

```js
const fs = require('fs');

function parseLatexToSections(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const sections = {};
  const regex = /\\section\{(.+?)\}([\s\S]*?)(?=\\section|\Z)/g;

  let match;
  while ((match = regex.exec(content)) !== null) {
    const title = match[1].trim();
    const body = match[2].replace(/\\subsection\{.*?\}/g, '').replace(/\\begin\{.*?\}[\s\S]*?\\end\{.*?\}/g, '').trim();
    sections[title] = body;
  }

  return sections;
}

module.exports = { parseLatexToSections };
```

---

## 🔍 4. Local Search (`services/docSearch.js`)

```js
const { parseLatexToSections } = require('../utils/latexParser');
const path = require('path');

const doc = parseLatexToSections(path.join(__dirname, '../data/policy_manual.tex'));

function searchDocs(query) {
  const results = [];

  for (const [section, content] of Object.entries(doc)) {
    if (content.toLowerCase().includes(query.toLowerCase()) || section.toLowerCase().includes(query.toLowerCase())) {
      results.push({ section, content });
    }
  }

  return results;
}

module.exports = { searchDocs };
```

---

## 💬 5. Chat Route (`routes/chat.js`)

```js
const express = require('express');
const router = express.Router();
const { searchDocs } = require('../services/docSearch');
const { askPerplexity } = require('../services/perplexity');

router.post('/', async (req, res) => {
  const { message } = req.body;

  const localHits = searchDocs(message);
  if (localHits.length > 0) {
    return res.json({ source: 'local', response: localHits[0].content });
  }

  const perplexityResponse = await askPerplexity(message);
  res.json({ source: 'perplexity', response: perplexityResponse.answer });
});

module.exports = router;
```

---

## 🚀 6. Express Server (`server/index.js`)

```js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const chatRoute = require('./routes/chat');

const app = express();
app.use(bodyParser.json());

app.use('/api/chat', chatRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

---

## 🧪 7. Test It

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How are parents charged if they miss the pickup window?"}'
```

---

Would you like me to help scaffold a simple React frontend or add semantic search with embeddings next?
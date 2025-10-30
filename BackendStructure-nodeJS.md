Perfect, Bobby. Here's a clean and secure Node.js backend setup for your SkyNest chatbot, using Express and expecting the Perplexity API key via the `PERPLEXITY_API_KEY` environment variable.

---

## 🧱 Project Structure

```
sky-nest-backend/
├── .env
├── package.json
├── index.js
├── routes/
│   └── chat.js
├── services/
│   ├── perplexity.js
│   └── docSearch.js
├── utils/
│   └── latexParser.js
├── data/
│   └── policy_manual.tex
```

---

## ⚙️ 1. Setup

```bash
mkdir sky-nest-backend
cd sky-nest-backend
npm init -y
npm install express axios dotenv body-parser
```

Create a `.env` file:

```env
PERPLEXITY_API_KEY=your_actual_api_key_here
```

---

## 🚀 2. Server Entry Point (`index.js`)

```js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const chatRoute = require('./routes/chat');

const app = express();
app.use(bodyParser.json());

app.use('/api/chat', chatRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SkyNest backend running on port ${PORT}`));
```

---

## 💬 3. Chat Route (`routes/chat.js`)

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

## 🔍 4. Local Doc Search (`services/docSearch.js`)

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

## 📄 5. LaTeX Parser (`utils/latexParser.js`)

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

## 🔑 6. Perplexity API Wrapper (`services/perplexity.js`)

```js
const axios = require('axios');

const askPerplexity = async (query) => {
  try {
    const response = await axios.post(
      'https://api.perplexity.ai/v1/query',
      { query },
      { headers: { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}` } }
    );
    return response.data;
  } catch (error) {
    console.error('Perplexity API error:', error.message);
    return { answer: 'Sorry, I couldn’t reach Perplexity at the moment.' };
  }
};

module.exports = { askPerplexity };
```

---

## 🧪 7. Test It

Start the server:

```bash
node index.js
```

Then test with:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How are parents billed if they miss the release window?"}'
```


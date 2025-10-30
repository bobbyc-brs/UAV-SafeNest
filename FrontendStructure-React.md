Perfect, Bobby — “SkyNest” is a strong, evocative name. Let’s build a simple React frontend that connects to your Node.js chatbot backend.

---

## 🧱 Project Structure (Frontend)

```
sky-nest-client/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── ChatBox.js
│   ├── api.js
│   └── index.js
├── package.json
└── README.md
```

---

## ⚙️ 1. Setup

```bash
npx create-react-app sky-nest-client
cd sky-nest-client
npm install axios
```

---

## 💬 2. ChatBox Component (`src/ChatBox.js`)

```jsx
import React, { useState } from 'react';
import { sendMessage } from './api';

function ChatBox() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages([...messages, userMessage]);

    const response = await sendMessage(input);
    const botMessage = {
      sender: 'bot',
      text: response.response,
      source: response.source,
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput('');
  };

  return (
    <div style={{ padding: '1rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>SkyNest Chat Assistant</h2>
      <div style={{ border: '1px solid #ccc', padding: '1rem', height: '300px', overflowY: 'scroll' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: '1rem' }}>
            <strong>{msg.sender === 'user' ? 'You' : 'SkyNest'}:</strong> {msg.text}
            {msg.source && <div style={{ fontSize: '0.8rem', color: '#888' }}>Source: {msg.source}</div>}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: '80%', marginRight: '1rem' }}
        placeholder="Ask about billing, safety, or scheduling..."
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default ChatBox;
```

---

## 🌐 3. API Helper (`src/api.js`)

```js
import axios from 'axios';

export const sendMessage = async (message) => {
  try {
    const res = await axios.post('http://localhost:3000/api/chat', { message });
    return res.data;
  } catch (err) {
    return { response: 'Sorry, something went wrong.', source: 'error' };
  }
};
```

---

## 🧩 4. Main App (`src/App.js`)

```jsx
import React from 'react';
import ChatBox from './ChatBox';

function App() {
  return (
    <div>
      <ChatBox />
    </div>
  );
}

export default App;
```

---

## 🚀 5. Run It

```bash
npm start
```

Make sure your Node.js backend is running on `http://localhost:3000`. You can now ask questions like:
- “What happens if I miss the release window?”
- “How are parents billed?”
- “Can teachers override the pod?”

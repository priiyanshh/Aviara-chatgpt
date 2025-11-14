const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create a new chat
app.post('/api/chat', async (req, res) => {
  try {
    const { title } = req.body;
    const result = await pool.query(
      'INSERT INTO chats (title) VALUES ($1) RETURNING *',
      [title || 'New Chat']
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

// Send a message and get LLM reply
app.post('/api/chat/:chatId/message', async (req, res) => {
  const { chatId } = req.params;
  const { content } = req.body;

  try {
    // Save user message
    await pool.query(
      'INSERT INTO messages (chat_id, role, content) VALUES ($1, $2, $3)',
      [chatId, 'user', content]
    );

        // If chat title is still 'New Chat', update it to the first message
       await pool.query(
         "UPDATE chats SET title = $1 WHERE id = $2 AND title = 'New Chat'",
         [content.slice(0, 30), chatId] // Limit title length
       );

    // Call Ollama API
    const ollamaRes = await axios.post(
      process.env.OLLAMA_URL,
      {
        model: 'phi',
        prompt: content,
        stream: false, // We'll do streaming in the next step!
      }
    );

    const botReply = ollamaRes.data.response;

    // Save assistant message
    await pool.query(
      'INSERT INTO messages (chat_id, role, content) VALUES ($1, $2, $3)',
      [chatId, 'assistant', botReply]
    );

    res.json({ response: botReply });
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/chats', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, created_at FROM chats ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/chat/:chatId', async (req, res) => {
  const { chatId } = req.params;
  try {
    const result = await pool.query(
      'SELECT id, role, content, timestamp FROM messages WHERE chat_id = $1 ORDER BY timestamp ASC',
      [chatId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/chat/:chatId', async (req, res) => {
  const { chatId } = req.params;
  const { title } = req.body;
  try {
    const result = await pool.query(
      'UPDATE chats SET title = $1 WHERE id = $2 RETURNING *',
      [title, chatId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/chat/:chatId', async (req, res) => {
  const { chatId } = req.params;
  try {
    await pool.query('DELETE FROM chats WHERE id = $1', [chatId]);
    res.json({ success: true });
  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
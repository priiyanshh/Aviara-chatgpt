# Local ChatGPT-style Chat App with Ollama

## Overview

A local ChatGPT-style chat application using open-source LLMs (Ollama), with a modern UI, chat history, and streaming responses.

---

## Tech Stack

- **Frontend:** Next.js (React)
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **LLM:** Ollama (tested with `phi` model)
- **Styling:** Tailwind CSS

---

## Features

- Chat interface with streaming responses
- Sidebar with chat history and “New Chat” button
- Auto-titling of chats from first user message
- Delete and rename chat sessions
- Message interruption (“Stop” button)
- Keyboard shortcuts (Enter to send, Esc to stop)
- “Typing…” indicator

---

## Setup Instructions

### 1. **Ollama (LLM)**
- [Download and install Ollama](https://ollama.com/download)
- Pull a supported model (e.g.):
  ```bash
  ollama pull phi
  ```
- Make sure Ollama is running (it runs as a background service on Windows).

### 2. **Database (PostgreSQL)**
- Install PostgreSQL and create a database (e.g., `cointab_chat`)
- Run the schema in `db/schema.sql`:
  ```sql
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
  CREATE TABLE chats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
    role VARCHAR(20),
    content TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  ```

### 3. **Backend**
- Go to the `backend` folder:
  ```bash
  cd backend
  npm install
  ```
- Create a `.env` file:
  ```
  PORT=5000
  DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/cointab_chat
  OLLAMA_URL=http://localhost:11434/api/generate
  ```
- Start the backend:
  ```bash
  node index.js
  # or
  npx nodemon index.js
  ```

### 4. **Frontend**
- Go to the `frontend` folder:
  ```bash
  cd frontend
  npm install
  npm run dev
  ```
- Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Local Run Instructions

1. Start Ollama and ensure the model is pulled.
2. Start PostgreSQL and ensure the schema is set up.
3. Start the backend server.
4. Start the frontend server.
5. Open the app in your browser and chat!

---

## Assumptions & Constraints

- Ollama and PostgreSQL must be running locally.
- The app is tested with the `phi` model for low-memory systems.
- No authentication is implemented (local use only).
- Streaming is simulated (token-by-token streaming can be added).

---

## Video Walkthrough

- [Google Drive Link to Demo Video](https://drive.google.com/file/d/1wfWYYyIswwTaANplIJ0UHY_4c5VrjvZ_/view?usp=sharing)
- The video demonstrates:
  - Chatting with the bot
  - Creating new chats
  - Deleting chats
  - Streaming responses
  - Stopping generation

---

## Author

- Priyansh Gupta
- [Your GitHub Profile](https://github.com/priiyanshh)
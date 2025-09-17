# News Chatbot Frontend

This is the **frontend application** for the RAG-powered News Chatbot. It is built using **React** and **Tailwind CSS**.  
The chatbot allows users to ask questions about a news corpus. Each user session is tracked separately, with persistent chat history during their session.

---

## Features

- Modern UI built with React + Tailwind
- Displays session-specific chat messages
- Input box for asking new queries
- Reset session button to start a fresh conversation

---

## Prerequisites

- Node.js **>=18**
- npm or yarn

---

## Installation & Setup

1. Clone the repository:

```
git clone https://github.com/RolvinNoronha/rag-chatbot-frontend.git
cd rag-chatbot-frontend
```

2. Install dependencies:

```
npm install
```


3. Start the development server:

```
npm run dev
```


4. The frontend will be available at: http://localhost:5173


## Environment Variables

Create a `.env` file in the root of the `rag-chatbot-frontend/` folder:

```
VITE_BACKEND_URL=
```

Where `VITE_BASE_URL` points to your backend API URL.


## Next Steps

- Connect chatbot to backend API by setting up the below repository locally
  ```
  https://github.com/RolvinNoronha/rag-chatbot-backend
  ```


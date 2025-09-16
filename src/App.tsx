import { useState, useEffect } from "react";
import type { Session, Message } from "./interfaces";

import axios from "axios";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

const msgs = [
  {
    role: "user",
    content: "Can you give me some new about trump",
  },
  {
    role: "bot",
    content: {
      candidates: [
        {
          content: {
            parts: [
              {
                text: 'Based on the context provided:\n\n*   Trump\'s state visit is mired with potential pitfalls despite months of careful planning, with various concerns troubling insiders.\n*   Trump says he will sue the New York Times for $15 billion, accusing the paper of defamation and libel and claiming it served as a "mouthpiece" for Democrats.',
              },
            ],
            role: "model",
          },
          finishReason: "STOP",
          index: 0,
        },
      ],
      usageMetadata: {
        promptTokenCount: 128,
        candidatesTokenCount: 70,
        totalTokenCount: 641,
        promptTokensDetails: [
          {
            modality: "TEXT",
            tokenCount: 128,
          },
        ],
        thoughtsTokenCount: 443,
      },
      modelVersion: "gemini-2.5-flash",
      responseId: "0gbJaNSzJ7m6qtsPyJSgmAU",
    },
  },
  {
    role: "user",
    content: "Why is trump suing the new york times",
  },
  {
    role: "bot",
    content: {
      candidates: [
        {
          content: {
            parts: [
              {
                text: 'Trump is suing the New York Times for defamation and libel, accusing the paper of serving as a "mouthpiece" for Democrats.',
              },
            ],
            role: "model",
          },
          finishReason: "STOP",
          index: 0,
        },
      ],
      usageMetadata: {
        promptTokenCount: 145,
        candidatesTokenCount: 26,
        totalTokenCount: 383,
        promptTokensDetails: [
          {
            modality: "TEXT",
            tokenCount: 145,
          },
        ],
        thoughtsTokenCount: 212,
      },
      modelVersion: "gemini-2.5-flash",
      responseId: "TSHJaJ_XAu65mtkPhPLpuAU",
    },
  },
];

function App() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  // Load session history when activeSession changes
  // useEffect(() => {
  //   if (activeSession) {
  //     axios
  //       .get(`http://localhost:3000/history/${activeSession}`)
  //       .then((res) => setMessages(res.data))
  //       .catch(() => setMessages([]));
  //   }
  // }, [activeSession]);

  const handleSendMessage = async (text: string) => {
    const res = await axios.post("http://localhost:3000/chat", {
      sessionId: activeSession,
      message: text,
    });

    const sid = res.data.sessionId;
    if (!activeSession) {
      setActiveSession(sid);
      setSessions([...sessions, sid]);
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
      { role: "model", content: res.data.response },
    ]);
  };

  const handleNewChat = () => {
    setActiveSession(null);
    setMessages([]);
  };

  return (
    <div className="h-screen flex bg-gray-100">
      <Sidebar
        sessions={sessions}
        activeSession={activeSession}
        onSelect={setActiveSession}
        onNewChat={handleNewChat}
      />
      <ChatWindow messages={messages} onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;

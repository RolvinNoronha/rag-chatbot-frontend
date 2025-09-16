import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import getMessages from "../services/getMessages";
import MessageBubble from "./MessageBubble";
import getSessionId from "../services/getSessionId";
import getResponse from "../services/getResponse";

type MessageType = {
  role: string;
  content: string;
};

const ChatWindow = () => {
  const { pathname } = useLocation();

  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      setMessages((prev) => [...prev, { role: "user", content: input }]);
      await getSessionId(activeSessionId, input);
      setInput("");
    }
  };

  const loadMessages = async (sessId: string) => {
    setLoading(true);
    const res = await getMessages(sessId);
    setMessages(res);
    setLoading(false);
  };

  useEffect(() => {
    if (pathname) {
      const splits = pathname.split("/");
      const sessId = splits[splits.length - 1];
      setActiveSessionId(sessId ? sessId : "");
      loadMessages(sessId);
    }
  }, [pathname]);

  const streamMessage = async (id: string, input: string) => {
    // Start SSE stream
    setIsStreaming(true);
    const res = await getResponse(id, input);
    setIsStreaming(false);

    if (res !== null) {
      setMessages((prevMsgs) => [...prevMsgs, ...res]);
    }
  };

  useEffect(() => {
    if (messages.length > 0 && activeSessionId) {
      if (messages[messages.length - 1].role === "user") {
        // getSessionId(activeSessionId, messages[messages.length - 1].content);
        streamMessage(activeSessionId, messages[messages.length - 1].content);
      }
    }
  }, [messages]);

  return (
    <div className="relative flex flex-col flex-1">
      {loading || isStreaming ? (
        <div className="absolute top-[50%] left-[50%] transform-x-[-50]">
          <p>Loading...</p>
        </div>
      ) : null}
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-gray-50">
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t bg-white flex items-center"
      >
        <input
          className="flex-1 border rounded px-3 py-2 mr-2 focus:outline-none focus:ring focus:ring-blue-300"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          disabled={isStreaming || loading || !input}
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {isStreaming || loading ? "Loading..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;

import { useState } from "react";
import { useNavigate } from "react-router";
import getSessionId from "../services/getSessionId";

const ChatInput = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      setInput("");
    }

    setLoading(true);
    const id = getSessionId(input);
    if (id !== null) {
      navigate(`/c/${id}`);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col flex-1">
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
          disabled={loading}
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInput;

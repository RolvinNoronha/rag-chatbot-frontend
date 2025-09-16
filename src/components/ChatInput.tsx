import { useState } from "react";
import { useNavigate } from "react-router";
import getSessionId from "../services/getSessionId";

const ChatInput = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      setLoading(true);
      const id = await getSessionId("", input);
      if (id !== null) {
        setInput("");
        navigate(`/c/${id}`);
      }
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center flex-1 h-ful">
      {/* Input */}
      <h2 className="text-2xl font-semibold mb-10">Ask Something</h2>
      <form
        onSubmit={handleSubmit}
        className="p-4 w-[50%] border-t flex items-center"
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

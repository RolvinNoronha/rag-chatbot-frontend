import type { ContentContent } from "../interfaces";

export default function MessageBubble({
  role,
  content,
}: {
  role: string;
  content: string | ContentContent;
}) {
  const isUser = role === "user";
  const isModel = role === "model" || role === "bot";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xl p-3 rounded-2xl shadow ${
          isUser
            ? "bg-blue-500 text-white rounded-br-none"
            : isModel
            ? "bg-green-100 text-gray-800 rounded-bl-none"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        {typeof content === "string"
          ? content
          : content.candidates[0].content.parts[0].text}
      </div>
    </div>
  );
}

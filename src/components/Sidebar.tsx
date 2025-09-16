import type { Dispatch, SetStateAction } from "react";
import type { Session } from "../interfaces";

const Sidebar = ({
  sessions,
  activeSession,
  onSelect,
  onNewChat,
}: {
  sessions: Session[];
  activeSession: Session | null;
  onSelect: Dispatch<SetStateAction<Session | null>>;
  onNewChat: () => void;
}) => {
  return (
    <div className="w-64 bg-white shadow-md flex flex-col">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-bold text-lg">My Chats</h2>
        <button
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          onClick={onNewChat}
        >
          +
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {sessions.length === 0 && (
          <p className="p-4 text-gray-500">No chats yet</p>
        )}
        {sessions.map((s) => (
          <div
            key={s.sessionId}
            className={`p-3 cursor-pointer ${
              s.sessionId === activeSession?.sessionId
                ? "bg-blue-100 font-semibold"
                : "hover:bg-gray-100"
            }`}
            onClick={() => onSelect(s)}
          >
            {s.text.slice(0, 8)}...
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;

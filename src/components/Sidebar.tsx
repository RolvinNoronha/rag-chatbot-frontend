import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import getSessions from "../services/getSesions";
import { CiTrash } from "react-icons/ci";
import axios from "axios";

type Session = {
  sessionId: string;
  text: string;
};

const Sidebar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(false);

  const loadSessions = async () => {
    setLoading(true);
    const res = await getSessions();
    setSessions(res);
    setLoading(false);
  };

  useEffect(() => {
    if (pathname) {
      const splits = pathname.split("/");
      const sessId = splits[splits.length - 1];
      setActiveSessionId(sessId ? sessId : "");
    }
    loadSessions();
  }, [pathname]);

  const deleteSession = async (id: string) => {
    setSessions((prevSessions) =>
      prevSessions.filter((s) => s.sessionId !== id)
    );

    const baseUrl = import.meta.env.VITE_BASE_URL;
    await axios.delete(`${baseUrl}/api/v1/session/${id}`);
    if (activeSessionId == id) {
      navigate("/");
    }
  };

  return (
    <div className="w-64 bg-white shadow-md flex flex-col">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-bold text-lg">My Chats</h2>
        <button
          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
          onClick={() => navigate("/")}
        >
          +
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {sessions.length === 0 && (
          <p className="p-4 text-gray-500">No chats yet</p>
        )}
        {loading ? (
          <p className="p-4 text-gray-500">Loading...</p>
        ) : (
          sessions.map((s) => (
            <div
              key={s.sessionId}
              className={`p-3 cursor-pointer flex justify-between items-center ${
                s.sessionId === activeSessionId
                  ? "bg-blue-100 font-semibold"
                  : "hover:bg-gray-100"
              }`}
              onClick={() => navigate(`/c/${s.sessionId}`)}
            >
              <p>{s.text.slice(0, 20)}...</p>
              <CiTrash
                size={20}
                color="red"
                onClick={() => deleteSession(s.sessionId)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;

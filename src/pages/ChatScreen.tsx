import ChatWindow from "../components/ChatWindow";
import Sidebar from "../components/Sidebar";

const ChatScreen = () => {
  return (
    <div className="h-screen flex bg-gray-100">
      <Sidebar />
      <ChatWindow />
    </div>
  );
};

export default ChatScreen;

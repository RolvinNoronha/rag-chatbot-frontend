import Sidebar from "./components/Sidebar";
import ChatInput from "./components/ChatInput";

function App() {
  return (
    <div className="h-screen flex bg-gray-100">
      <Sidebar />
      <ChatInput />
    </div>
  );
}

export default App;

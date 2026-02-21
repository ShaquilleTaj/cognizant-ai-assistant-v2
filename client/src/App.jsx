import { ChatProvider, ChatContext } from "./context/ChatContext";
import { useContext } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

function AppContent() {
  const { error } = useContext(ChatContext);

  return (
    <>
      {/* Top Navigation */}
      <div className="top-bar">
        Cognizant AI Assistant
      </div>

      {/* Global Error Banner */}
      {error && <div className="error-banner">{error}</div>}

      {/* Main Layout */}
      <div className="app-layout">
        <Sidebar />

        <div className="chat-section">
          <ChatWindow />
          <ChatInput />
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  );
}

export default App;
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import "./message.css";
function ChatPage() {
  return (
    <div className="messages-page w-full h-screen min-w-0 flex flex-col overflow-hidden">
      <ChatHeader />
      <Messages />
      <MessageInput />
    </div>
  );
}

export default ChatPage;

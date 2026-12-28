import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import "./message.css";
function ChatPage() {
  return (
    <div className="w-full flex flex-col">
      <ChatHeader />
      <Messages />
      <MessageInput />
    </div>
  );
}

export default ChatPage;

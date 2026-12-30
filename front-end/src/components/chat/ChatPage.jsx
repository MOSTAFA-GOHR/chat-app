import useMessages from "../../hooks/useMessages";
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import "./message.css";
function ChatPage({ user }) {
  const { messages, error, loading } = useMessages(user?._id);
  if (!user) {
    return (
      <div className="flex-1 flex justify-center items-center text-gray-400">
        Select a conversation to start chatting
      </div>
    );
  }
  return (
    <div className="messages-page w-full h-screen min-w-0 flex flex-col overflow-hidden">
      <ChatHeader user={user} />
      <Messages
        messages={messages}
        error={error}
        loading={loading}
        user={user}
      />
      <MessageInput user={user} />
    </div>
  );
}

export default ChatPage;

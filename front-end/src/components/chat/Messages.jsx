import Message from "./Message";

function Messages({ messages, error, loading, user }) {
  if (loading || error)
    return (
      <div
        className="w-full h-screen text-4xl flex justify-center items-center text-white"
        style={{ backgroundColor: "oklch(20.8% 0.042 265.755)" }}
      >
        {error ? error : " Loading..."}
      </div>
    );
  return (
    <div className="p-5 mt-5 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
      {messages.length === 0 ? (
        <p className="text-gray-400 text-center mt-5">
          No messages yet. Start the conversation!
        </p>
      ) : (
        messages.map((el) => {
          const isOwn = el.senderId.toString() === user._id.toString();

          return <Message key={el._id} {...el} isOwn={isOwn} />;
        })
      )}
    </div>
  );
}

export default Messages;

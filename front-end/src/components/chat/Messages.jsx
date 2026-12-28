import Message from "./Message";

function Messages() {
  const messages = [
    {
      id: 1,
      text: "Hello, my friend. How are you today?",
      time: "01:30 PM",
      isOwn: true,
    },
    {
      id: 2,
      text: "I'm fine, thank you!",
      time: "01:31 PM",
      isOwn: false,
    },
    {
      id: 3,
      text: "What are you doing?",
      time: "01:32 PM",
      isOwn: true,
    },
  ];
  return (
    <div className="p-5 mt-5 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
      {messages.map((el) => {
        return <Message key={el.id} {...el} />;
      })}
    </div>
  );
}

export default Messages;

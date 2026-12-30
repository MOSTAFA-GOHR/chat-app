function Message({ text, time, isOwn }) {
  return (
    <div className={`flex w-full ${isOwn ? "justify-end" : "justify-start"} `}>
      <div
        className={`w-full max-w-[75%] rounded-2xl p-4 ${
          isOwn ? "bg-emerald-700" : "bg-slate-700"
        }`}
      >
        <p className="w-fit text-white text-base wrap-break-word">{text}</p>
        <p className="text-gray-300 text-xs text-right mt-1">{time}</p>
      </div>
    </div>
  );
}

export default Message;

const ChatBubble = ({ role, text }) => {
  const isUser = role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-[24px] px-4 py-3 text-sm leading-6 ${
          isUser ? 'bg-primary-700 text-white' : 'glass-panel-strong text-slate-800'
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatBubble;

import { useState } from 'react';
import axios from 'axios';
import ChatBubble from '../components/ChatBubble';

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Ask me about crops, soil, irrigation, pests, disease, or market timing.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const nextMessages = [...messages, { role: 'user', text: input }];
    setMessages(nextMessages);
    setLoading(true);
    const currentInput = input;
    setInput('');

    try {
      const response = await axios.post('/api/chat', { message: currentInput });
      setMessages([...nextMessages, { role: 'assistant', text: response.data.reply }]);
    } catch (error) {
      setMessages([...nextMessages, { role: 'assistant', text: 'I could not answer that right now. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="status-pill">AI chat assistant</span>
        <h1 className="mt-4 text-4xl font-extrabold text-slate-900">Ask practical farming questions</h1>
      </div>
      <div className="glass-panel rounded-[30px] p-6">
        <div className="flex min-h-[460px] flex-col gap-4">
          {messages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} role={message.role} text={message.text} />
          ))}
          {loading && <ChatBubble role="assistant" text="Typing..." />}
        </div>
        <form onSubmit={handleSend} className="mt-6 flex gap-3">
          <input value={input} onChange={(e) => setInput(e.target.value)} className="field-input mt-0 flex-1" placeholder="Type your farming question..." />
          <button className="primary-button">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;

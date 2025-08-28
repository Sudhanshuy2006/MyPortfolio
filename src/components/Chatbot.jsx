import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, X, Loader, Trash2, Copy } from 'lucide-react';

// A simple component to render markdown-like text
const SimpleMarkdownRenderer = ({ content }) => {
  const parts = content.split(/(```[\s\S]*?```|\*\*.*?\*\*|\*.*?\*)/g);

  const renderCodeBlock = (codeBlock) => {
    const code = codeBlock.replace(/```/g, '');
    const handleCopy = () => {
        const textArea = document.createElement('textarea');
        textArea.value = code;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
        document.body.removeChild(textArea);
    };

    return (
      <div className="relative bg-gray-900/70 rounded-lg my-2 group">
        <pre className="p-4 text-sm text-gray-200 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
          <code>{code.trim()}</code>
        </pre>
        <button 
          onClick={handleCopy}
          className="absolute top-2 right-2 p-1.5 bg-gray-700/80 rounded-md text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Copy code"
        >
          <Copy size={16} />
        </button>
      </div>
    );
  };

  return (
    <p>
      {parts.map((part, index) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          return <React.Fragment key={index}>{renderCodeBlock(part)}</React.Fragment>;
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return <span key={index}>{part}</span>;
      })}
    </p>
  );
};


// Main Chatbot Component
const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const storedMessages = localStorage.getItem('chatMessages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    } else {
      setMessages([
        { role: 'assistant', content: "Hi there! I'm a helpful AI assistant. How can I assist you today?" }
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
        localStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isChatOpen) {
      inputRef.current?.focus();
    }
  }, [isChatOpen]);

  const handleSendMessage = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
        const chatHistory = newMessages.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.content }]
        }));
        
        const payload = {
            contents: chatHistory,
        };

        const apiKey = ""; 
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const result = await response.json();
        
        let botResponse = "Sorry, I couldn't get a response. Please try again.";
        if (result.candidates && result.candidates.length > 0 && result.candidates[0].content.parts.length > 0) {
            botResponse = result.candidates[0].content.parts[0].text;
        }
        
        setMessages(prev => [...prev, { role: 'assistant', content: botResponse }]);

    } catch (error) {
        console.error('Error fetching from Gemini API:', error);
        setMessages(prev => [...prev, { role: 'assistant', content: 'Oops! Something went wrong. Please check your connection or API setup.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
        { role: 'assistant', content: "Hi there! I'm a helpful AI assistant. How can I assist you today?" }
    ]);
    localStorage.removeItem('chatMessages');
  };

  const toggleChat = () => {
    setIsChatOpen(prev => !prev);
  };

  return (
    <>
      <style>{`
        @keyframes message-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .message-item {
          animation: message-in 0.4s ease-out;
        }
      `}</style>
      {/* Floating Action Button to open/close chat */}
      <button
        onClick={toggleChat}
        className="fixed bottom-5 right-5 z-[1001] w-16 h-16 bg-gradient-to-br from-cyan-800 to-indigo-700 text-white rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-indigo-400/50"
        aria-label={isChatOpen ? "Close chat" : "Open chat"}
      >
        <div className="relative w-8 h-8 flex items-center justify-center">
            <Bot className={`absolute transition-all duration-300 ${isChatOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} size={32} />
            <X className={`absolute transition-all duration-300 ${isChatOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} size={32} />
        </div>
      </button>

      {/* Chat Window */}
      <div
        style={{ transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        className={`fixed bottom-24 right-5 z-[1000] w-[calc(100vw-40px)] max-w-md h-[65vh] max-h-[700px] flex flex-col bg-gray-900/60 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl ${isChatOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'}`}
      >
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Bot size={20} />
            AI Assistant
          </h2>
          <button onClick={handleClearChat} className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10" aria-label="Clear chat history">
            <Trash2 size={18} />
          </button>
        </header>

        {/* Message Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} message-item`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 flex-shrink-0 bg-gradient-to-br from-cyan-800 to-indigo-700 rounded-full flex items-center justify-center text-white">
                  <Bot size={20} />
                </div>
              )}
              <div className={`max-w-[80%] p-3 rounded-2xl text-white/90 text-sm md:text-base ${msg.role === 'user' ? 'bg-indigo-600/80 rounded-br-lg' : 'bg-gray-700/60 rounded-bl-lg'}`}>
                <SimpleMarkdownRenderer content={msg.content} />
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 flex-shrink-0 bg-gray-600 rounded-full flex items-center justify-center text-white">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 message-item">
               <div className="w-8 h-8 flex-shrink-0 bg-gradient-to-br from-cyan-800 to-indigo-700 rounded-full flex items-center justify-center text-white">
                  <Bot size={20} />
                </div>
              <div className="max-w-[80%] p-3 rounded-2xl bg-gray-700/60 rounded-bl-lg flex items-center space-x-1">
                <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{animationDelay: '0s'}}></span>
                <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 flex-shrink-0">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey ? (e.preventDefault(), handleSendMessage()) : null}
              placeholder="Ask anything..."
              disabled={isLoading}
              className="w-full bg-gray-800/80 border border-white/20 rounded-full py-3 pl-5 pr-14 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-indigo-500 hover:scale-110 active:scale-95"
              aria-label="Send message"
            >
              {isLoading ? <Loader size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;

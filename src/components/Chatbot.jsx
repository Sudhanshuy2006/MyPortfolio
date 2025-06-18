import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiX, FiSend, FiUser } from "react-icons/fi";
import { FaRobot } from "react-icons/fa6";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { role: "system", content: "You are a helpful assistant." },
    {
      role: "assistant",
      content: "Hi! I'm your AI assistant 🤖. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showChat]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const thinkingMsg = {
      role: "assistant",
      content: "Thinking...",
    };
    setMessages([...newMessages, thinkingMsg]);

    try {
      const res = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-3.5-turbo",
          messages: newMessages,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
          },
        }
      );

      const reply = res.data.choices[0].message;
      setMessages([...newMessages, reply]);
    } catch (err) {
      console.error("OpenAI API Error:", err);
      setMessages([
        ...newMessages,
        { role: "assistant", content: "⚠️ Sorry, something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <div
        className="fixed bottom-20 right-1 z-50 cursor-pointer"
        onClick={() => setShowChat(!showChat)}
      >
        <div className="bg-indigo-900 p-3 rounded-full shadow-md hover:scale-105 transition-all">
          {showChat ? <FiX color="white" size={22} /> : <FaRobot color="white" size={30} />}
        </div>
      </div>

      {/* Chat Window */}
      {showChat && (
        <div
          className="
            fixed bottom-32 right-6 
            w-[90vw] sm:w-[80vw] md:w-[60vw] lg:w-[45vw] xl:w-[30vw]
            h-[400px] sm:h-[400px] md:h-[500px] 
            bg-[#0b0b0b]/95 backdrop-blur text-white 
            rounded-xl shadow-2xl border border-blue-800 
            z-50 flex flex-col
          "
        >
          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-2 text-sm scrollbar-thin scrollbar-thumb-purple-700">
            {messages
              .filter((m) => m.role !== "system")
              .map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-4 items-start ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="p-2 bg-indigo-700 text-white rounded-full">
                      <FaRobot size={17} />
                    </div>
                  )}
                  <div
                    className={`px-4 py-2 rounded-2xl inline-block break-words max-w-[80%] ${
                      msg.role === "user"
                        ? "bg-sky-800 self-end text-right"
                        : "bg-[#1c1c1c] self-start text-left"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex border-t border-violet-900/40">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={loading ? "Generating reply..." : "Type a message..."}
              className="flex-1 bg-transparent text-white px-4 py-3 focus:outline-none placeholder:text-purple-300"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className="px-4 bg-indigo-600 hover:bg-indigo-700 transition-all rounded-br-xl"
            >
              {loading ? <div className="animate-pulse">...</div> : <FiSend size={20} />}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const dummyAIResponses = [
  "Hello! How can I assist you with your legal issue today?",
  "Can you provide more details about your case?",
  "Based on your description, you might consider consulting a criminal lawyer.",
  "I can also help you find verified lawyers specializing in this area.",
];

// ChatBubble Component
const ChatMessage = ({ sender, text }) => (
  <div className={`flex ${sender === "user" ? "justify-end" : "justify-start"} mb-2`}>
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`max-w-[70%] px-4 py-2 rounded-lg shadow
        ${sender === "user" 
          ? "bg-[rgb(20,184,166)] text-white rounded-br-none" 
          : "bg-gray-200 text-blue-900 rounded-bl-none"
        }`}
    >
      {text}
    </motion.div>
  </div>
);

export default function ChatBot() { 
  const [messages, setMessages] = useState([ 
    { sender: "ai", text: "Welcome to AI Lawyer Assistant! Ask me anything." }, 
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { sender: "user", text: input }]);
    setInput("");

    const aiResponse = dummyAIResponses[Math.floor(Math.random() * dummyAIResponses.length)];
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: "ai", text: aiResponse }]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex flex-col md:flex-row max-w-7xl mx-auto my-10 p-4 md:p-10 gap-6">
      
      {/* Sidebar: Recent Topics */}
      <div className="hidden md:flex md:flex-col md:w-1/4 bg-white shadow-lg rounded-xl p-4 h-[600px] overflow-y-auto">
        <h3 className="font-bold text-lg mb-4">Recent Topics</h3>
        <ul className="space-y-2">
          <li className="p-2 rounded hover:bg-teal/10 cursor-pointer transition">Divorce Consultation</li>
          <li className="p-2 rounded hover:bg-teal/10 cursor-pointer transition">Contract Review</li>
          <li className="p-2 rounded hover:bg-teal/10 cursor-pointer transition">Property Dispute</li>
          <li className="p-2 rounded hover:bg-teal/10 cursor-pointer transition">Criminal Defense</li>
        </ul>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white shadow-lg rounded-xl p-6 flex flex-col h-[600px]">
        <div className="flex-1 overflow-y-auto mb-4 flex flex-col px-2">
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} sender={msg.sender} text={msg.text} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Box */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[rgb(20,184,166)]"
          />
          <button
            onClick={sendMessage}
            className="bg-[rgb(20,184,166)] text-white px-4 py-2 rounded-xl hover:bg-[rgb(17,157,142)] transition"

          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

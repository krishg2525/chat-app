import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { text: "Welcome to the chat!", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, sender: "me" }]);
    setInput("");
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 flex flex-col">
        <div className="p-4 text-xl font-bold border-b border-gray-700">
          Chat App
        </div>
        <div className="flex-1 overflow-y-auto">
          <ul className="p-2 space-y-2">
            <li className="p-2 hover:bg-gray-700 rounded-lg cursor-pointer">
              John Doe
            </li>
            <li className="p-2 hover:bg-gray-700 rounded-lg cursor-pointer">
              Jane Smith
            </li>
            <li className="p-2 hover:bg-gray-700 rounded-lg cursor-pointer">
              Alex Johnson
            </li>
          </ul>
        </div>
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
            <span className="font-semibold">You</span>
          </div>
        </div>
      </div>

      {/* Chat Section */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <div className="bg-gray-800 p-4 text-lg font-bold border-b border-gray-700">
          Conversation
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg, i) => (
            <Message key={i} text={msg.text} sender={msg.sender} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex p-4 bg-gray-800 border-t border-gray-700">
          <input
            className="flex-1 p-2 rounded-lg text-black"
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="ml-2 px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

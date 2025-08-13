import React from "react"; // ⬅ Add this line

export default function Message({ text, sender }) {
  const isUser = sender === "me";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-2xl text-white ${
          isUser ? "bg-blue-500" : "bg-gray-700"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

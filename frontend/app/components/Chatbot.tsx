"use client";

import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState<any[]>([
    { role: "assistant", content: "Hi, I'm Maya 👋 How can I help you?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/ai/assistant/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-white shadow-xl rounded-xl flex flex-col">

      {/* Header */}
      <div className="bg-black text-white p-3 rounded-t-xl">
        Maya AI 🤖
      </div>

      {/* Messages */}
      <div className="p-3 h-80 overflow-y-auto space-y-2 text-sm">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg ${
              msg.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-gray-100"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex border-t">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 outline-none"
          placeholder="Ask something..."
        />
        <button
          onClick={sendMessage}
          className="px-4 bg-black text-white"
        >
          Send
        </button>
      </div>

    </div>
  );
}
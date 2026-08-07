"use client";

import React, { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "model";
  content: string;
};

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", content: "Hey there! I'm your Xplore26 AI guide. What would you like to know about the upcoming events?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMessage.content,
          history: messages.map(m => ({ role: m.role, content: m.content })) 
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await response.json();
      setMessages([...newMessages, { role: "model", content: data.response }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([...newMessages, { role: "model", content: "Sorry, my spider-sense is tingling... I couldn't reach the servers right now!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 h-[450px] bg-[#06181e] border-4 border-[#009b9e] shadow-[8px_8px_0px_#000] flex flex-col overflow-hidden transition-all transform origin-bottom-right">
          
          {/* Header */}
          <div className="bg-[#009b9e] text-black px-4 py-3 flex justify-between items-center border-b-4 border-black">
            <div className="flex items-center gap-2">
              <span className="text-xl">🕷️</span>
              <span className="font-black uppercase tracking-widest text-sm">Xplore26 AI</span>
            </div>
            <button onClick={toggleChat} className="font-black text-black hover:text-white transition-colors">
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#030e12]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div 
                  className={`max-w-[85%] p-3 text-sm font-medium leading-relaxed border-2 ${
                    msg.role === "user" 
                      ? "bg-cyan-500/20 border-cyan-400 text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl" 
                      : "bg-red-500/20 border-red-500 text-gray-200 rounded-tr-xl rounded-br-xl rounded-bl-xl"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 border-2 bg-red-500/20 border-red-500 text-gray-200 rounded-tr-xl rounded-br-xl rounded-bl-xl flex gap-1">
                  <span className="animate-bounce block w-2 h-2 bg-red-500 rounded-full"></span>
                  <span className="animate-bounce block w-2 h-2 bg-red-500 rounded-full" style={{ animationDelay: "0.2s" }}></span>
                  <span className="animate-bounce block w-2 h-2 bg-red-500 rounded-full" style={{ animationDelay: "0.4s" }}></span>
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-black border-t-2 border-[#009b9e]">
            <form onSubmit={sendMessage} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-[#06181e] border-2 border-gray-600 focus:border-cyan-400 px-3 py-2 text-sm text-white outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white px-4 font-black uppercase text-xs border-2 border-white shadow-[2px_2px_0px_#fff]"
              >
                Send
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={toggleChat}
        className="w-16 h-16 bg-red-600 hover:bg-red-500 border-4 border-black text-white rounded-full flex items-center justify-center shadow-[4px_4px_0px_#000] hover:scale-105 active:translate-y-1 transition-all z-50 cursor-pointer"
        aria-label="Toggle AI Chat"
      >
        {isOpen ? (
          <span className="font-black text-2xl">✕</span>
        ) : (
          <span className="text-3xl">🤖</span>
        )}
      </button>
    </div>
  );
}

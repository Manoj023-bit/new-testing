"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; sender: "user" | "bot"; time: string }>>([]);
  const [inputValue, setInputValue] = useState("");
  const router = useRouter();

  const quickReplies = [
    "Get a Quote",
    "View Portfolio",
    "Book Consultation",
    "Our Services",
  ];

  const botResponses: Record<string, string> = {
    quote: "Great! Let me help you get a quote. Would you like to fill out our project form?",
    portfolio: "Check out our amazing portfolio! I'll take you there now.",
    consultation: "Perfect! Let's schedule a consultation. Redirecting you to our booking page...",
    services: "We offer web design, development, animations, and more! Let me show you our services.",
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage = {
      text,
      sender: "user" as const,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Bot response
    setTimeout(() => {
      let botText = "Thanks for your message! How can I help you today?";
      
      if (text.toLowerCase().includes("quote") || text.toLowerCase().includes("price")) {
        botText = botResponses.quote;
        setTimeout(() => router.push("/contact"), 2000);
      } else if (text.toLowerCase().includes("portfolio") || text.toLowerCase().includes("work")) {
        botText = botResponses.portfolio;
        setTimeout(() => router.push("/portfolio"), 2000);
      } else if (text.toLowerCase().includes("consultation") || text.toLowerCase().includes("book")) {
        botText = botResponses.consultation;
        setTimeout(() => router.push("/contact#booking"), 2000);
      } else if (text.toLowerCase().includes("service")) {
        botText = botResponses.services;
        setTimeout(() => router.push("/services"), 2000);
      }

      setMessages((prev) => [
        ...prev,
        {
          text: botText,
          sender: "bot",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    handleSend(reply);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-2xl z-50 flex items-center justify-center group"
          aria-label="Open chat"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl"
          >
            💬
          </motion.div>
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-500 opacity-50 blur-xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 w-96 h-[500px] bg-black border border-white/20 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden ${
              isMinimized ? "h-16" : ""
            }`}
          >
            {/* Header */}
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 flex items-center justify-between cursor-pointer"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <div>
                  <h3 className="font-semibold text-white">Mitgub Support</h3>
                  <p className="text-xs text-white/80">We're online now</p>
                </div>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMinimized(!isMinimized);
                  }}
                  className="text-white hover:bg-white/20 rounded p-1"
                  aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
                >
                  {isMinimized ? "↑" : "↓"}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  className="text-white hover:bg-white/20 rounded p-1"
                  aria-label="Close chat"
                >
                  ✕
                </motion.button>
              </div>
            </motion.div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 rounded-lg p-3 border border-white/10"
                  >
                    <p className="text-sm text-zinc-300">
                      👋 Hi! I'm here to help. Ask me anything about our services!
                    </p>
                  </motion.div>

                  {messages.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: msg.sender === "user" ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          msg.sender === "user"
                            ? "bg-blue-500 text-white"
                            : "bg-white/10 text-zinc-300 border border-white/10"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Replies */}
                {messages.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-4 pb-2"
                  >
                    <p className="text-xs text-zinc-400 mb-2">Quick replies:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickReplies.map((reply, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleQuickReply(reply)}
                          className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-full text-zinc-300 hover:bg-white/10 hover:border-blue-500/50 transition-all"
                        >
                          {reply}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-white/10">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend(inputValue);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold"
                    >
                      Send
                    </motion.button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


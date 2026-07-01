import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, X, CornerDownLeft, ShieldCheck, RefreshCw } from "lucide-react";
import { Message } from "../types";

interface VirtualTwinProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

const PRESET_PROMPTS = [
  "What is Aravind's core tech stack?",
  "Tell me about Arix - the AI Assistant project.",
  "What published research has Aravind co-authored?",
  "What are Aravind's credentials and CGPA?"
];

export default function VirtualTwin({ isOpen, onClose, darkMode }: VirtualTwinProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am Aravind's Virtual AI Twin, trained strictly on his official resume. Ask me anything about his technical stack, published research, or projects to see if he matches your team's requirements!",
      id: "initial-msg"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: textToSend,
      id: `msg-${Date.now()}`
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const historyToSend = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: historyToSend })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI");
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        role: "assistant",
        content: data.reply,
        id: `msg-${Date.now() + 1}`
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, but my backend connection failed. Please check that the server is active and try again.",
          id: `err-${Date.now()}`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: "assistant",
        content: "Hello! I am Aravind's Virtual AI Twin, trained strictly on his official resume. Ask me anything about his technical stack, published research, or projects to see if he matches your team's requirements!",
        id: "initial-msg"
      }
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="ai-twin-panel"
          initial={{ opacity: 0, x: 100, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed bottom-6 right-6 z-50 w-full max-w-md h-[600px] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
            darkMode ? "border-neutral-850 bg-black text-white" : "border-neutral-300 bg-white text-black"
          }`}
        >
          {/* Header */}
          <div className={`p-4 md:p-5 flex items-center justify-between border-b ${
            darkMode ? "border-neutral-900 bg-neutral-950/60" : "border-neutral-100 bg-neutral-50/60"
          }`}>
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                  darkMode ? "bg-neutral-900 border-neutral-800 text-white" : "bg-neutral-100 border-neutral-300 text-black"
                }`}>
                  <Sparkles className="w-5 h-5 animate-pulse text-neutral-800 dark:text-neutral-200" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white dark:border-black" />
              </div>
              <div className="flex flex-col">
                <span className={`text-sm font-bold tracking-wide ${darkMode ? "text-white" : "text-black"}`}>
                  Aravind's AI Twin
                </span>
                <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest flex items-center gap-1 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Resume Grounded
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  darkMode ? "hover:bg-neutral-900 text-neutral-400" : "hover:bg-neutral-150 text-neutral-600"
                }`}
                title="Reset Conversation"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  darkMode ? "hover:bg-neutral-900 text-neutral-400" : "hover:bg-neutral-150 text-neutral-600"
                }`}
                aria-label="Close Panel"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Conversation stream */}
          <div className="flex-1 overflow-y-auto p-4 md:p-5 flex flex-col gap-4">
            {messages.map((msg) => {
              const isAssistant = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isAssistant
                      ? (darkMode 
                          ? "bg-neutral-900/60 text-neutral-200 border border-neutral-850" 
                          : "bg-neutral-100/80 text-neutral-800 border border-neutral-150")
                      : (darkMode
                          ? "bg-neutral-800 text-neutral-100"
                          : "bg-neutral-200 text-neutral-900")
                  }`}>
                    <p className="whitespace-pre-line">{msg.content}</p>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className={`rounded-2xl px-4 py-3 flex items-center gap-1 ${
                  darkMode ? "bg-neutral-900/60 border border-neutral-850" : "bg-neutral-100/80 border border-neutral-150"
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Presets Grid */}
          {messages.length === 1 && (
            <div className={`px-4 pb-2 pt-1 border-t ${
              darkMode ? "border-neutral-900 bg-neutral-950/20" : "border-neutral-100 bg-neutral-50/20"
            }`}>
              <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 uppercase tracking-widest block mb-2 font-semibold">Preset Questions</span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => handleSendMessage(p)}
                    className={`text-[11px] text-left px-3 py-1.5 rounded-xl border transition-all duration-300 hover:scale-[1.01] cursor-pointer ${
                      darkMode
                        ? "border-neutral-850 hover:border-neutral-800 hover:bg-neutral-900 bg-neutral-950/40 text-neutral-300 hover:text-white"
                        : "border-neutral-200 hover:border-neutral-300 hover:bg-neutral-100 bg-neutral-50/40 text-neutral-700 hover:text-black"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Panel */}
          <div className={`p-4 border-t ${
            darkMode ? "border-neutral-900 bg-neutral-950/40" : "border-neutral-100 bg-neutral-50/40"
          }`}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Aravind's work or skills..."
                className={`w-full py-3.5 pl-4 pr-12 rounded-xl text-sm outline-none transition-all duration-300 text-neutral-900 dark:text-white ${
                  darkMode
                    ? "bg-neutral-900/40 placeholder-neutral-500 border border-neutral-850 focus:border-neutral-700 focus:bg-neutral-900/80 focus:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                    : "bg-neutral-100/50 placeholder-neutral-400 border border-neutral-300 focus:border-neutral-400 focus:bg-neutral-100 focus:shadow-[0_0_15px_rgba(0,0,0,0.03)]"
                }`}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-2 rounded-lg transition-opacity disabled:opacity-40 flex items-center justify-center cursor-pointer bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-100"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-between mt-2.5 px-1 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
              <span>Grounding: Official CV Only</span>
              <span className="flex items-center gap-1 font-semibold">
                Press Enter to Send <CornerDownLeft className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

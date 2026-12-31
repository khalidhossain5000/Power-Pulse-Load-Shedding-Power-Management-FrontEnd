"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Command,
  Lightbulb,
  Minus,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { useChatBotResponse } from "@/hooks";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  {
    icon: Activity,
    title: "Current power status",
    description: "Check the latest electricity status.",
    question: "What is the current power status?",
  },
  {
    icon: Clock,
    title: "Load shedding schedule",
    description: "Find load shedding information.",
    question: "Tell me about the load shedding schedule.",
  },
  {
    icon: Lightbulb,
    title: "Energy saving tips",
    description: "Learn how to save electricity.",
    question: "Give me some electricity saving tips.",
  },
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { mutate, isPending } = useChatBotResponse();

  // Scroll to the latest message after every render.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  });

  const sendMessage = (message: string) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isPending) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedMessage,
      timestamp: new Date(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");

    mutate(
      { message: trimmedMessage },
      {
        onSuccess: (response) => {
          setMessages((previous) => [
            ...previous,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content:
                response.data || "I couldn't find an answer. Please try again.",
              timestamp: new Date(),
            },
          ]);
        },

        onError: (error) => {
          setMessages((previous) => [
            ...previous,
            {
              id: crypto.randomUUID(),
              role: "assistant",
              content:
                error instanceof Error
                  ? `Sorry, something went wrong: ${error.message}`
                  : "Sorry, I couldn't process your request. Please try again.",
              timestamp: new Date(),
            },
          ]);
        },
      },
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  const clearChat = () => {
    if (isPending) return;
    setMessages([]);
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="fixed bottom-5 right-4 z-100 flex flex-col items-end gap-4 sm:bottom-7 sm:right-7 ">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 26,
            }}
            className="relative flex h-[min(760px,calc(100dvh-110px))] w-[calc(100vw-32px)] flex-col overflow-hidden rounded-[30px] border border-slate-200/80 bg-white shadow-[0_30px_100px_-20px_rgba(15,23,42,0.35)] dark:border-slate-700/70 dark:bg-[#101827] dark:shadow-[0_30px_100px_-20px_rgba(0,0,0,0.7)] sm:w-115 lg:w-122.5"
          >
            {/* Header */}
            <div className="relative isolate overflow-hidden bg-linear-to-br from-[#101d49] via-[#1649a5] to-[#0789a9] px-5 pb-5 pt-6 text-white sm:px-6">
              {/* Decorative gradient effects */}
              <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10 bg-white/5" />
              <div className="pointer-events-none absolute -bottom-24 left-12 -z-10 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="pointer-events-none absolute right-20 top-10 -z-10 h-24 w-24 rounded-full bg-blue-400/20 blur-2xl" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {/* AI Avatar */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-white/20 bg-white/15 shadow-lg backdrop-blur-xl">
                    <Bot size={30} strokeWidth={1.7} />

                    <motion.span
                      animate={{
                        scale: [1, 1.25, 1],
                        opacity: [1, 0.7, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-[#1649a5] bg-emerald-400"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-bold tracking-tight">
                        PowerPulse AI
                      </h2>

                      <span className="rounded-full border border-cyan-300/30 bg-cyan-300/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-100">
                        Assistant
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-blue-100">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                      Online · Ready to help
                    </div>
                  </div>
                </div>

                {/* Header Actions */}
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={clearChat}
                    disabled={isPending || messages.length === 0}
                    title="Clear conversation"
                    aria-label="Clear conversation"
                    className="rounded-xl p-2.5 text-white/70 transition hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Trash2 size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    title="Minimize chat"
                    aria-label="Minimize chat"
                    className="cursor-pointer rounded-xl p-2.5 text-white/70 transition hover:bg-white/15 hover:text-white"
                  >
                    <Minus size={20} />
                  </button>
                </div>
              </div>

              {/* Header Info */}
              <div className="relative mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={18} className="shrink-0 text-cyan-300" />

                  <div>
                    <p className="text-xs font-semibold text-white">
                      Your smart electricity companion
                    </p>
                    <p className="mt-0.5 text-[10px] text-blue-100/80">
                      Powered by PowerPulse intelligence
                    </p>
                  </div>
                </div>

                <Wifi size={19} className="shrink-0 text-emerald-300" />
              </div>
            </div>

            {/* Chat Body */}
            <div className="sidebar-scrollbar flex-1 overflow-y-auto bg-linear-to-b from-slate-50 via-white to-blue-50/40 px-4 py-6 dark:from-[#101827] dark:via-[#111c2d] dark:to-[#14243a] sm:px-5">
              {/* Welcome Screen */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex min-h-full flex-col"
                >
                  <div className="mb-7 text-center">
                    {/* Animated Welcome Icon */}
                    <motion.div
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 3, -3, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[30px] bg-linear-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-[0_15px_40px_rgba(37,99,235,0.3)]"
                    >
                      <div className="absolute inset-1 rounded-[26px] border border-white/20" />
                      <Zap size={46} fill="white" strokeWidth={1.5} />

                      <motion.span
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute -right-2 -top-2 h-5 w-5 rounded-full border-4 border-white bg-emerald-400 dark:border-[#111c2d]"
                      />
                    </motion.div>

                    <div className="mb-2 flex items-center justify-center gap-2">
                      <Sparkles size={17} className="text-blue-500" />

                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                        Smart AI Assistant
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-[28px]">
                      Hello there! 👋
                    </h3>

                    <p className="mx-auto mt-3 max-w-[320px] text-sm leading-6 text-slate-500 dark:text-slate-400">
                      Welcome to PowerPulse! I'm here to help you understand
                      electricity updates, load shedding information, and
                      energy-saving solutions.
                    </p>
                  </div>

                  {/* Suggestions */}
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles
                        size={15}
                        className="text-blue-500 dark:text-cyan-400"
                      />

                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        What can I help with?
                      </span>
                    </div>

                    <span className="text-[10px] font-medium text-slate-400">
                      QUICK QUESTIONS
                    </span>
                  </div>

                  <div className="space-y-3">
                    {suggestedQuestions.map((item, index) => {
                      const Icon = item.icon;

                      return (
                        <motion.button
                          key={item.title}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.15 + index * 0.1,
                          }}
                          type="button"
                          onClick={() => sendMessage(item.question)}
                          disabled={isPending}
                          className="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/70 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700/70 dark:bg-slate-800/60 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-cyan-100 text-blue-600 transition-all duration-300 group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:text-white dark:from-blue-500/15 dark:to-cyan-500/15 dark:text-cyan-400 dark:group-hover:from-blue-600 dark:group-hover:to-cyan-500 dark:group-hover:text-white">
                            <Icon size={22} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                              {item.title}
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {item.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={19}
                            className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-cyan-400"
                          />
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="mt-auto pt-7 text-center">
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                      Ask anything about electricity. We're here to help.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Conversation Messages */}
              {messages.length > 0 && (
                <div className="space-y-6">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex gap-2.5 ${
                        message.role === "user"
                          ? "flex-row-reverse"
                          : "flex-row"
                      }`}
                    >
                      {/* Message Avatar */}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          message.role === "user"
                            ? "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200"
                            : "bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User size={17} />
                        ) : (
                          <Bot size={19} />
                        )}
                      </div>

                      <div
                        className={`flex max-w-[84%] flex-col ${
                          message.role === "user" ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`rounded-2xl px-4 py-3.5 text-sm leading-relaxed shadow-sm ${
                            message.role === "user"
                              ? "rounded-tr-sm bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 text-white"
                              : "rounded-tl-sm border border-slate-200/80 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">
                            {message.content}
                          </p>
                        </div>

                        <span className="mt-1.5 px-1 text-[10px] text-slate-400 dark:text-slate-500">
                          {formatTime(message.timestamp)}
                        </span>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isPending && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                        <Bot size={19} />
                      </div>

                      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-700 dark:bg-slate-800">
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            animate={{
                              y: [0, -5, 0],
                              opacity: [0.4, 1, 0.4],
                            }}
                            transition={{
                              duration: 0.7,
                              repeat: Infinity,
                              delay: dot * 0.15,
                            }}
                            className="h-2 w-2 rounded-full bg-blue-500 dark:bg-cyan-400"
                          />
                        ))}

                        <span className="ml-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                          PowerPulse AI is thinking...
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200/80 bg-white px-4 pb-4 pt-4 dark:border-slate-700/70 dark:bg-[#101827] sm:px-5">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition-all focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/80 dark:focus-within:border-cyan-500 dark:focus-within:bg-slate-800 dark:focus-within:ring-cyan-500/10"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isPending}
                  placeholder="Ask anything about electricity..."
                  aria-label="Message PowerPulse AI"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-50 dark:text-white dark:placeholder:text-slate-500"
                />

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  type="submit"
                  disabled={!input.trim() || isPending}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 transition hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isPending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Activity size={20} />
                    </motion.div>
                  ) : (
                    <Send size={19} />
                  )}
                </motion.button>
              </form>

              <div className="mt-3 flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
                  <Command size={11} />
                  Press Enter to send
                </span>

                <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  <CheckCircle2 size={11} className="text-emerald-500" />
                  PowerPulse AI
                  <Sparkles size={11} className="text-cyan-500" />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Launcher */}
      <div className="relative">
        {/* Animated Glow */}
        {!isOpen && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.25, 0.08, 0.25],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-3 rounded-full bg-blue-500 blur-xl"
            />

            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.08, 0.2, 0.08],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-2 rounded-full bg-cyan-400 blur-xl"
            />
          </>
        )}

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.button
              key="close"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-white shadow-xl ring-4 ring-slate-500/10 transition dark:from-slate-700 dark:to-slate-900"
            >
              <X size={25} />
            </motion.button>
          ) : (
            <motion.button
              key="open"
              initial={{ scale: 0, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 15 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Chat with PowerPulse AI"
              className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-gradient-to-r from-[#1649a5] via-blue-600 to-cyan-500 py-3 pl-3 pr-5 text-white shadow-[0_12px_35px_rgba(37,99,235,0.4)] ring-4 ring-blue-500/10 transition-all duration-300 hover:shadow-[0_15px_45px_rgba(37,99,235,0.5)]"
            >
              {/* Launcher Icon */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/15 shadow-inner backdrop-blur-md">
                <motion.div
                  animate={{
                    rotate: [0, -8, 8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  <Zap
                    size={25}
                    fill="white"
                    strokeWidth={1.5}
                    className="drop-shadow-md"
                  />
                </motion.div>

                <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-blue-600 bg-emerald-400" />
              </div>

              {/* Launcher Label */}
              <div className="flex flex-col items-start">
                <span className="text-sm font-bold tracking-wide">
                  Chat with AI
                </span>

                <span className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-blue-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  PowerPulse Assistant
                </span>
              </div>

              <Sparkles
                size={17}
                className="ml-1 text-cyan-200 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ChatBot;

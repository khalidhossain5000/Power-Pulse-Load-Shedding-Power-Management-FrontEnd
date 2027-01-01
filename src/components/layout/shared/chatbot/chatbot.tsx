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
import { cn } from "@/lib/utils";
import getErrorMessage from "@/lib/getErrorMessage";


interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isError?: boolean;
}

const suggestedQuestions = [
  {
    icon: Clock,
    title: "Load shedding schedule",
    description: "See upcoming power cuts in your area.",
    question: "When is the next load shedding in Mirpur?",
  },
  {
    icon: Activity,
    title: "Why is power off?",
    description: "Check outages near you right now.",
    question: "Why is there no electricity in Mirpur?",
  },
  {
    icon: Lightbulb,
    title: "Report an outage",
    description: "Learn how reporting and priority work.",
    question: "How do I report a power outage?",
  },
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { mutate, isPending } = useChatBotResponse();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  });

  const addMessage = (
    role: ChatMessage["role"],
    content: string,
    isError = false,
  ) => {
    setMessages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        role,
        content,
        timestamp: new Date(),
        isError,
      },
    ]);
  };

  const sendMessage = (message: string) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || isPending) return;

    addMessage("user", trimmedMessage);
    setInput("");

    mutate(
      { message: trimmedMessage },
      {
        onSuccess: (response) => {
          addMessage(
            "assistant",
            response.data || "I couldn't find an answer. Please try again.",
          );
        },
        onError: (error) => {
          addMessage("assistant", getErrorMessage(error), true);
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
    <div className="fixed bottom-5 right-4 z-100 flex flex-col items-end gap-4 sm:bottom-7 sm:right-7">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative flex h-[min(760px,calc(100dvh-110px))] w-[calc(100vw-32px)] flex-col overflow-hidden rounded-[30px] border border-border bg-background shadow-2xl sm:w-115 lg:w-122.5"
          >
            {/* Header */}
            <div className="relative isolate overflow-hidden bg-linear-to-br from-[#101d49] via-[#1649a5] to-[#0789a9] px-5 pb-5 pt-6 text-white sm:px-6">
              <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10 bg-white/5" />
              <div className="pointer-events-none absolute -bottom-24 left-12 -z-10 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="pointer-events-none absolute right-20 top-10 -z-10 h-24 w-24 rounded-full bg-blue-400/20 blur-2xl" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-white/20 bg-white/15 shadow-lg backdrop-blur-xl">
                    <Bot size={30} strokeWidth={1.7} />

                    <motion.span
                      animate={{ scale: [1, 1.25, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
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
            <div className="sidebar-scrollbar relative flex-1 overflow-y-auto bg-background px-4 py-5 sm:px-5">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-primary/5 to-transparent" />

              {/* Welcome Screen */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative flex min-h-full flex-col justify-center"
                >
                  <div className="mb-6 text-center">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      <Zap size={32} fill="currentColor" strokeWidth={1.5} />
                    </motion.div>

                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      How can I help you today?
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                      Ask about load shedding, outages in your area, or how
                      PowerPulse works.
                    </p>
                  </div>

                  <div className="mb-2.5 flex items-center gap-2 px-1">
                    <Sparkles size={13} className="text-primary" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Try asking
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {suggestedQuestions.map((item, index) => {
                      const Icon = item.icon;

                      return (
                        <motion.button
                          key={item.title}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 + index * 0.08 }}
                          type="button"
                          onClick={() => sendMessage(item.question)}
                          disabled={isPending}
                          className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-border bg-card p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-card-foreground">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {item.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={17}
                            className="shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Conversation */}
              {messages.length > 0 && (
                <div className="relative space-y-5">
                  {messages.map((message) => {
                    const isUser = message.role === "user";

                    return (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className={cn(
                          "flex gap-2.5",
                          isUser ? "flex-row-reverse" : "flex-row",
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                            isUser
                              ? "bg-muted text-muted-foreground"
                              : "bg-primary text-primary-foreground shadow-md shadow-primary/20",
                          )}
                        >
                          {isUser ? <User size={16} /> : <Bot size={18} />}
                        </div>

                        <div
                          className={cn(
                            "flex max-w-[82%] flex-col",
                            isUser ? "items-end" : "items-start",
                          )}
                        >
                          <div
                            className={cn(
                              "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                              isUser &&
                                "rounded-tr-md bg-primary text-primary-foreground shadow-md shadow-primary/20",
                              !isUser &&
                                !message.isError &&
                                "rounded-tl-md border border-border bg-card text-card-foreground shadow-sm",
                              message.isError &&
                                "rounded-tl-md border border-destructive/30 bg-destructive/10 text-destructive",
                            )}
                          >
                            <p className="whitespace-pre-wrap wrap-break-word">
                              {message.content}
                            </p>
                          </div>

                          <span className="mt-1 px-1 text-[10px] text-muted-foreground">
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Typing Indicator */}
                  {isPending && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2.5"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Bot size={18} />
                      </div>

                      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3">
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{
                              duration: 0.7,
                              repeat: Infinity,
                              delay: dot * 0.15,
                            }}
                            className="h-1.5 w-1.5 rounded-full bg-primary"
                          />
                        ))}
                        <span className="ml-2 text-xs text-muted-foreground">
                          Thinking...
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-border bg-background px-4 pb-4 pt-3.5 sm:px-5">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-2xl border border-border bg-muted/50 p-2 transition-all focus-within:border-primary/50 focus-within:bg-background focus-within:ring-4 focus-within:ring-primary/10"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isPending}
                  maxLength={500}
                  placeholder="Ask anything about electricity..."
                  aria-label="Message PowerPulse AI"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
                />

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  type="submit"
                  disabled={!input.trim() || isPending}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition disabled:cursor-not-allowed disabled:opacity-40"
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

              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <Command size={11} />
                  Press Enter to send
                </span>

                <span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                  <CheckCircle2 size={11} className="text-emerald-500" />
                  PowerPulse AI
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Launcher */}
      <div className="relative">
        {!isOpen && (
          <>
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.08, 0.25] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-3 rounded-full bg-blue-500 blur-xl"
            />

            <motion.div
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.2, 0.08] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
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
              className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-linear-to-br from-slate-800 to-slate-950 text-white shadow-xl ring-4 ring-slate-500/10 transition dark:from-slate-700 dark:to-slate-900"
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
              className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-linear-to-r from-[#1649a5] via-blue-600 to-cyan-500 py-3 pl-3 pr-5 text-white shadow-[0_12px_35px_rgba(37,99,235,0.4)] ring-4 ring-blue-500/10 transition-all duration-300 hover:shadow-[0_15px_45px_rgba(37,99,235,0.5)]"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/15 shadow-inner backdrop-blur-md">
                <motion.div
                  animate={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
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
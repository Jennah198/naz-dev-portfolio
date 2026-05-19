"use client";

import { FormEvent, useMemo, useState } from "react";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Hi, I am Nezira's assistant. Ask me about projects, skills, or contact details.",
  },
];

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const assistantMessageId = Date.now() + 1;
    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: trimmed,
    };

    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      text: "",
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        let errorMessage = "Failed to send message.";
        try {
          const errorBody = (await response.json()) as { error?: string };
          if (errorBody.error) {
            errorMessage = errorBody.error;
          }
        } catch {
          errorMessage = "Failed to send message.";
        }

        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantMessageId
              ? { ...message, text: `Error: ${errorMessage}` }
              : message,
          ),
        );
        return;
      }

      if (!response.body) {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantMessageId
              ? { ...message, text: "No response stream received." }
              : message,
          ),
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";

        for (const part of parts) {
          const line = part
            .split("\n")
            .find((entry) => entry.startsWith("data: "));

          if (!line) {
            continue;
          }

          const payload = line.replace("data: ", "").trim();
          if (!payload || payload === "[DONE]") {
            continue;
          }

          try {
            const parsed = JSON.parse(payload) as { token?: string; error?: string };

            if (parsed.error) {
              setMessages((prev) =>
                prev.map((message) =>
                  message.id === assistantMessageId
                    ? { ...message, text: `Error: ${parsed.error}` }
                    : message,
                ),
              );
              continue;
            }

            if (parsed.token) {
              setMessages((prev) =>
                prev.map((message) =>
                  message.id === assistantMessageId
                    ? { ...message, text: `${message.text}${parsed.token}` }
                    : message,
                ),
              );
            }
          } catch {
            // Ignore malformed chunks and continue stream parsing.
          }
        }
      }

      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantMessageId && !message.text.trim()
            ? { ...message, text: "I could not generate a response. Please try again." }
            : message,
        ),
      );
    } catch {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantMessageId
            ? { ...message, text: "Error: Network issue while contacting assistant." }
            : message,
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open chatbot"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-[70] inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_14px_30px_rgba(99,102,241,0.35)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-indigo-500 sm:bottom-7 sm:right-7"
      >
        {open ? "×" : "💬"}
      </button>

      {open ? (
        <section className="fixed bottom-24 right-5 z-[70] flex h-[70vh] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f1628]/95 shadow-2xl backdrop-blur-md sm:bottom-24 sm:right-7 sm:h-[560px]">
          <header className="border-b border-white/10 px-4 py-3">
            <p className="text-sm font-semibold text-text">Chat Assistant</p>
            <p className="text-xs text-muted">Dark portfolio helper UI</p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {hasMessages ? (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-sm leading-6 ${
                    message.role === "user"
                      ? "ml-auto bg-primary text-white"
                      : "border border-white/10 bg-white/[0.04] text-text"
                  }`}
                >
                  {message.text}
                </div>
              ))
            ) : (
              <p className="text-sm text-muted">No messages yet.</p>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-[1fr_auto] gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              type="text"
              placeholder="Type your message..."
              disabled={isLoading}
              className="h-10 rounded-md border border-white/10 bg-black/20 px-3 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>
        </section>
      ) : null}
    </>
  );
}

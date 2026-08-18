"use client";

import { useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hoi, ik ben Bacchi, je sommelier. Waar heb je vandaag zin in?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: input },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: nextMessages }),
    });
    const data = await response.json();

    setMessages([
      ...nextMessages,
      { role: "assistant", content: data.reply ?? data.error },
    ]);
    setLoading(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Bacchi</h1>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-lg border p-4">
        {messages.map((message, index) => (
          <p key={index} className={message.role === "user" ? "text-right" : ""}>
            <span className="font-medium">
              {message.role === "user" ? "Jij: " : "Bacchi: "}
            </span>
            {message.content}
          </p>
        ))}
        {loading && <p className="italic text-gray-500">Bacchi denkt na...</p>}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-2"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && sendMessage()}
          placeholder="Vertel wat je zoekt in een wijn..."
        />
        <button
          className="rounded bg-black px-4 py-2 text-white"
          onClick={sendMessage}
          disabled={loading}
        >
          Verstuur
        </button>
      </div>
    </main>
  );
}

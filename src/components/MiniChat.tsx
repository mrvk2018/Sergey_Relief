import { MessageSquare, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";

export function MiniChat({
  open,
  onClose,
  onOpen,
}: {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}) {
  const { messages, sendGuestMessage } = useApp();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [open, messages]);

  const send = () => {
    if (!text.trim()) return;
    sendGuestMessage(text.trim());
    setText("");
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1E5646] text-white shadow-xl theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
          aria-label="Открыть чат"
        >
          <MessageSquare size={24} />
        </button>
      )}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex w-[min(100vw-2rem,360px)] flex-col overflow-hidden rounded-3xl border border-[#1E5646]/20 bg-white shadow-2xl theme-spa:border-[#C8A252]/30 theme-spa:bg-[#1E2A27]">
          <div className="flex items-center justify-between bg-[#1E5646] px-4 py-3 text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <MessageSquare size={18} />
              Написать Сергею
            </span>
            <button type="button" onClick={onClose} aria-label="Закрыть">
              <X size={20} />
            </button>
          </div>
          <div className="flex max-h-64 flex-col gap-2 overflow-y-auto p-4">
            {messages.length === 0 && (
              <p className="text-center text-sm opacity-60">
                Напишите Сергею — ответ в чате или мессенджере
              </p>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                  m.from === "guest"
                    ? "ml-auto bg-[#1E5646] text-white"
                    : "mr-auto bg-[#C8A252]/25 text-[#1E5646] theme-spa:text-[#E8EBE9]"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="flex gap-2 border-t border-[#1E5646]/10 p-3 theme-spa:border-[#C8A252]/15">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ваше сообщение…"
              className="flex-1 rounded-xl border border-[#1E5646]/15 bg-[#F7F5F0] px-3 py-2 text-sm theme-spa:bg-[#16221F]"
            />
            <button
              type="button"
              onClick={send}
              className="rounded-full bg-[#1E5646] p-2.5 text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
              aria-label="Отправить"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
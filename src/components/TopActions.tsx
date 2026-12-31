import { Facebook, Heart, Instagram, Send } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.38a6.34 6.34 0 0 0 6.38 6.34 6.34 6.34 0 0 0 6.35-6.34V8.75a8.2 8.2 0 0 0 4.86 1.58V6.88a4.85 4.85 0 0 1-1-.19z" />
    </svg>
  );
}

type Floater = { id: number; x: number };

export function TopActions() {
  const { thanksCount, incrementThanks, loginTelegramDemo, telegramUser, settings } =
    useApp();
  const [floaters, setFloaters] = useState<Floater[]>([]);

  const thank = () => {
    incrementThanks();
    const id = Date.now();
    const x = Math.random() * 40 - 20;
    setFloaters((f) => [...f, { id, x }]);
    setTimeout(() => setFloaters((f) => f.filter((item) => item.id !== id)), 900);
  };

  const socialClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[#1E5646]/15 bg-white/80 text-[#1E5646] transition hover:border-[#C8A252] hover:text-[#C8A252] theme-spa:border-[#C8A252]/30 theme-spa:bg-[#1E2A27] theme-spa:text-[#E8EBE9]";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <button
          type="button"
          onClick={thank}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5646] to-[#2A735C] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
        >
          <Heart className="fill-white/30" size={18} />
          Поблагодарить Сергея ❤️
          <span className="ml-1 min-w-[2ch] rounded-full bg-white/20 px-2 py-0.5 text-xs">
            {thanksCount}
          </span>
        </button>
        {floaters.map((f) => (
          <span
            key={f.id}
            className="animate-float-heart pointer-events-none absolute -top-2 left-1/2 text-sm font-bold text-rose-500"
            style={{ marginLeft: f.x }}
          >
            +1 ❤️
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={loginTelegramDemo}
        className="flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-700 theme-spa:text-sky-300"
      >
        <Send size={16} />
        {telegramUser ? telegramUser.name : "Войти через Telegram"}
      </button>

      <div className="ml-auto flex gap-2">
        <a
          href={settings.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
          aria-label="TikTok"
        >
          <TikTokIcon />
        </a>
        <a
          href={settings.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
          aria-label="Instagram"
        >
          <Instagram size={20} />
        </a>
        <a
          href={settings.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className={socialClass}
          aria-label="Facebook"
        >
          <Facebook size={20} />
        </a>
      </div>
    </div>
  );
}
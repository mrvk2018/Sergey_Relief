import { Moon, Sun } from "lucide-react";
import { useApp } from "../context/AppContext";

export function Header() {
  const { theme, setTheme } = useApp();

  return (
    <header className="sticky top-0 z-50 mb-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-white/60 px-4 py-3 shadow-lg backdrop-blur-md theme-spa:border-[#C8A252]/20 theme-spa:bg-[#16221F]/90">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-[#C8A252]">
          KIM SERGEI
        </p>
        <h1 className="text-sm font-semibold text-[#1E5646] theme-spa:text-[#E8EBE9]">
          Студия оздоровительного массажа
        </h1>
      </div>
      <button
        type="button"
        onClick={() => setTheme(theme === "day" ? "spa" : "day")}
        className="flex items-center gap-2 rounded-full border border-[#1E5646]/20 bg-[#1E5646]/10 px-3 py-2 text-sm font-medium text-[#1E5646] transition hover:bg-[#1E5646]/20 theme-spa:border-[#C8A252]/40 theme-spa:bg-[#C8A252]/15 theme-spa:text-[#C8A252]"
        aria-label={theme === "day" ? "Вечерний Spa-режим" : "Дневной режим"}
      >
        {theme === "day" ? <Moon size={18} /> : <Sun size={18} />}
        <span className="hidden sm:inline">
          {theme === "day" ? "Spa вечер" : "День"}
        </span>
      </button>
    </header>
  );
}
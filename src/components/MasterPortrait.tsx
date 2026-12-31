import { useRef, useState } from "react";
import { publicAsset } from "../lib/assets";
import { RibbonBadge } from "./RibbonBadge";

const TAP_WINDOW_MS = 2500;
const TAP_COUNT = 5;

export function MasterPortrait({ onSecretUnlock }: { onSecretUnlock: () => void }) {
  const taps = useRef<number[]>([]);
  const [pressed, setPressed] = useState(false);

  const handleTap = () => {
    const now = Date.now();
    taps.current = taps.current.filter((t) => now - t < TAP_WINDOW_MS);
    taps.current.push(now);
    setPressed(true);
    setTimeout(() => setPressed(false), 150);
    if (taps.current.length >= TAP_COUNT) {
      taps.current = [];
      onSecretUnlock();
    }
  };

  return (
    <div className="text-center">
      <button
        type="button"
        onClick={handleTap}
        className={`mx-auto block overflow-hidden rounded-3xl border-4 border-[#C8A252] shadow-xl transition-transform ${
          pressed ? "scale-[0.98]" : "hover:scale-[1.01]"
        }`}
        aria-label="Сергей Ким — мастер оздоровительного массажа"
      >
        <img
          src={publicAsset("images/avawebpwa.jpg")}
          alt="Сергей Ким — мастер оздоровительного массажа"
          className="aspect-[3/4] w-full max-w-[280px] object-cover"
          width={280}
          height={373}
          draggable={false}
        />
      </button>
      <h2 className="mt-4 text-lg font-semibold text-[#1E5646] theme-spa:text-[#E8EBE9]">
        Сергей Ким — Мастер оздоровительного массажа
      </h2>
      <div className="mt-2 flex justify-center">
        <RibbonBadge text="Добрый подход • Забота о спине" />
      </div>
    </div>
  );
}
import { useState } from "react";
import type { BackZoneId } from "../types";
import { Card } from "./ui/Card";

const ZONES: Record<
  BackZoneId,
  { label: string; path: string; tip: string }
> = {
  "neck-shoulders": {
    label: "Шея и плечи",
    path: "M 95 28 Q 120 22 145 28 L 150 55 Q 120 48 90 55 Z",
    tip: "Часто здесь скапливается усталость от сидячей работы. Лёгкая проработка помогает снять мышечное напряжение.",
  },
  scapula: {
    label: "Лопатки",
    path: "M 75 58 L 95 52 L 105 95 L 85 100 Z M 135 52 L 165 58 L 155 100 L 135 95 Z",
    tip: "Зона между лопатками любит внимание у тех, кто много стоит или носит рюкзак. Покажу, как разгрузить область дома.",
  },
  "lower-back": {
    label: "Поясница",
    path: "M 88 102 Q 120 108 152 102 L 148 138 Q 120 145 92 138 Z",
    tip: "Поясница часто реагирует на неудобный сон и долгие поездки. На осмотре оценим, нет ли явных зажимов.",
  },
  "legs-calves": {
    label: "Ноги / икры",
    path: "M 100 142 L 108 200 L 115 200 L 118 142 Z M 122 142 L 125 200 L 132 200 L 140 142 Z",
    tip: "После ходьбы и тренировок икры «просят» восстановительный массаж. Подскажу простые упражения и стретчинг.",
  },
};

export function BackMap({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState<BackZoneId | null>(null);
  const zone = active ? ZONES[active] : null;

  return (
    <Card className="p-6">
      <h2 className="text-lg font-bold text-[#1E5646] theme-spa:text-[#C8A252]">
        Ткни, где беспокоит
      </h2>
      <p className="mt-1 text-sm text-[#1E5646]/70 theme-spa:text-[#E8EBE9]/70">
        Интерактивная карта спины — выберите зону
      </p>
      <div className="mt-4 flex flex-col items-center gap-4 md:flex-row">
        <svg
          viewBox="0 0 240 220"
          className="w-full max-w-[240px]"
          role="img"
          aria-label="Силуэт спины"
        >
          <ellipse cx="120" cy="24" rx="22" ry="18" fill="#1E5646" opacity={0.15} />
          <path
            d="M 85 40 Q 120 35 155 40 L 165 195 Q 120 205 75 195 Z"
            fill="#1E5646"
            opacity={0.08}
            stroke="#1E5646"
            strokeWidth="1.5"
          />
          {(Object.keys(ZONES) as BackZoneId[]).map((id) => (
            <path
              key={id}
              d={ZONES[id].path}
              fill={
                active === id ? "rgba(200, 162, 82, 0.55)" : "rgba(30, 86, 70, 0.25)"
              }
              stroke={active === id ? "#C8A252" : "#1E5646"}
              strokeWidth="1.5"
              className="cursor-pointer transition hover:fill-[rgba(200,162,82,0.35)]"
              onClick={() => setActive(id)}
            >
              <title>{ZONES[id].label}</title>
            </path>
          ))}
        </svg>
        {zone && (
          <div className="flex-1 rounded-2xl border border-[#C8A252]/30 bg-[#1E5646]/5 p-4 theme-spa:bg-[#C8A252]/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C8A252]">
              Совет от Сергея · {zone.label}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#1E5646] theme-spa:text-[#E8EBE9]">
              {zone.tip}
            </p>
            <button
              type="button"
              onClick={onBook}
              className="mt-3 rounded-full bg-[#1E5646] px-4 py-2 text-sm font-medium text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
            >
              Записаться на бесплатный осмотр
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
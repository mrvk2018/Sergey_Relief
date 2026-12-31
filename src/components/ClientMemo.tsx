import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Card } from "./ui/Card";

const SECTIONS = [
  {
    title: "Как подготовиться к сеансу",
    body: [
      "Примите душ и наденьте удобное бельё.",
      "Не ешьте плотно за 1–2 часа до визита.",
      "Сообщите мастеру о чувствительных зонах — без стеснения.",
      "Приходите за 5 минут, чтобы спокойно переодеться.",
    ],
  },
  {
    title: "Что делать после массажа",
    body: [
      "Пейте воду — мышцам нужна гидратация.",
      "Избегайте тяжёлых тренировок в день сеанса.",
      "Тёплая ванна или душ помогут закрепить расслабление.",
      "При лёгкой крепатуре на следующий день — это нормально; при дискомфорте напишите Сергею.",
    ],
  },
];

export function ClientMemo() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Card className="overflow-hidden p-2">
      <h2 className="px-4 pt-4 text-lg font-bold text-[#1E5646] theme-spa:text-[#C8A252]">
        Памятка гостя
      </h2>
      {SECTIONS.map((s, i) => (
        <div key={s.title} className="border-t border-[#1E5646]/10 theme-spa:border-[#C8A252]/15">
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-[#1E5646] theme-spa:text-[#E8EBE9]"
            onClick={() => setOpen(open === i ? null : i)}
          >
            {s.title}
            <ChevronDown
              className={`transition ${open === i ? "rotate-180" : ""}`}
              size={18}
            />
          </button>
          {open === i && (
            <ul className="list-disc space-y-1 px-8 pb-4 text-sm text-[#1E5646]/85 theme-spa:text-[#E8EBE9]/80">
              {s.body.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </Card>
  );
}
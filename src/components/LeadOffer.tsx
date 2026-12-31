import { Sparkles } from "lucide-react";

export function LeadOffer({ onBook }: { onBook: () => void }) {
  return (
    <section className="rounded-3xl border border-[#C8A252]/40 bg-gradient-to-br from-[#1E5646] to-[#163D32] p-6 text-white shadow-xl">
      <div className="flex items-start gap-3">
        <Sparkles className="shrink-0 text-[#C8A252]" size={28} />
        <div>
          <h2 className="text-xl font-bold leading-snug">
            Бесплатно посмотрю спину и подскажу, где зажим
          </h2>
          <p className="mt-2 text-sm text-white/85">
            Первичный осмотр и консультация — без обязательств. Расскажу, какие
            зоны стоит расслабить и подойдёт ли вам оздоровительный массаж.
          </p>
          <button
            type="button"
            onClick={onBook}
            className="mt-4 rounded-full bg-[#C8A252] px-6 py-3 text-sm font-bold text-[#1a1208] shadow-lg transition hover:bg-[#E8D4A8]"
          >
            Записаться на бесплатный осмотр
          </button>
        </div>
      </div>
    </section>
  );
}
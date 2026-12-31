import { Copy, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";

export function ContactSection({ onOpenChat }: { onOpenChat: () => void }) {
  const { settings } = useApp();
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(settings.addressForTaxi);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const btn =
    "flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold shadow-md transition hover:brightness-105";

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-[#1E5646] theme-spa:text-[#C8A252]">
        Быстрая связь
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <a
          href={`https://t.me/share/url?text=${encodeURIComponent("Здравствуйте, Сергей! Хочу записаться.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-sky-500 text-white`}
        >
          <MessageCircle size={18} />
          Telegram
        </a>
        <a
          href={`https://wa.me/${settings.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-emerald-600 text-white`}
        >
          WhatsApp
        </a>
        <a
          href={`sms:${settings.phone}`}
          className={`${btn} bg-[#1E5646] text-white theme-spa:bg-[#2A4038]`}
        >
          <Phone size={18} />
          SMS
        </a>
        <button
          type="button"
          onClick={onOpenChat}
          className={`${btn} border-2 border-dashed border-[#C8A252] bg-[#C8A252]/15 text-[#1E5646] theme-spa:text-[#E8EBE9]`}
        >
          Написать Сергею
        </button>
      </div>

      <h2 className="text-lg font-bold text-[#1E5646] theme-spa:text-[#C8A252]">
        Навигация по Корее
      </h2>
      <div className="flex flex-wrap gap-3">
        <a
          href={settings.kakaoMap}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#FEE500] text-[#3C1E1E] px-5`}
        >
          <MapPin size={18} />
          KakaoMap
        </a>
        <a
          href={settings.naverMap}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#03C75A] text-white px-5`}
        >
          <MapPin size={18} />
          Naver Map
        </a>
        <button
          type="button"
          onClick={copyAddress}
          className={`${btn} border border-[#1E5646]/20 bg-white/80 text-[#1E5646] theme-spa:border-[#C8A252]/30 theme-spa:bg-[#1E2A27] theme-spa:text-[#E8EBE9]`}
        >
          <Copy size={18} />
          {copied ? "Скопировано!" : "Скопировать адрес для такси"}
        </button>
      </div>
    </section>
  );
}
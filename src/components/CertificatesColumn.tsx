import { Award, ScrollText } from "lucide-react";
import { useState } from "react";
import { publicAsset } from "../lib/assets";
import { Card } from "./ui/Card";
import { Modal } from "./ui/Modal";
import { WaxSeal } from "./WaxSeal";

export function CertificatesColumn() {
  const [certModal, setCertModal] = useState(false);

  return (
    <nav className="flex flex-col gap-4" aria-label="Регалии и сертификаты">
      <button
        type="button"
        onClick={() => setCertModal(true)}
        className="text-left transition hover:scale-[1.01]"
      >
        <Card className="relative overflow-hidden p-5">
          <div
            className="pointer-events-none absolute -right-6 -top-2 h-24 w-32 rotate-12 opacity-90"
            style={{
              background:
                "linear-gradient(180deg, #8B1E3F 0%, #6B2D3C 50%, #8B1E3F 100%)",
              boxShadow: "inset 0 2px 4px rgba(255,255,255,0.2)",
            }}
            aria-hidden
          />
          <CertBadge>Корейский сертификат</CertBadge>
          <h3 className="mt-3 pr-16 text-sm font-bold text-[#1E5646] theme-spa:text-[#E8EBE9]">
            Инструктор спортивного массажа (스포츠마사지 강사증)
          </h3>
          <p className="mt-2 text-xs text-[#1E5646]/80 theme-spa:text-[#E8EBE9]/75">
            № 제 11567 호 · The Korea Health care Manager Approved Association
          </p>
          <p className="text-xs text-[#1E5646]/70 theme-spa:text-[#E8EBE9]/65">
            Выдано 2026.05.12
          </p>
          <div className="mt-4 flex justify-end">
            <WaxSeal label="Официально в РК" variant="burgundy" />
          </div>
        </Card>
      </button>

      <Card className="relative overflow-hidden p-5">
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-3"
          style={{
            background:
              "linear-gradient(90deg, #C8A252, #E8D4A8, #C8A252)",
          }}
          aria-hidden
        />
        <ScrollText className="text-[#C8A252]" size={22} />
        <h3 className="mt-2 text-sm font-bold text-[#1E5646] theme-spa:text-[#E8EBE9]">
          Школа массажа Валерия Красавина
        </h3>
        <p className="mt-1 text-xs text-[#1E5646]/80 theme-spa:text-[#E8EBE9]/75">
          Диплом № 6332024002638 · г. Самара, 2018
        </p>
        <p className="text-xs leading-relaxed text-[#1E5646]/70 theme-spa:text-[#E8EBE9]/65">
          Квалификация: классический массаж и прикладная эстетика тела
        </p>
        <div className="mt-3 flex items-end justify-between">
          <WaxSeal label="Опыт с 2018 года" variant="gold" size={48} />
        </div>
      </Card>

      <Card className="p-5">
        <Award className="text-[#C8A252]" size={24} />
        <h3 className="mt-2 text-sm font-bold text-[#1E5646] theme-spa:text-[#E8EBE9]">
          Философия Доброго Айболита
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1E5646]/85 theme-spa:text-[#E8EBE9]/80">
          Бесплатный первичный осмотр спины и консультация — без навязывания
          услуг. Вы сами решаете, нужен ли сеанс.
        </p>
        <div className="mt-4 flex justify-center">
          <WaxSeal label="С заботой о гостях" variant="gold" />
        </div>
      </Card>

      <Modal
        open={certModal}
        onClose={() => setCertModal(false)}
        title="스포츠마사지 강사증 — 제 11567 호"
        wide
      >
        <img
          src={publicAsset("images/image_be054340.jpg")}
          alt="Корейский сертификат инструктора спортивного массажа"
          className="w-full rounded-2xl shadow-lg"
        />
      </Modal>
    </nav>
  );
}

function CertBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#1E5646]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#1E5646] theme-spa:bg-[#C8A252]/15 theme-spa:text-[#C8A252]">
      {children}
    </span>
  );
}
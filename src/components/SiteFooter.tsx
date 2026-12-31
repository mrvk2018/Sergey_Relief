import { useApp } from "../context/AppContext";

export function SiteFooter() {
  const { settings } = useApp();

  return (
    <footer className="mt-8 rounded-3xl border border-[#1E5646]/15 bg-[#1E5646]/5 p-6 text-xs leading-relaxed text-[#1E5646]/85 theme-spa:border-[#C8A252]/20 theme-spa:bg-[#0F1614] theme-spa:text-[#E8EBE9]/75">
      <p className="font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
        Юридическая информация (대한민국)
      </p>
      <dl className="mt-3 grid gap-1 sm:grid-cols-2">
        <div>
          <dt className="opacity-70">상호</dt>
          <dd>
            {settings.businessNameRu} ({settings.businessNameKo})
          </dd>
        </div>
        <div>
          <dt className="opacity-70">대표자</dt>
          <dd>{settings.representative}</dd>
        </div>
        <div>
          <dt className="opacity-70">사업자등록번호</dt>
          <dd>{settings.regNumber}</dd>
        </div>
        <div>
          <dt className="opacity-70">자격증번호</dt>
          <dd>{settings.certNumber}</dd>
        </div>
        <div>
          <dt className="opacity-70">연락처</dt>
          <dd>
            {settings.phone} · {settings.address}
          </dd>
        </div>
      </dl>
      <p className="mt-4 border-t border-[#1E5646]/10 pt-4 theme-spa:border-[#C8A252]/15">
        Услуги носят исключительно оздоровительный и расслабляющий характер и не
        являются медицинской деятельностью.
        <br />
        <span className="opacity-90">
          본 서비스는 건강 증진 및 휴식을 위한 마사지이며 의료 행위가 아닙니다.
        </span>
      </p>
    </footer>
  );
}
export function RibbonBadge({ text }: { text: string }) {
  return (
    <div className="relative inline-flex items-center">
      <div
        className="relative z-10 px-4 py-1 text-xs font-semibold tracking-wide text-[#1a1208] shadow-md"
        style={{
          background: "linear-gradient(135deg, #E8D4A8 0%, #C8A252 45%, #B8923E 100%)",
          clipPath:
            "polygon(8px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 8px 100%, 0 50%)",
        }}
      >
        {text}
      </div>
      <span
        className="absolute -left-1 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[10px] border-r-[6px] border-y-transparent border-r-[#9A7A3A]"
        aria-hidden
      />
      <span
        className="absolute -right-1 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[10px] border-l-[6px] border-y-transparent border-l-[#9A7A3A]"
        aria-hidden
      />
    </div>
  );
}
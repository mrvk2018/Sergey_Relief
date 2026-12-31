import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`rounded-3xl border border-white/60 bg-white/70 shadow-xl backdrop-blur-md theme-spa:border-[#C8A252]/25 theme-spa:bg-[#1E2A27]/80 ${className}`}
    >
      {children}
    </div>
  );
}
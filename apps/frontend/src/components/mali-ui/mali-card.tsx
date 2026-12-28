import type { ReactNode } from "react";

export function MaliCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`rounded-[20px] border border-[#DCE5F2] bg-white p-5 shadow-sm ${className}`}
    >
      {children}
    </article>
  );
}

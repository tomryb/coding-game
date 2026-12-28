import type { ButtonHTMLAttributes, ReactNode } from "react";

type MaliButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function MaliButton({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: MaliButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-[#2F66D4] text-white hover:bg-[#2857B4]"
      : "border-2 border-[#DCE5F2] bg-white text-[#24324A] hover:border-[#3977F6]";

  return (
    <button
      type={type}
      className={`rounded-2xl px-6 py-4 font-black transition focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#3977F6]/30 ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

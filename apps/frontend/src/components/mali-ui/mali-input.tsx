import type { InputHTMLAttributes } from "react";
import type { FieldError } from "react-hook-form";

type MaliInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: FieldError;
};

export function MaliInput({ label, error, id, ...props }: MaliInputProps) {
  return (
    <label htmlFor={id} className="grid gap-2 text-sm font-black text-[#24324A]">
      {label}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="min-h-12 rounded-xl border-2 border-[#DCE5F2] bg-white px-4 py-3 font-normal text-[#24324A] outline-none focus:border-[#3977F6]"
        {...props}
      />
      {error ? (
        <span id={`${id}-error`} className="font-normal text-[#B23A48]" role="alert">
          {error.message}
        </span>
      ) : null}
    </label>
  );
}

import { useId, useState, type InputHTMLAttributes } from "react";

type Props = {
  label: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function FormField({
  label,
  error,
  type = "text",
  ...rest
}: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label
        htmlFor={id}
        className={`relative block rounded-md border bg-white px-3 pb-2 pt-2 focus-within:border-[#202020]/50 ${
          error ? "border-[#d1372a]" : "border-[#202020]/15"
        }`}
      >
        <span className="block text-xs font-medium text-[#202020]">
          {label}
        </span>
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          className="mt-1 w-full bg-transparent pr-8 text-[15px] text-[#202020] outline-none placeholder:text-[#202020]/40"
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#202020]/40 hover:text-[#202020]/70"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {!visible && <path d="M3 21L21 3" />}
            </svg>
          </button>
        )}
      </label>
      {error && <p className="mt-1 text-xs text-[#d1372a]">{error}</p>}
    </div>
  );
}

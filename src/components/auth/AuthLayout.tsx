import Icons from "@/assets/icons";
import PhoneMockup from "@/pages/Auth/components/PhoneMockup";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-white md:grid-cols-2">
      <style>{`
        @keyframes wave { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.55); } }
        .wave-bar { animation: wave 1.1s ease-in-out infinite; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .wave-bar { animation: none; } }
      `}</style>

      <div className="flex flex-col mx-auto px-6 py-8 md:pl-[8%] md:pr-10">
        <img src={Icons.iconLogo} width={100} />
        <div className="mx-auto mt-3 w-full max-w-116 md:mx-0 md:mt-10">
          {children}
        </div>
      </div>

      <aside
        className="relative m-0 hidden flex-col items-center justify-between rounded-l-2xl px-8 py-16 md:flex"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #fbe0d8 0%, #fdeee9 45%, #fff9f7 100%)",
        }}
      >
        <div className="flex flex-1 items-center">
          <PhoneMockup />
        </div>

        <div className="flex max-w-md items-start gap-3 self-center">
          <svg
            width="20"
            height="22"
            viewBox="0 0 20 22"
            fill="none"
            stroke="#dc4c3e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-5 shrink-0"
            aria-hidden="true"
          >
            <path d="M3 8v6M7 3v16M11 7v8M15 5v12M19 9v4" />
          </svg>
          <div className="text-[13px] leading-6 text-[#202020]/70">
            <p className="text-base text-[#202020]/80">
              New: Dictate your tasks with Ramble
            </p>
            <p>
              Turn your thoughts into tasks. Just talk, and Ramble handles the
              rest.
            </p>
            <p>
              Available on{" "}
              <a
                className="underline"
                href="https://www.todoist.com/downloads"
                target="_blank"
                rel="noopener noreferrer"
              >
                Desktop
              </a>
              ,{" "}
              <a
                className="underline"
                href="https://www.todoist.com/downloads/ios"
                target="_blank"
                rel="noopener noreferrer"
              >
                iOS
              </a>
              ,{" "}
              <a
                className="underline"
                href="https://www.todoist.com/downloads/android"
                target="_blank"
                rel="noopener noreferrer"
              >
                Android
              </a>{" "}
              and more.{" "}
              <a
                className="underline"
                href="https://www.todoist.com/help/articles/21532676695580"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn more
              </a>
              .
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

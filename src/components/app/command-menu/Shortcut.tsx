import { Fragment, type ReactNode } from "react";

export type ShortcutKeys = {
  keys: string[];
  sequence?: boolean; // true: bấm lần lượt "G then H", false: bấm cùng lúc "Ctrl K"
};

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded bg-[#202020]/6 px-1.5 py-0.5 font-sans text-[13px] leading-none text-[#202020]/60">
      {children}
    </kbd>
  );
}

export default function Shortcut({ keys, sequence = false }: ShortcutKeys) {
  if (sequence) {
    return (
      <span className="flex items-center gap-1.5 text-[13px] text-[#202020]/60">
        {keys.map((key, i) => (
          <Fragment key={i}>
            {i > 0 && <span>then</span>}
            <Kbd>{key}</Kbd>
          </Fragment>
        ))}
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1">
      {keys.map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </span>
  );
}

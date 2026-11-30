import { PlusIcon } from "../icons";

const Sparkle = ({
  x,
  y,
  s,
  color,
}: {
  x: number;
  y: number;
  s: number;
  color: string;
}) => (
  <path
    d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8Z"
    fill={color}
    transform={`translate(${x} ${y}) scale(${s})`}
  />
);

function Illustration() {
  return (
    <svg
      width="240"
      height="190"
      viewBox="0 0 240 190"
      fill="none"
      aria-hidden="true"
    >
      {/* nền mờ và bóng đổ */}
      <ellipse cx="120" cy="92" rx="100" ry="76" fill="#f6f4ef" />
      <ellipse cx="120" cy="166" rx="62" ry="7" fill="#e3edd9" />

      {/* lá bên trái */}
      <path d="M44 132c-10-14-6-30 6-38 8 14 8 30-6 38z" fill="#c4dcae" />
      <path d="M62 140c-12-8-14-22-8-32 10 8 14 20 8 32z" fill="#a9cf8f" />

      {/* khay */}
      <path d="M66 108L84 72h72l18 36z" fill="#ffc93c" />
      <path
        d="M66 108h28q3 14 26 14t26-14h28v42q0 8-8 8H74q-8 0-8-8z"
        fill="#ffe7a0"
      />
      <path
        d="M94 108q3 14 26 14t26-14"
        stroke="#f3c757"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* lá bên phải */}
      <path
        d="M186 60c22-8 30 14 22 40-6 20-18 34-30 44-6-30-4-62 8-84z"
        fill="#628f5e"
      />
      <path d="M190 120c10-14 22-16 28-8-4 14-16 22-28 8z" fill="#c4dcae" />

      <Sparkle x={178} y={34} s={1.5} color="#ffc93c" />
      <Sparkle x={34} y={70} s={0.8} color="#ffd978" />
      <Sparkle x={216} y={96} s={0.9} color="#ffd978" />
    </svg>
  );
}

export default function InboxEmptyState({
  onAddTask,
}: {
  onAddTask: () => void;
}) {
  return (
    <div className="mt-24 flex flex-col items-center text-center">
      <Illustration />
      <h2 className="mt-6 text-base font-semibold">Capture now, plan later</h2>
      <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#202020]/65">
        Inbox is your go-to spot for quick task entry. Clear your mind now,
        organize when you’re ready.
      </p>
      <button
        type="button"
        onClick={onAddTask}
        className="mt-4 flex h-9 items-center gap-2 rounded-md bg-[#d1372a] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#b82e22]"
      >
        <PlusIcon width={18} height={18} />
        Add task
      </button>
    </div>
  );
}

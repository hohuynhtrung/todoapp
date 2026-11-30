import { MarkReadIcon } from "../icons";

type Props = { disabled?: boolean; onClick?: () => void };

export default function MarkAllReadButton({
  disabled = false,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex h-8 items-center gap-2 rounded-md px-2 text-[14px] font-medium text-[#202020]/70 transition-colors hover:bg-[#202020]/[0.07] hover:text-[#202020] disabled:cursor-not-allowed disabled:text-[#202020]/35 disabled:hover:bg-transparent"
    >
      <MarkReadIcon />
      Mark all as read
    </button>
  );
}

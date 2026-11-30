import type { ReactNode } from "react";
import IconButton from "./IconButton";
import { CommentIcon, DisplayIcon, MoreIcon } from "./icons";

export function DisplayButton() {
  return (
    <button
      type="button"
      className="flex h-8 items-center gap-2 rounded-md px-2 text-[14px] font-medium text-[#202020]/70 hover:bg-[#202020]/[0.07] hover:text-[#202020] cursor-pointer"
    >
      <DisplayIcon />
      Display
    </button>
  );
}

export default function PageTopBar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-14 items-center justify-end gap-1 px-6">
      {children ?? (
        <>
          <DisplayButton />
          <IconButton label="Comments">
            <CommentIcon />
          </IconButton>
          <IconButton label="More actions">
            <MoreIcon />
          </IconButton>
        </>
      )}
    </div>
  );
}

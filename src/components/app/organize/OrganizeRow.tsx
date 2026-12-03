import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import IconButton from "../IconButton";
import { EditIcon, StarIcon, TrashIcon } from "../icons";

type Props = {
  to: string;
  icon: ReactNode;
  name: string;
  meta?: ReactNode;
  favorite: boolean;
  onToggleFavorite: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function OrganizeRow({
  to,
  icon,
  name,
  meta,
  favorite,
  onToggleFavorite,
  onEdit,
  onDelete,
}: Props) {
  return (
    <li className="group flex items-center gap-1 border-b border-[#202020]/[0.08]">
      <Link
        to={to}
        className="flex min-w-0 flex-1 items-center gap-3 py-3 text-[14px]"
      >
        {icon}
        <span className="truncate">{name}</span>
      </Link>

      {meta && (
        <span className="shrink-0 pr-1 text-xs text-[#202020]/50">{meta}</span>
      )}

      <div className="flex shrink-0 items-center">
        <IconButton
          label={favorite ? "Remove from favorites" : "Add to favorites"}
          onClick={onToggleFavorite}
          className={
            favorite
              ? ""
              : "opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
          }
        >
          <StarIcon
            filled={favorite}
            width={18}
            height={18}
            style={favorite ? { color: "#eb8909" } : undefined}
          />
        </IconButton>
        <div className="flex items-center opacity-0 focus-within:opacity-100 group-hover:opacity-100">
          <IconButton label={`Edit ${name}`} onClick={onEdit}>
            <EditIcon width={18} height={18} />
          </IconButton>
          <IconButton label={`Delete ${name}`} onClick={onDelete}>
            <TrashIcon width={18} height={18} />
          </IconButton>
        </div>
      </div>
    </li>
  );
}

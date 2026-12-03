import IconButton from "../IconButton";
import { StarIcon } from "../icons";

type Props = { active: boolean; onToggle: () => void };

export default function FavoriteButton({ active, onToggle }: Props) {
  return (
    <IconButton
      label={active ? "Remove from favorites" : "Add to favorites"}
      onClick={onToggle}
      aria-pressed={active}
    >
      <StarIcon
        filled={active}
        width={18}
        height={18}
        style={active ? { color: "#eb8909" } : undefined}
      />
    </IconButton>
  );
}

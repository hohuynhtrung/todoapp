import { PROJECT_COLORS, projectColorName } from "@/utils/project-colors";

type Props = { value: string; onChange: (key: string) => void };

export default function ColorPicker({ value, onChange }: Props) {
  return (
    <div>
      <p className="text-[13px] font-semibold">
        Color{" "}
        <span className="font-normal text-[#202020]/55">
          · {projectColorName(value)}
        </span>
      </p>
      <div
        role="radiogroup"
        aria-label="Color"
        className="mt-2 grid grid-cols-10 gap-2"
      >
        {PROJECT_COLORS.map((c) => {
          const selected = c.key === value;
          return (
            <button
              key={c.key}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={c.name}
              title={c.name}
              onClick={() => onChange(c.key)}
              className={`h-6 w-6 rounded-full ring-offset-2 transition ${
                selected
                  ? "ring-2 ring-[#202020]/70"
                  : "hover:ring-2 hover:ring-[#202020]/20"
              }`}
              style={{ background: c.hex }}
            />
          );
        })}
      </div>
    </div>
  );
}

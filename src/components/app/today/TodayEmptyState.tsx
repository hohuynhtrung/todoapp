const TODAY_ILLUSTRATION =
  "https://todoist.b-cdn.net/assets/images/e9e4281fdbb34edf.png";

export default function TodayEmptyState({ name }: { name?: string }) {
  return (
    <div className="mt-2 flex flex-col items-center text-center">
      <img
        src={TODAY_ILLUSTRATION}
        alt=""
        decoding="async"
        className="h-auto w-[260px] select-none"
        draggable={false}
      />
      <h2 className="mt-5 text-base font-semibold">
        Have a marvelous day off{name ? `, ${name}` : ""}!
      </h2>
      <p className="mt-2 max-w-[340px] text-[14px] leading-6 text-[#202020]/65">
        Schedule days off in the Productivity tab of your Settings menu.
      </p>
    </div>
  );
}

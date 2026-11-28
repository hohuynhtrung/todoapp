const Illustration = () => (
  <svg
    width="120"
    height="104"
    viewBox="0 0 120 104"
    fill="none"
    aria-hidden="true"
  >
    {/* Đường cong vẽ tay màu hồng */}
    <path
      d="M30 30c18 10 34 6 40 26 5 16-6 30-24 34"
      stroke="#f5c9bb"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M44 18c14 8 30 14 36 32"
      stroke="#f5c9bb"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Hình ly/nón màu xanh nhạt */}
    <path
      d="M8 22l30-8 6 20c1 6-4 10-9 10l-18 2c-6 1-10-4-9-9z"
      fill="#a9d4d2"
    />
    <path
      d="M8 22l30-8"
      stroke="#7fb8b5"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Ngôi sao/mặt trời vàng */}
    <g transform="translate(86 24)">
      {Array.from({ length: 10 }).map((_, i) => (
        <path
          key={i}
          d="M0 -20l4 12h-8z"
          fill="#f7b731"
          transform={`rotate(${i * 36})`}
        />
      ))}
      <circle r="12" fill="#f9c74f" />
    </g>

    {/* Khối lá xanh bên dưới */}
    <path
      d="M34 74c2-12 16-16 24-8 8 8 4 22-8 26-10 3-18-6-16-18z"
      fill="#8fb98a"
    />
    <path
      d="M44 78c4 2 8 6 8 14"
      stroke="#6f9a6b"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* Chấm trang trí */}
    <circle cx="20" cy="76" r="3" fill="#a9cf9d" />
    <circle cx="66" cy="96" r="3.5" fill="#6f9a6b" />
  </svg>
);

export default function AiBanner() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 md:flex-row md:gap-8">
        <div className="shrink-0">
          <Illustration />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-bold text-[#202020]">
            Powerful AI, kept simple
          </h3>
          <p className="mt-1 text-lg leading-8 text-[#202020]/60">
            Bring AI into your Todoist workflows, while ensuring your data stays
            protected and private to you.
          </p>
        </div>

        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#e44332] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c9382a]"
        >
          Learn about AI in Todoist
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  );
}

const ASSET = "https://www.todoist.com/_astro";
const img = (file: string) =>
  `https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_280/${encodeURIComponent(
    `${ASSET}/${file}`,
  )}`;

const STATS = [
  {
    value: "30+ million",
    label: "app downloads",
    image: img("stat-box-1.Bkgi9Q-p.png"),
  },
  {
    value: "2+ billion",
    label: "tasks completed",
    image: img("stat-box-2.B9tUNqfb.png"),
  },
  {
    value: "160+ countries",
    label: "worldwide",
    image: img("stat-box-3.CBim8Ff0.png"),
  },
  {
    value: "1+ million",
    label: "Pro users",
    image: img("stat-box-4.DMPX8G_p.png"),
  },
];

const Chevron = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 3l4 4-4 4" />
  </svg>
);

function StatBox({ stat }: { stat: (typeof STATS)[number] }) {
  return (
    <div className="w-70 shrink-0 pr-6 text-center">
      <img
        src={stat.image}
        alt=""
        loading="lazy"
        width={280}
        height={275}
        className="block w-full"
      />
      <p className="mt-6 text-xl font-bold text-[#202020]">{stat.value}</p>
      <p className="mt-1 text-base font-medium text-[#202020]/50">
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="px-6 py-20 md:py-28">
      <style>{`
        @keyframes stats-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .stats-track {
          animation: stats-marquee 28s linear infinite;
        }
        .stats-viewport:hover .stats-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .stats-track { animation: none; }
        }
      `}</style>

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Bên trái: nội dung */}
        <div className="max-w-md">
          <h2 className="text-4xl font-bold leading-tight text-[#202020] md:text-[40px]">
            A task manager you
            <br />
            can trust for life
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#202020]/60">
            Independent, bootstrapped, and remote since 2011. The only people we
            answer to are the ones who use Todoist.
          </p>

          <a
            href="#"
            className="mt-5 inline-flex items-center gap-1.5 text-base font-medium text-[#1a5fa8] hover:underline"
          >
            Read our story <Chevron />
          </a>
        </div>

        {/* Bên phải: ảnh chạy từ phải sang trái, mờ dần hai đầu */}
        <div
          className="stats-viewport overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)",
          }}
        >
          <div className="stats-track flex w-max">
            {/* Bộ 1 */}
            {STATS.map((stat) => (
              <StatBox key={stat.value} stat={stat} />
            ))}
            {/* Bộ 2 (nhân bản để vòng lặp liền mạch) */}
            {STATS.map((stat) => (
              <div key={`dup-${stat.value}`} aria-hidden="true">
                <StatBox stat={stat} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

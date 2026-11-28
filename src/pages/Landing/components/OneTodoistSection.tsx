const CARDS = [
  {
    title: "For your team",
    description:
      "Set your work routines, assign tasks, and always see where everything stands.",
    link: "Explore Todoist for Business",
    href: "#",
    image:
      "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_528/https%3A%2F%2Fwww.todoist.com%2F_astro%2Ffor-teams.CJlstY4G.png",
  },
  {
    title: "For your life",
    description:
      "Organize everything on your mind, privately stored in one place. Free, on every device.",
    link: "Explore Todoist for Personal",
    href: "#",
    image:
      "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_528/https%3A%2F%2Fwww.todoist.com%2F_astro%2Ffor-individuals.BMoEzB3K.png",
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

export default function OneTodoistSection() {
  return (
    <section>
      {/* Khối trên: #fcfcfc -> #fff9eb */}
      <div className="bg-gradient-to-b from-[#fcfcfc] to-[#fff9eb] px-6 pb-16 pt-16 md:pt-20">
        <h2 className="text-center text-4xl font-bold leading-tight text-[#202020] md:text-5xl">
          One Todoist, at work and at home
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-2xl border border-[#202020]/10 bg-white"
            >
              {/* Ảnh minh họa, bị cắt bên phải giống bản gốc */}
              <div className="h-64 overflow-hidden border-b border-[#202020]/10">
                <img
                  src={card.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-left-top"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-[#202020]">
                  {card.title}
                </h3>
                <p className="mt-3 text-lg leading-8 text-[#202020]/60">
                  {card.description}
                </p>
                <a
                  href={card.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-[#1a5fa8] hover:underline"
                >
                  {card.link} <Chevron />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Khối dưới: #fff9eb -> #fcfcfc */}
      <div className="bg-gradient-to-b from-[#fff9eb] to-[#fcfcfc] px-6 pb-20 pt-12 md:pb-28">
        <figure className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <blockquote className="text-xl font-bold leading-snug text-[#202020] md:text-2xl">
            “I had used Todoist for 11 years. Then I thought, hang on, this
            might actually be useful in my business. Now my whole life is in
            there.”
          </blockquote>

          <figcaption className="mt-8 flex flex-col items-center">
            {/* Avatar tạm bằng chữ cái, thay bằng <img> khi có ảnh thật */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#8a7a6a] to-[#4a3f36] text-sm font-semibold text-white">
              FG
            </div>
            <p className="mt-3 text-sm font-semibold text-[#202020]">
              Fiona Gray
            </p>
            <p className="text-sm text-[#202020]/60">
              Director, Tax Adept Accountants
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

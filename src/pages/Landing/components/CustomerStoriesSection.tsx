const Chevron = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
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

const Tag = ({ children }: { children: string }) => (
  <span className="rounded-md bg-[#202020]/[0.07] px-3 py-1.5 text-sm font-medium text-[#202020]/70">
    {children}
  </span>
);

const ReadStory = ({ href = "#" }: { href?: string }) => (
  <a
    href={href}
    className="inline-flex items-center gap-1.5 text-base font-medium text-[#1a5fa8] hover:underline"
  >
    Read story <Chevron />
  </a>
);

const STORY_CARDS = [
  {
    title:
      "How a Cross-Functional Team at Nasdaq Built a Scalable System with Todoist",
    image:
      "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_340/https%3A%2F%2Fwww.todoist.com%2F_astro%2Fcustomers-nasdaq.LlvKIme_.png",
    tags: ["Financial technology"],
    href: "#",
  },
  {
    title:
      "How a Marketing Agency Uses Todoist to Manage Photographers and Videographers In the Field",
    image:
      "https://res.cloudinary.com/imagist/image/fetch/q_auto,f_auto,c_scale,w_340/https%3A%2F%2Fwww.todoist.com%2F_astro%2Fcustomers-in-gear-media.DEbOlts_.png",
    tags: ["AI", "Consultancy"],
    href: "#",
  },
];

const cardBase =
  "flex flex-col overflow-hidden rounded-xl border border-[#202020]/10";

function StoryCard({ card }: { card: (typeof STORY_CARDS)[number] }) {
  return (
    <article className={`${cardBase} bg-white`}>
      <img
        src={card.image}
        alt=""
        loading="lazy"
        className="aspect-340/180 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="pr-6 text-[15px] font-semibold leading-snug text-[#202020]">
          {card.title}
        </h3>
        <div className="mt-4">
          <ReadStory href={card.href} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {card.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}

function QuoteCard() {
  return (
    <article className={`${cardBase} border-[#202020]/15  p-4`}>
      <blockquote className="text-lg leading-8 text-[#202020]/60">
        “Todoist's MCP is a huge unlock for all of us because it allows us to
        streamline the way that our information is categorized, regardless of
        what tool we're using.”
      </blockquote>

      <div className="mt-4 flex items-center gap-3">
        {/* Avatar tạm bằng chữ cái, thay bằng <img> khi có ảnh thật */}
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#9aa58f] to-[#5d6a55] text-[10px] font-semibold text-white">
          GF
        </div>
        <p className="text-sm font-medium leading-snug text-[#202020]">
          Grant Fuellenbach,
          <br />
          Founder, GO First
        </p>
      </div>

      {/* mt-auto đẩy phần link + tag xuống đáy card */}
      <div className="mt-auto pt-8">
        <ReadStory />
        <div className="mt-4 flex flex-wrap gap-2">
          <Tag>Creative</Tag>
        </div>
      </div>
    </article>
  );
}

export default function CustomerStoriesSection() {
  return (
    <section className="bg-[#fcfcfc] px-6 py-20 md:py-28">
      <h2 className="text-center text-4xl font-bold leading-tight text-[#202020] md:text-5xl">
        See how teams use Todoist
      </h2>

      <div className="mx-auto mt-14 grid max-w-250 gap-6 md:grid-cols-3">
        <StoryCard card={STORY_CARDS[0]} />
        <QuoteCard />
        <StoryCard card={STORY_CARDS[1]} />
      </div>

      <div className="mt-12 flex flex-col items-center gap-8">
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a5fa8] hover:underline"
        >
          Read how teams like yours run on Todoist <Chevron size={12} />
        </a>

        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-lg bg-[#e44332] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#c9382a]"
        >
          Start for free <Chevron size={14} />
        </a>
      </div>
    </section>
  );
}

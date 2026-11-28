import type { ReactNode } from "react";

type Review = {
  quote: ReactNode;
  name: string;
  role: string;
  initials: string;
  avatarClass: string; // màu nền avatar tạm
};

const REVIEWS: Review[] = [
  {
    quote: (
      <>
        “Somebody asks me for something, I add it straight to my Todoist.{" "}
        <strong className="font-bold">I know it won’t get forgotten</strong>,
        and I know it will be done.”
      </>
    ),
    name: "Marcus Knight",
    role: "Co-Founder, Prospect Knight",
    initials: "MK",
    avatarClass: "from-[#6b5d52] to-[#2f2924]",
  },
  {
    quote: (
      <>
        “We see 500 patients a week. Todoist keeps the things that could fall
        through the cracks from falling through.”
      </>
    ),
    name: "Dr. Philip Cordova",
    role: "Owner, CORE Chiropractic",
    initials: "PC",
    avatarClass: "from-[#a9b4bd] to-[#5f6c77]",
  },
  {
    quote: (
      <>
        “
        <strong className="font-bold">
          Todoist made us way more productive.
        </strong>{" "}
        What good is a tool if you cannot motivate people to use it? Otherwise
        it’s another burden you have to carry.”
      </>
    ),
    name: "Luís Clara Gomes",
    role: "Electronic musician, MXGPU",
    initials: "LG",
    avatarClass: "from-[#f2a14c] to-[#c4631d]",
  },
];

const Sparkle = ({
  className = "",
  size = 20,
}: {
  className?: string;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 0c.6 5.6 2.4 8.6 4.6 9.9C18.8 11.2 21.6 11.8 24 12c-2.4.2-5.2.8-7.4 2.1C14.4 15.4 12.6 18.4 12 24c-.6-5.6-2.4-8.6-4.6-9.9C5.2 12.8 2.4 12.2 0 12c2.4-.2 5.2-.8 7.4-2.1C9.6 8.6 11.4 5.6 12 0z"
      fill="#fbd370"
    />
  </svg>
);

export default function ReviewsSection() {
  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-250 gap-7 md:grid-cols-3">
        {REVIEWS.map((review) => (
          <figure
            key={review.name}
            className="flex flex-col justify-between rounded-xl border border-[#202020]/10 bg-white p-6"
          >
            <blockquote className="text-[17px] leading-7 text-[#202020]/65">
              {review.quote}
            </blockquote>

            <figcaption className="mt-8 flex items-center gap-3">
              {/* Avatar tạm bằng chữ cái, thay bằng <img> khi có ảnh thật */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-xs font-semibold text-white ${review.avatarClass}`}
              >
                {review.initials}
              </div>
              <div className="text-sm leading-snug text-[#202020]">
                <p>{review.name}</p>
                <p className="mt-1">{review.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Dòng chữ viết tay + sao lấp lánh */}
      <div className="relative mx-auto mt-14 max-w-xs text-center">
        <Sparkle size={18} className="absolute -left-10 top-0" />
        <p
          className="text-lg leading-8 text-[#202020]/65"
          style={{
            fontFamily: "'Caveat', 'Patrick Hand', 'Comic Sans MS', cursive",
          }}
        >
          … and 347K+ ★★★★★ reviews on Google Play and App Store
        </p>
        <Sparkle size={26} className="absolute -right-12 bottom-0" />
        <Sparkle size={12} className="absolute -right-5 top-0 translate-y-5" />
      </div>
    </section>
  );
}

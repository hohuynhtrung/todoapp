const HERO_VIDEO_URL =
  "https://res.cloudinary.com/imagist/video/upload/v1791388575/systems_thinker-hero-horizontal_yr7lk4.mp4";

export default function ShowcaseVideoSection() {
  return (
    <section className="pb-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)]">
          <video
            src={HERO_VIDEO_URL}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Todoist task workflow preview"
            className="w-full h-auto block object-cover"
          />
        </div>
      </div>
    </section>
  );
}

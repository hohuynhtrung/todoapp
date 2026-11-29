import PageTopBar from "@/components/app/PageTopBar";

export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-full flex-col">
      <PageTopBar />
      <div className="mx-auto w-full max-w-[800px] px-6">
        <h1 className="mt-2 text-[26px] font-bold leading-none">{title}</h1>
        <p className="mt-6 text-[14px] text-[#202020]/65">Coming soon.</p>
      </div>
    </div>
  );
}

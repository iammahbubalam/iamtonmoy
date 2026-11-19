export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pb-14 pt-40 md:pb-20 md:pt-44">
      <div className="wrap">
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold font-stretch-[122%] leading-[0.95] tracking-[-0.03em]">
          {title}
        </h1>
        <div className="mt-8 max-w-[40rem] space-y-4 text-lg leading-relaxed md:text-xl">{children}</div>
      </div>
    </section>
  );
}

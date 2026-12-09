/** A titled section on a part page. */
export function Section({
  id,
  title,
  meta,
  action,
  children,
}: {
  id: string;
  title: string;
  meta?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap pb-16 md:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-line pt-8 md:pt-10">
        <div>
          <h2 id={`${id}-title`} className="t-h2">
            {title}
          </h2>
          {meta && <p className="t-meta mt-2 max-w-[34rem]">{meta}</p>}
        </div>
        {action}
      </div>
      <div className="mt-6 md:mt-8">{children}</div>
    </section>
  );
}

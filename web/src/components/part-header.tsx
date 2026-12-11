import { Chevron } from "@/components/icons";
import { Morph } from "@/components/page-transition";
import { Odometer } from "@/components/odometer";
import { ChapterArt } from "@/components/chapter-art";
import { RevealWords, after } from "@/components/reveal-words";
import { partOf, roles, type Part, type PartId } from "@/content/profile";

type Row = Part["roles"][number];

function RowLine({ r, open }: { r: Row; open?: boolean }) {
  return (
    <>
      <span className="flex items-start gap-2.5">
        <span
          aria-hidden="true"
          className={r.current ? "live mt-[0.5rem]" : "mt-[0.5rem] size-2 flex-none rounded-full bg-line-2"}
        />
        <span>
          <span className="font-medium">{r.title}</span>
          <span className="block text-[0.9375rem] text-ink-2">{r.org}</span>
        </span>
      </span>
      <span className="flex flex-none items-center gap-2 pt-0.5">
        <span className="t-meta t-num whitespace-nowrap">{r.when}</span>
        {open !== undefined && <Chevron className="size-4 text-ink-3" />}
      </span>
    </>
  );
}

/** Opens a part page: where you are in the story, the roles held, and the proof. */
export function PartHeader({ id }: { id: PartId }) {
  const p = partOf(id);
  const words = p.title.split(" ").length;
  return (
    <header className="wrap pb-12 pt-3 md:pb-16">
      <div data-scene={id} className="stage page-stage grid items-center gap-8 px-6 py-8 md:gap-10 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-x-12 lg:px-14 lg:py-14">
        <div className="stage-copy lg:col-span-6">
          <p className="intro-rise t-meta t-num">Part {p.n} of IV</p>
          <h1 className="t-h1 mt-3 md:mt-4">
            <Morph name={`part-${id}`}>
              <span className="inline-block">
                <RevealWords text={p.title} />
              </span>
            </Morph>
          </h1>
          <p className="intro-rise t-lead mt-4 max-w-[34rem]" style={after(words)}>
            {p.lead}
          </p>
        </div>
        <div className="stage-art intro-rise lg:col-span-6" style={after(words, 60)}>
          <ChapterArt id={id} />
        </div>
      </div>

      <div
        className="intro-rise mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:gap-10"
        style={after(words, 90)}
      >
        <div className="md:col-span-6">
          <p className="t-meta">{id === "person" ? "Education" : "Roles"}</p>
          <ul className="mt-3 space-y-3">
            {p.roles.map((r) => {
              const role = r.ref ? roles.find((x) => x.id === r.ref) : undefined;
              return (
                <li key={r.title + r.org} id={r.ref}>
                  {role ? (
                    <details className="group">
                      <summary className="flex cursor-pointer items-start justify-between gap-6 rounded-md">
                        <RowLine r={r} open={false} />
                      </summary>
                      <div className="pb-1 pl-[1.125rem] pt-3">
                        <p className="text-[0.9375rem] text-ink">{role.summary}</p>
                        <ul className="mt-2 space-y-1.5">
                          {role.highlights.map((h) => (
                            <li key={h} className="flex gap-2.5 text-[0.9375rem] text-ink-2">
                              <span aria-hidden="true" className="mt-[0.6rem] size-1 flex-none rounded-full bg-ink-3" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ) : (
                    <div className="flex items-start justify-between gap-6">
                      <RowLine r={r} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="md:col-span-6">
          <p className="t-meta">Proof</p>
          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            {p.proof.map((x) => (
              <div key={x.label}>
                <dt className="sr-only">{x.label}</dt>
                <dd className="t-num text-2xl font-semibold tracking-[-0.02em]">{/^\d/.test(x.value) ? <Odometer value={x.value} /> : x.value}</dd>
                <dd className="t-meta mt-0.5">{x.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}

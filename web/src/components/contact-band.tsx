import Link from "next/link";
import { person } from "@/content/site";

export function ContactBand() {
  return (
    <section aria-labelledby="band-h" className="bg-slate py-20 text-white md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 id="band-h" className="heading">
            What do you need built?
          </h2>
          <p className="mt-6 max-w-[34rem] text-white/70">
            Tell me what the business does and what is not working. I will tell you plainly whether I can help and
            how I would approach it.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:justify-end">
          <Link href="/contact" className="btn bg-amber text-ink hover:bg-white">
            Start a project
          </Link>
          <a href={`mailto:${person.email}`} className="link break-all font-medium">
            {person.email}
          </a>
        </div>
      </div>
    </section>
  );
}

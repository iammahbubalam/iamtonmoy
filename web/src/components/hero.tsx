import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/mahbub.png";
import { heroMetrics, person } from "@/content/site";

const lines = ["Systems built", "to be", "depended on."];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-studio">
      <div className="wrap relative flex flex-col justify-end pb-10 pt-36 md:pb-12 md:pt-32 lg:min-h-[100svh]">
        <h1 className="relative z-10 text-[clamp(2.7rem,6.3vw,5.5rem)] font-bold font-stretch-[125%] leading-[0.92] tracking-[-0.035em]">
          {lines.map((line, i) => (
            <span key={line} className="hero-line">
              <span style={{ "--i": i } as React.CSSProperties}>{line} </span>
            </span>
          ))}
        </h1>

        <div className="hero-fade relative z-10 mt-8 max-w-[35rem] md:mt-10">
          <p className="text-lg leading-relaxed md:text-xl">
            I&rsquo;m Mahbub Alam, an engineer and founder in Dhaka. I architect distributed backends, run the cloud
            infrastructure beneath them, and publish peer-reviewed research in AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact" className="btn bg-ink text-paper hover:bg-ink/85">
              Start a project
            </Link>
            <a href={person.cv} download className="link font-semibold">
              Download CV (PDF)
            </a>
          </div>
        </div>

        <dl className="hero-fade relative z-10 mt-10 grid max-w-[35rem] grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/25 pt-5 text-[0.95rem] md:mt-12">
          <div>
            <dt className="text-ink/80">Co-founder</dt>
            <dd className="font-semibold">ZenDevz, community cloud</dd>
          </div>
          <div>
            <dt className="text-ink/80">Founder</dt>
            <dd className="font-semibold">Agnos Limited, software studio</dd>
          </div>
        </dl>

        <dl className="hero-fade relative z-10 mt-5 grid max-w-[35rem] grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/20 pt-5 sm:grid-cols-4">
          {heroMetrics.map((m) => (
            <div key={m.label}>
              <dt className="tabular font-mono text-lg font-bold tracking-tight text-ink">{m.value}</dt>
              <dd className="mt-0.5 text-[0.8rem] leading-snug text-ink/80">{m.label}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-portrait pointer-events-none relative -mb-10 -mr-5 mt-6 w-[92%] max-w-[26rem] self-end sm:max-w-[30rem] lg:absolute lg:bottom-0 lg:right-[-4%] lg:m-0 lg:w-[52%] lg:max-w-none xl:right-0 xl:w-[46rem]">
          <Image
            src={portrait}
            alt="Portrait of Mahbub Alam in a grey suit"
            priority
            placeholder="blur"
            sizes="(min-width: 1280px) 736px, (min-width: 1024px) 52vw, (min-width: 640px) 480px, 92vw"
            className="portrait-mask h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

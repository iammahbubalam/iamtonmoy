import Link from "next/link";
import { Header } from "@/components/header";
import { PageIntro } from "@/components/page-intro";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <PageIntro title="Page not found">
          <p className="text-mute">
            That route does not exist or may have moved. You can head back home or browse the seven engineering case
            studies.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <Link href="/" className="btn bg-ink text-paper hover:bg-ink/85">
              Back to home
            </Link>
            <Link href="/work" className="btn border border-ink hover:bg-ink hover:text-paper">
              Browse all work
            </Link>
          </div>
        </PageIntro>
      </main>
    </>
  );
}


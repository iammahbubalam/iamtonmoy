import Link from "next/link";
import { person } from "@/content/site";

export function Engage() {
  return (
    <section aria-labelledby="engage-h" className="border-t border-ink/20 py-20 md:py-28">
      <div className="wrap">
        <h2 id="engage-h" className="heading">
          Two ways to work with me
        </h2>
        <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-2 md:gap-0">
          <div className="md:pr-14">
            <p className="font-mono text-[0.78rem] uppercase tracking-wider text-mute">01 / Client Delivery</p>
            <h3 className="mt-2 text-2xl font-semibold font-stretch-[112%] md:text-3xl">
              Commission a system through Agnos Limited
            </h3>
            <p className="mt-5 max-w-[34rem]">
              Bring the problem to{" "}
              <a href={person.agnos} target="_blank" rel="noopener" className="link font-semibold">
                Agnos Limited
              </a>
              , my software studio. We design the architecture, ship production code, and operate the infrastructure—and I
              stay accountable from the first scoping call through live traffic.
            </p>
            <ul className="mt-7 max-w-[34rem] space-y-3 border-t border-ink/20 pt-6 text-mute">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Multi-tenant commerce engines, double-entry ERPs, and high-concurrency exam platforms.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Grounded AI tooling: MCP codebase intelligence, RAG pipelines, and self-hosted GPU speech stacks.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Terraform IaC, CI/CD, Prometheus alerts, and automated off-site backups on your cloud or ours.</span>
              </li>
            </ul>
            <Link href="/contact" className="btn mt-9 bg-ink text-paper hover:bg-ink/85">
              Start a project
            </Link>
          </div>

          <div className="md:border-l md:border-ink/20 md:pl-14">
            <p className="font-mono text-[0.78rem] uppercase tracking-wider text-mute">02 / Engineering Roles</p>
            <h3 className="mt-2 text-2xl font-semibold font-stretch-[112%] md:text-3xl">
              Senior backend, platform &amp; applied AI roles
            </h3>
            <p className="mt-5 max-w-[34rem]">
              I join engineering teams where reliability, data correctness, and systems latency are the hard problems—across
              distributed backend services, cloud infrastructure, and production AI.
            </p>
            <ul className="mt-7 max-w-[34rem] space-y-3 border-t border-ink/20 pt-6 text-mute">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Four years of production Java &amp; Spring Boot, paired with Go, gRPC, Python, and PostgreSQL.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Kubernetes (EKS, K3s), AWS, Terraform, and bare-metal KVM/WireGuard operated in production.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>Co-first author at ACL 2026 with founder ownership from requirements to on-call stability.</span>
              </li>
            </ul>
            <a href={person.cv} download className="btn mt-9 border border-ink hover:bg-ink hover:text-paper">
              Download CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

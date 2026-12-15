import Link from "next/link";
import type { projects } from "./projects";
import { BsArrowLeft, BsArrowUpRight } from "react-icons/bs";

export default function ProjectDetail({ project }: { project: (typeof projects)[number] }) {
  const { title, summary, site, relatedLink, context, implementation, technologies, features } = project;

  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <article className="mx-auto max-w-[800px] px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-36 xl:pb-16">
        <h1 className="h2">{title}</h1>
        <p className="mb-6 max-w-prose text-base break-keep text-white/90 sm:text-lg">
          {summary}
        </p>

        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            href={site}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sky-100 px-5 font-semibold text-slate-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
          >
            서비스 보기 <BsArrowUpRight aria-hidden="true" />
          </Link>
          {relatedLink && (
            <Link
              href={relatedLink.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 px-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
            >
              {relatedLink.label} <BsArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>

        <section className="rounded-2xl border border-sky-200/30 bg-slate-950/30 p-5 sm:p-6">
          <h2 className="text-xl font-semibold">담당 및 구현</h2>
          {context && <p className="mt-1 text-sm text-sky-100">{context}</p>}
          <ul className="mt-3 list-disc space-y-2 pl-5 text-white/90">
            {implementation.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <ul aria-label="사용 기술" className="mt-5 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li key={technology} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white/95">
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">주요 기능</h2>
          <ul className="space-y-4">
            {features.map(({ title, description }) => (
              <li key={title} className="border-l-2 border-sky-200/35 pl-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-white/85">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <Link
          href="/project"
          className="btn mt-8 inline-flex items-center gap-2 rounded-full border border-white/50 px-6 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
        >
          <BsArrowLeft aria-hidden="true" />
          프로젝트 목록
        </Link>
      </article>
    </main>
  );
}

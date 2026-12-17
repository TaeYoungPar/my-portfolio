import Link from "next/link";
import Image from "next/image";
import type { projects } from "./projects";
import { BsArrowLeft, BsArrowUpRight } from "react-icons/bs";

export default function ProjectDetail({ project }: { project: (typeof projects)[number] }) {
  const { title, image, containImage, summary, site, relatedLink, context, implementation, technologies, features } = project;

  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <article className="mx-auto max-w-[800px] px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-36 xl:pb-16">
        <Link href="/project" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-sky-100 hover:underline">
          <BsArrowLeft aria-hidden="true" />
          프로젝트 목록
        </Link>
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

        <section className="border-t border-white/25 pt-6">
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

        <div className={`relative mt-8 aspect-[3/2] max-w-[420px] overflow-hidden rounded-lg ${containImage ? "bg-[#f7edf9]" : ""}`}>
          <Image
            src={image}
            alt={containImage ? "반쪽그림 고양이 캐릭터" : `${title} 서비스 화면`}
            fill
            sizes="(min-width: 480px) 420px, 90vw"
            className={containImage ? "object-contain p-3" : "object-cover object-top"}
          />
        </div>

        <section className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">주요 기능</h2>
          <ul className="divide-y divide-white/20">
            {features.map(({ title, description }) => (
              <li key={title} className="py-4 first:pt-0">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-white/85">{description}</p>
              </li>
            ))}
          </ul>
        </section>

      </article>
    </main>
  );
}

import Link from "next/link";
import { BsArrowLeft, BsArrowUpRight } from "react-icons/bs";

const features = [
  {
    title: "초대 링크로 함께 그리기",
    description:
      "먼저 왼쪽 절반을 그린 뒤 친구에게 링크나 참여 코드를 보냅니다. 친구는 맞닿는 경계의 작은 힌트만 보고 오른쪽을 이어 그립니다.",
  },
  {
    title: "완성 그림 공개와 공유",
    description:
      "두 사람이 제출하면 양쪽 그림이 하나로 합쳐집니다. 완성작은 PNG로 저장하거나 주제가 담긴 공유 카드로 만들 수 있습니다.",
  },
  {
    title: "친구 없이 먼저 체험",
    description:
      "고양이, 로봇, 꽃 중 하나를 골라 오른쪽 절반을 그려볼 수 있습니다. 로그인이나 방 생성 없이 그림판과 완성 과정을 체험할 수 있습니다.",
  },
];

const technologies = ["Next.js", "TypeScript", "Canvas API", "Supabase", "Tailwind CSS"];

export default function HalfDrawingProject() {
  return (
    <main className="h-dvh overflow-y-auto">
      <article className="mx-auto max-w-[800px] px-6 pt-28 pb-28 sm:px-8 xl:pt-36 xl:pb-16">
        <h1 className="h2">반쪽그림</h1>
        <p className="mb-6 max-w-prose text-base break-keep text-white/90 sm:text-lg">
          서로의 그림을 전부 볼 수 없는 상태에서 두 사람이 반씩 그려 한 장을
          완성하는 웹 그림 놀이입니다.
        </p>

        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            href="https://half-drawing-prac.vercel.app"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sky-100 px-5 font-semibold text-slate-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
          >
            서비스 보기 <BsArrowUpRight aria-hidden="true" />
          </Link>
          <Link
            href="https://github.com/TaeYoungPar/Half-Drawing-prac"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 px-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
          >
            GitHub <BsArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <section className="rounded-2xl border border-sky-200/30 bg-slate-950/30 p-5 sm:p-6">
          <h2 className="text-xl font-semibold">구현 포인트</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-white/90">
            <li>Canvas 기반 그림판에서 마우스와 터치 입력, 펜·지우개·채우기, 실행 취소와 다시 실행을 지원합니다.</li>
            <li>Supabase에서 초대와 참여 흐름을 관리하고, 완성 전에는 참여자에게 왼쪽 원본 대신 경계 힌트만 전달합니다.</li>
            <li>두 사람이 사용하는 그림판의 그리기 로직을 혼자 체험에도 재사용합니다.</li>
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

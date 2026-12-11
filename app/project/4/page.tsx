import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";

export default function HalfDrawingProject() {
  return (
    <div className="h-dvh overflow-y-auto">
      <article className="container mx-auto px-5 pt-28 pb-12 xl:pt-36">
        <h1 className="h2">반쪽그림</h1>
        <p className="mb-10">프로젝트 상세 소개는 준비 중입니다.</p>
        <Link
          href="/project"
          className="btn inline-flex items-center gap-2 rounded-full border border-white/50 px-6 transition-colors hover:border-accent"
        >
          <BsArrowLeft aria-hidden="true" />
          프로젝트 목록
        </Link>
      </article>
    </div>
  );
}

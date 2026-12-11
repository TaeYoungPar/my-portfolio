"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/variants";
import Avatar from "./components/Avatar";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

export default function Home() {
  return (
    <main className="h-dvh overflow-y-auto">
      <div className="mx-auto grid min-h-full max-w-[1140px] items-center gap-8 px-6 pt-28 pb-28 sm:px-10 xl:pb-12 xl:grid-cols-[1.1fr_0.9fr] xl:pt-32 xl:pr-20">
        <motion.div variants={fadeIn("down", 0.2)} initial="hidden" animate="show" exit="hidden">
          <p className="mb-3 text-base font-semibold text-sky-100">프론트엔드 개발자</p>
          <h1 className="mb-5 text-4xl leading-tight font-semibold tracking-tight break-keep sm:text-6xl">
            안녕하세요, <span className="text-sky-100">박태영</span>입니다.
          </h1>
          <p className="mb-8 max-w-md text-base leading-relaxed break-keep text-white/90 sm:text-lg">
            React와 Next.js로 사용자가 쉽게 탐색하고 조작할 수 있는 웹을 만듭니다.
            스토리 생성 도구부터 개발 커뮤니티까지 다양한 서비스를 구현했습니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/project" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sky-100 px-5 font-semibold text-slate-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100">
              프로젝트 보기 <BsArrowRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-xl border border-white/35 px-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100">
              연락하기
            </Link>
          </div>
        </motion.div>
        <motion.div
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="hidden xl:block"
        >
          <Avatar />
        </motion.div>
      </div>
    </main>
  );
}

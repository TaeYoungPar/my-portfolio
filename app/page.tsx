"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/variants";
import Avatar from "./components/Avatar";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

export default function Home() {
  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="mx-auto grid min-h-full max-w-[1140px] items-center gap-8 px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-10 xl:pb-12 xl:grid-cols-[1.1fr_0.9fr] xl:pt-32 xl:pr-20">
        <motion.div variants={fadeIn("down", 0.2)} initial="hidden" animate="show" exit="hidden">
          <h1 className="mb-5 text-3xl leading-tight font-semibold tracking-tight break-keep sm:text-4xl xl:text-[42px]">
            안녕하세요 <br /> 언제나 즐겁게 즐길 줄 아는 <br />
            프론트엔드 개발자
            <br />
            <span className="text-sky-100">박태영입니다.</span>
          </h1>
          <p className="mb-8 max-w-md text-base leading-relaxed break-keep text-white/90 sm:text-lg">
            프론트엔드 개발에서 사용되는 프로그래밍 언어를 통해 시각적으로
            매력적이고 상호작용성 있는 웹 어플리케이션을 구현하는 것이 제
            즐거움입니다. 오류와 문제에 직면하더라도 극복하며 성취감을 느끼며,
            이러한 과정에서 개발의 흥미를 더욱 높이고 있습니다.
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

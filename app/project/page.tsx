"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/variants";
import ProjectGrid from "../components/ProjectGrid";
const Work = () => {
  return (
    <div className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="container mx-auto flex min-h-full flex-col items-center justify-center gap-6 px-5 pt-28 pb-[var(--mobile-page-bottom)] xl:pb-12 xl:flex-row xl:gap-10 xl:pt-32">
        <div className="text-center flex flex-col justify-center  xl:text-left h-full">
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1"
          >
            Project
          </motion.h1>
          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mx-auto max-w-sm xl:mx-0 xl:max-w-[420px]"
          >
            협동 그림 놀이부터 스토리 생성 도구, 운동 센터 정보 플랫폼,
            개발 커뮤니티까지 만들었습니다. 프로젝트를 선택하면 주요 기능과
            제가 맡은 작업을 볼 수 있습니다.
          </motion.p>
        </div>
        <motion.div
          variants={fadeIn("down", 0.6)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="w-full max-w-[640px] xl:max-w-[55%]"
        >
          <ProjectGrid />
        </motion.div>
      </div>
    </div>
  );
};

export default Work;

"use client";

import SkillCard from "../components/SkillCard";
import { motion } from "framer-motion";
import { fadeIn } from "@/variants";

const coreSkills = ["TypeScript", "React", "Next.js", "Tailwind CSS"];

const skills = [
  { img: "sunglass.png", title: "Language", contents: ["JavaScript", "TypeScript"] },
  { img: "heart.png", title: "Frontend", contents: ["React", "Next.js"] },
  {
    img: "wink.png",
    title: "State & Data",
    contents: ["TanStack Query (React Query)", "Zustand", "Redux Toolkit", "Axios"],
  },
  {
    img: "smile.png",
    title: "UI & Animation",
    contents: ["Tailwind CSS", "styled-components", "Framer Motion", "Storybook"],
  },
  {
    img: "wired.png",
    title: "Backend Services",
    contents: ["Supabase Auth", "Supabase Edge Functions", "PocketBase"],
  },
  {
    emoji: "💌",
    title: "Forms & Email",
    contents: ["React Hook Form", "EmailJS", "Nodemailer"],
  },
];

export default function Skills() {
  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <motion.div
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="mx-auto max-w-[1000px] px-5 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-36 xl:pb-12"
      >
        <h1 className="h1">Skills</h1>
        <section className="mb-5 rounded-2xl border border-sky-200/35 bg-slate-950/35 p-5 sm:p-6">
          <h2 className="mb-4 text-sm font-semibold text-sky-100">핵심 기술</h2>
          <ul className="flex flex-wrap gap-2">
            {coreSkills.map((skill) => (
              <li key={skill} className="rounded-lg bg-sky-100 px-3 py-2 text-sm font-semibold text-slate-950 sm:px-4">
                {skill}
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>
      </motion.div>
    </main>
  );
}

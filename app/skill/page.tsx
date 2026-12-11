"use client";

import SkillCard from "../components/SkillCard";
import { motion } from "framer-motion";
import { fadeIn } from "@/variants";

const skills = [
  { img: "sunglass.png", title: "Language", contents: "JavaScript, TypeScript" },
  { img: "heart.png", title: "Frontend", contents: "React, Next.js" },
  {
    img: "wink.png",
    title: "State & Data",
    contents: "TanStack Query (React Query), Zustand, Redux Toolkit, Axios",
  },
  {
    img: "smile.png",
    title: "UI & Animation",
    contents: "Tailwind CSS, styled-components, Framer Motion, Storybook",
  },
  {
    img: "wired.png",
    title: "Backend Services",
    contents: "Supabase Auth & Edge Functions, PocketBase",
  },
  {
    img: "thumb.png",
    title: "Forms & Email",
    contents: "React Hook Form, EmailJS, Nodemailer",
  },
];

const Skills = () => {
  return (
    <div className="h-dvh overflow-y-auto">
      <motion.section
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="container mx-auto max-w-[1000px] px-5 pt-28 pb-12 xl:pt-36"
      >
        <h1 className="h1">Skills</h1>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default Skills;

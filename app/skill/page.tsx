import SkillGroup from "../components/SkillGroup";

const coreSkills = ["TypeScript", "React", "Next.js", "Tailwind CSS", "JavaScript"];

const skills = [
  {
    img: "wink.png",
    title: "State & Data",
    contents: ["TanStack Query (React Query)", "Zustand", "Redux Toolkit", "Axios"],
  },
  {
    img: "smile.png",
    title: "UI & Animation",
    contents: ["styled-components", "Framer Motion", "Storybook"],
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
      <div className="mx-auto max-w-[840px] px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-32 xl:pb-12">
        <h1 className="h1 mb-6">기술</h1>
        <section className="mb-5 border-b border-white/25 pb-6">
          <h2 className="mb-3 text-sm font-semibold text-white/90">핵심 기술</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xl leading-8 font-semibold text-sky-100 sm:text-2xl">
            {coreSkills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </section>
        <div className="divide-y divide-white/20">
          {skills.map((skill) => <SkillGroup key={skill.title} {...skill} />)}
        </div>
      </div>
    </main>
  );
}

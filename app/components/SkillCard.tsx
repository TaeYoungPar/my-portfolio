import Image from "next/image";

type SkillCardProps = {
  title: string;
  contents: string[];
} & ({ img: string; emoji?: never } | { img?: never; emoji: string });

const SkillCard = ({ img, emoji, title, contents }: SkillCardProps) => (
  <section className="rounded-2xl border border-white/15 bg-slate-950/25 p-5 sm:p-6">
    <h2 className="mb-4 flex items-center gap-3 text-base font-semibold text-white">
      {img ? (
        <Image src={`/images/${img}`} alt="" width={24} height={24} />
      ) : (
        <span aria-hidden="true" className="grid size-6 place-items-center text-xl leading-none">
          {emoji}
        </span>
      )}
      {title}
    </h2>
    <ul className="flex flex-wrap gap-2">
      {contents.map((skill) => (
        <li key={skill} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm leading-5 text-white/95">
          {skill}
        </li>
      ))}
    </ul>
  </section>
);

export default SkillCard;

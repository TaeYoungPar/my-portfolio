import Image from "next/image";

type SkillGroupProps = {
  title: string;
  contents: string[];
} & ({ img: string; emoji?: never } | { img?: never; emoji?: string });

export default function SkillGroup({ img, emoji, title, contents }: SkillGroupProps) {
  return (
    <section className="grid min-w-0 gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5 sm:py-5">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-white sm:text-base">
        {img ? (
          <Image src={`/images/${img}`} alt="" width={20} height={20} />
        ) : (
          <span aria-hidden="true" className="grid size-5 place-items-center text-base leading-none">
            {emoji}
          </span>
        )}
        {title}
      </h2>
      <ul className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-sm leading-6 text-white/90 sm:text-base">
        {contents.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

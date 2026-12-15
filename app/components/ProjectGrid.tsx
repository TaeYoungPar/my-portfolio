import { BsArrowRight } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";

import { projects } from "../project/projects";

const ProjectGrid = () => {
  return (
    <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2">
      {projects.map(({ id, title, image, containImage }) => (
        <Link
          key={id}
          href={`/project/${id}`}
          className="group flex aspect-[3/2] flex-col overflow-hidden rounded-lg bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          <div className={`relative min-h-0 flex-1 overflow-hidden ${containImage ? "bg-[#f7edf9]" : ""}`}>
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1280px) 300px, 45vw"
              className={`${containImage ? "object-contain p-2" : "object-cover object-top"} motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105`}
            />
          </div>
          <span className="flex shrink-0 items-center justify-between gap-2 px-3 py-2.5 text-sm font-semibold text-white sm:py-3 sm:text-base">
            {title}
            <BsArrowRight aria-hidden="true" className="shrink-0" />
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ProjectGrid;

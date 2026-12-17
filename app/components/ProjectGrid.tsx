import { BsArrowRight } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";

import { projects } from "../project/projects";

const ProjectGrid = () => {
  return (
    <div className="grid auto-rows-fr grid-cols-1 gap-4 min-[360px]:grid-cols-2">
      {projects.map(({ id, title, category, image, containImage }) => (
        <Link
          key={id}
          href={`/project/${id}`}
          className="group flex flex-col overflow-hidden rounded-lg bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100"
        >
          <div className={`relative aspect-[3/2] overflow-hidden ${containImage ? "bg-[#f7edf9]" : ""}`}>
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 840px) 380px, (min-width: 360px) 45vw, 90vw"
              className={`${containImage ? "object-contain p-2" : "object-cover object-top"} motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105`}
            />
          </div>
          <span className="flex flex-1 items-start justify-between gap-2 px-3 py-3 sm:px-4">
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-white sm:text-base">{title}</span>
              <span className="mt-0.5 block text-xs leading-5 break-keep text-white/75 sm:text-sm">{category}</span>
            </span>
            <BsArrowRight aria-hidden="true" className="mt-1 shrink-0" />
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ProjectGrid;

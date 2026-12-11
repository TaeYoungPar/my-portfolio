import { BsArrowRight } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "반쪽그림",
    href: "/project/4",
    image: "/images/half-drawing-character.webp",
    containImage: true,
  },
  { title: "쇼츠메이커", href: "/project/1", image: "/images/thumb.png" },
  { title: "FITFOLIO", href: "/project/2", image: "/images/fit.PNG" },
  { title: "SFACLOG", href: "/project/3", image: "/images/sfac.PNG" },
];

const ProjectGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {projects.map(({ title, href, image, containImage }) => (
        <Link
          key={href}
          href={href}
          className="group relative flex aspect-[3/2] items-end overflow-hidden rounded-lg bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1280px) 300px, 45vw"
            className={
              containImage
                ? "bg-[#f7edf9] object-contain px-2 pt-1 pb-12 sm:pt-2 sm:pb-14"
                : "object-cover transition-transform duration-300 group-hover:scale-105"
            }
          />
          {!containImage && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
          )}
          <span className={`relative flex w-full items-center justify-between gap-2 p-3 text-sm font-semibold sm:text-base ${containImage ? "bg-slate-900 text-white" : ""}`}>
            {title}
            <BsArrowRight aria-hidden="true" className="shrink-0" />
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ProjectGrid;

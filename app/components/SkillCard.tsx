import Image from "next/image";

type SkillCardProps = {
  title: string;
  contents: string;
} & ({ img: string; emoji?: never } | { img?: never; emoji: string });

const iconSize = "h-5 w-5 sm:mb-2 sm:h-[50px] sm:w-[50px] lg:mb-3";

const SkillCard = ({ img, emoji, title, contents }: SkillCardProps) => {
  return (
    <div className=" border-amber-400 border-4 rounded-2xl flex flex-col items-center p-3 sm:p-4 md:p-5  hover:scale-105 transition-all duration-300 ease-in-out max-h-80 w-full text-white ">
      {img ? (
        <Image
          src={`/images/${img}`}
          alt=""
          height={50}
          width={50}
          className={iconSize}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${iconSize} grid place-items-center text-base leading-none sm:text-4xl`}
        >
          {emoji}
        </span>
      )}
      <span className=" sm:font-bold sm:text-lg sm:mb-2 lg:mb-3">{title}</span>
      <span className=" sm:font-bold sm:text-lg">{contents}</span>
    </div>
  );
};

export default SkillCard;

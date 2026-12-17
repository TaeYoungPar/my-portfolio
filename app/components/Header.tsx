import Image from "next/image";
import Link from "next/link";
import Socials from "./Socials";

const Header = () => {
  return (
    <header className="absolute flex w-full items-center px-6 xl:h-[90px] xl:px-0">
      <div className=" container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-y-1">
          <Link href="/" className="w-44 sm:w-[220px]">
            <Image
              src={"/images/logo.png"}
              width={220}
              height={48}
              className="h-auto w-full"
              alt="박태영 포트폴리오 홈"
              priority={true}
            />
          </Link>
          <Socials />
        </div>
      </div>
    </header>
  );
};

export default Header;

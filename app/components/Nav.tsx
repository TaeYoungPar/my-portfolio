"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiHome,
  HiViewColumns,
  HiRectangleGroup,
  HiEnvelope,
  HiMiniBookOpen,
} from "react-icons/hi2";

const navItems = [
  { label: "홈", path: "/", Icon: HiHome },
  { label: "기술", path: "/skill", Icon: HiRectangleGroup },
  { label: "활동", path: "/activity", Icon: HiMiniBookOpen },
  { label: "프로젝트", path: "/project", Icon: HiViewColumns },
  { label: "연락", path: "/contact", Icon: HiEnvelope },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="주 메뉴"
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center xl:inset-y-0 xl:right-6 xl:left-auto xl:items-center"
    >
      <ul className="grid h-[var(--mobile-nav-height)] w-full max-w-none grid-cols-5 items-center gap-1 border-t border-white/20 bg-[#172736] px-2 pb-[env(safe-area-inset-bottom)] md:px-[12%] xl:h-auto xl:grid-cols-1 xl:rounded-xl xl:border xl:p-1.5">
        {navItems.map(({ label, path, Icon }) => {
          const isCurrentPage = pathname === path;
          const isCurrentSection = isCurrentPage || pathname.startsWith(`${path}/`);

          return (
            <li key={path}>
              <Link
                href={path}
                aria-current={isCurrentPage ? "page" : isCurrentSection ? "location" : undefined}
                className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] leading-4 whitespace-nowrap transition-colors xl:min-w-14 ${
                  isCurrentSection ? "bg-sky-100 font-semibold text-slate-950 hover:bg-white" : "font-medium text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

import ProjectGrid from "../components/ProjectGrid";

export default function Projects() {
  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="mx-auto max-w-[840px] px-6 pt-28 pb-[var(--mobile-page-bottom)] sm:px-8 xl:pt-32 xl:pb-12">
        <h1 className="h1 mb-6">프로젝트</h1>
        <ProjectGrid />
      </div>
    </main>
  );
}

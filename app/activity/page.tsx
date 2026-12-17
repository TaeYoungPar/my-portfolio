import ActivityImg from "../components/Activity";
const Activity = () => {
  return (
    <main className="h-dvh overflow-y-auto scroll-pb-[var(--mobile-nav-height)] xl:scroll-pb-0">
      <div className="container mx-auto flex min-h-full flex-col justify-center pt-28 pb-[var(--mobile-page-bottom)] px-6 text-left sm:px-8 xl:pt-40 xl:pb-12">
        <h1 className="h1">활동</h1>
        <div>
          <div className="mb-7 max-w-[540px] border-t border-white/25 pt-5">
            <h2 className="mb-2 text-lg leading-snug font-semibold break-keep">
              웅진씽크빅X유데미X인사이드아웃 앱/웹 개발자 인턴형 프로그램 수료
            </h2>
            <p className="mb-3 text-sm font-medium text-sky-100 tabular-nums">2023.12 - 2024.02</p>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>스팩스페이스 기업 연계 프로젝트 진행</li>
              <li>Next.js, Pocketbase 자가 학습</li>
              <li>프로젝트 최우수팀 수상</li>
            </ul>
          </div>
          <div className="mb-7 max-w-[540px] border-t border-white/25 pt-5">
            <h2 className="mb-2 text-lg leading-snug font-semibold break-keep">
              Software Engineering Frontend Bootcamp (코드스테이츠) 수료
            </h2>
            <p className="mb-3 text-sm font-medium text-sky-100 tabular-nums">2023.04 - 2023.10</p>
            <ul className="list-disc space-y-1 pl-5 text-white/85">
              <li>
                React, JavaScript, HTML5, CSS 기반 프론트엔드 프로그래밍 학습
              </li>
              <li>컴퓨터 과학과 알고리즘에 대한 기초 및 코딩 테스트 학습</li>
              <li>페어 프로그램을 통한 협업 스킬 및 커뮤니케이션 향상</li>
              <li>
                미니 프로젝트 1회 메인 프로젝트 1회 총 팀 프로젝트 2회 진행
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="mix-blend-color-dodge max-w-[640px] max-h-[600px] absolute   z-negative lg:bottom-44 lg:right-[18%] "
      >
        <ActivityImg />
      </div>
    </main>
  );
};

export default Activity;

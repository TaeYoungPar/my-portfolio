type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  containImage?: boolean;
  summary: string;
  site: string;
  relatedLink?: { label: string; href: string };
  context?: string;
  implementation: string[];
  technologies: string[];
  features: { title: string; description: string }[];
};

export const projects: readonly Project[] = [
  {
    id: "1",
    title: "반쪽그림",
    category: "협동 그림 놀이",
    image: "/images/half-drawing-character.webp",
    containImage: true,
    summary: "서로의 그림을 전부 볼 수 없는 상태에서 두 사람이 반씩 그려 한 장을 완성하는 웹 그림 놀이입니다.",
    site: "https://half-drawing-prac.vercel.app",
    relatedLink: { label: "GitHub", href: "https://github.com/TaeYoungPar/Half-Drawing-prac" },
    implementation: [
      "Canvas 기반 그림판에서 마우스와 터치 입력, 펜·지우개·채우기, 실행 취소와 다시 실행을 지원합니다.",
      "Supabase에서 초대와 참여 흐름을 관리하고, 완성 전에는 참여자에게 왼쪽 원본 대신 경계 힌트만 전달합니다.",
      "두 사람이 사용하는 그림판의 그리기 로직을 혼자 체험에도 재사용합니다.",
    ],
    technologies: ["Next.js", "TypeScript", "Canvas API", "Supabase", "Tailwind CSS"],
    features: [
      {
        title: "초대 링크로 함께 그리기",
        description: "먼저 왼쪽 절반을 그린 뒤 친구에게 링크나 참여 코드를 보냅니다. 친구는 맞닿는 경계의 작은 힌트만 보고 오른쪽을 이어 그립니다.",
      },
      {
        title: "완성 그림 공개와 공유",
        description: "두 사람이 제출하면 양쪽 그림이 하나로 합쳐집니다. 완성작은 PNG로 저장하거나 주제가 담긴 공유 카드로 만들 수 있습니다.",
      },
      {
        title: "친구 없이 먼저 체험",
        description: "고양이, 로봇, 꽃 중 하나를 골라 오른쪽 절반을 그려볼 수 있습니다. 로그인이나 방 생성 없이 그림판과 완성 과정을 체험할 수 있습니다.",
      },
    ],
  },
  {
    id: "2",
    title: "쇼츠메이커",
    category: "AI 영상 스토리 생성",
    image: "/images/thumb.png",
    summary: "키워드, 장르, 분위기를 선택하면 AI가 짧은 영상 스토리와 내레이션 초안을 생성하는 서비스입니다.",
    site: "https://storymaker-iota.vercel.app/",
    context: "첫 개인 프로젝트",
    implementation: [
      "스토리 생성 옵션 UI와 반응형 레이아웃을 만들고, 사용자의 선택은 Zustand로 유지했습니다.",
      "Supabase Edge Function을 통해 스토리 생성 API를 호출하고, Supabase에 조회수와 좋아요를 기록했습니다.",
      "React Query로 목록의 무한 스크롤을 구현하고, 개인 스토리의 공개 여부를 바꿀 수 있게 했습니다.",
    ],
    technologies: ["Zustand", "Supabase", "React Query", "Tailwind CSS"],
    features: [
      {
        title: "AI 스토리와 내레이션 생성",
        description: "10~30초 길이와 장르를 선택해 영상 스토리와 내레이션을 생성하고, 결과를 수정하거나 다시 생성할 수 있습니다.",
      },
      {
        title: "스토리 저장과 공개 설정",
        description: "로그인 후 생성한 스토리를 개인 프로필에 저장하고, 공개 또는 비공개 상태로 관리할 수 있습니다.",
      },
      {
        title: "공개 스토리 탐색",
        description: "다른 사용자의 스토리를 보고 좋아요를 남길 수 있습니다. 스토리별 조회수와 좋아요한 목록도 확인할 수 있습니다.",
      },
    ],
  },
  {
    id: "3",
    title: "FITFOLIO",
    category: "운동 센터 검색과 커뮤니티",
    image: "/images/fit.PNG",
    summary: "운동 센터의 가격과 시설 정보를 찾아보고 운동 경험을 공유하는 플랫폼입니다.",
    site: "http://fitfolio1.s3-website.ap-northeast-2.amazonaws.com/",
    implementation: [
      "메인, 마이페이지, 팔로우·팔로워 화면에서 Axios로 목록을 불러오고, Intersection Observer로 무한 스크롤을 구현했습니다.",
      "검색어 자동완성과 결과 필터를 구현하고, 화면 간 공유가 필요한 상태는 Redux Toolkit으로 관리했습니다.",
      "모바일·태블릿·데스크톱에 대응하는 화면과 EmailJS를 통한 팀 멤버 이메일 발송 기능을 구현했습니다.",
    ],
    technologies: ["Axios", "Redux Toolkit", "React Intersection Observer", "EmailJS"],
    features: [
      {
        title: "개인과 기업의 운동 피드",
        description: "개인 및 기업 회원이 사진과 글을 올리고, 다른 사용자의 게시글에 댓글이나 좋아요를 남길 수 있습니다.",
      },
      {
        title: "게시물 태그와 상품 정보",
        description: "게시물에 태그를 붙이고 상품의 가격과 사이즈 등 운동 관련 정보를 함께 공유할 수 있습니다.",
      },
      {
        title: "검색과 필터",
        description: "닉네임이나 태그로 게시물을 검색하고, 지역·운동 종목·기업을 기준으로 결과를 좁힐 수 있습니다.",
      },
    ],
  },
  {
    id: "4",
    title: "SFACLOG",
    category: "개발자 글·프로젝트 공유",
    image: "/images/sfac.PNG",
    summary: "개발자가 글을 쓰고 프로젝트를 공유하며 포트폴리오를 관리할 수 있는 커뮤니티입니다.",
    site: "https://sfaclog-web.vercel.app/main",
    relatedLink: {
      label: "디자인 시스템",
      href: "https://dev-design-system--65af68a0f0808a50db600133.chromatic.com/",
    },
    implementation: [
      "회원가입 화면을 만들고 Nodemailer를 사용해 이메일 인증을 구현했습니다.",
      "메인·글쓰기·상세 화면과 글 수정·삭제를 구현했습니다. 글쓰기에는 모집 마감일 선택과 이미지 최대 3장의 미리보기를 추가했습니다.",
      "상세 화면의 댓글 영역은 UI까지 구현했습니다.",
      "React Query로 데이터를 캐싱하고, ERD를 작성해 PocketBase에 데이터베이스를 구성했습니다.",
      "Storybook으로 UI 컴포넌트를 정리하고 디자인 시스템을 구축했습니다.",
    ],
    technologies: ["React Query", "PocketBase", "Storybook", "Nodemailer", "React Datepicker"],
    features: [
      {
        title: "개발 글과 프로젝트 공유",
        description: "개발 경험과 아이디어를 사진·태그와 함께 기록하고, 다른 사용자의 게시글을 탐색할 수 있습니다.",
      },
      {
        title: "개인 블로그와 포트폴리오 관리",
        description: "기술 글, 프로젝트와 경력 기록을 한곳에서 정리할 수 있습니다.",
      },
    ],
  },
];

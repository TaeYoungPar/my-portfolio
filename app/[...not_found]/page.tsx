import Image from "next/image";

export default function MissingPage() {
  return (
    <main className="h-dvh overflow-y-auto">
      <div className="container mx-auto flex min-h-full flex-col items-center justify-center pt-28 pb-[var(--mobile-page-bottom)] text-center xl:pt-32 xl:pb-12">
        <Image
          src="/images/404-bg.png"
          alt=""
          width={200}
          height={200}
        />
        <h1 className="h1 mb-0">해당 페이지를 찾을 수 없습니다.</h1>
      </div>
    </main>
  );
}

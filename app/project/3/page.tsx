"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { BsArrowLeft } from "react-icons/bs";
const Project2 = () => {
  const navigate = useRouter();
  const handleGoBack = () => {
    navigate.back();
  };
  return (
    <main className="h-dvh overflow-y-auto">
      <article className="mx-auto max-w-[800px] px-6 pt-28 pb-28 sm:px-8 xl:pt-36 xl:pb-16">
        <h1 className="h2">SFACLOG</h1>
        <p className="mb-6 max-w-prose text-base break-keep text-white/90 sm:text-lg">
          개발자가 글을 쓰고 프로젝트를 공유하며 포트폴리오를 관리할 수 있는 커뮤니티입니다.
        </p>

        <span className="font-bold text-xl">[홈페이지]</span>
        <div className="flex flex-col text-lg mb-10">
          <div className="flex gap-x-4 items-center">
            <span className="w-32">SFACLOG</span>
            <Link
              href={"https://sfaclog-web.vercel.app/main"}
              className="text-blue-300 hover:text-blue-500 flex-1"
            >
              바로가기
            </Link>
          </div>
          <div className="flex gap-x-4 items-center">
            <span className="w-32">디자인 시스템</span>
            <Link
              href={
                "https://dev-design-system--65af68a0f0808a50db600133.chromatic.com/"
              }
              className="text-blue-300 hover:text-blue-500 flex-1"
            >
              바로가기
            </Link>
          </div>
        </div>

        <section className="rounded-2xl border border-sky-200/30 bg-slate-950/30 p-5 sm:p-6">
          <h2 className="mb-2 text-xl font-semibold">담당 및 구현</h2>
          <ul className="list-disc list-inside mt-3 space-y-2 text-white/85">
            <li>
              스팩로그{" "}
              <b className="text-white">회원가입 페이지 및 노드메일러</b>를 통한
              이메일 인증 구현했습니다.
            </li>

            <li>
              스팩로그 프로젝트 <b className="text-white">메인 페이지</b>를
              구현했습니다.
            </li>
            <li>
              스팩로그 프로젝트 <b className="text-white">글쓰기 페이지</b>를
              구현했습니다.
              <br />
              <ul className="ml-8">
                <li>
                  - 프로젝트 기본정보 부분은{" "}
                  <b className="text-white">드롭다운 형식</b>을 만들었고 모집
                  마감일의 경우 <b className="text-white">리액트 데이트피커</b>
                  를 커스텀해서 사용했습니다.
                </li>
                <li>
                  - 프로젝트 소개부분 이미지 업로드시{" "}
                  <b className="text-white">미리보기가 가능하게</b>{" "}
                  구현했습니다.(최대 3개)
                </li>
              </ul>
            </li>
            <li>
              스팩로그 프로젝트 <b className="text-white">상세페이지</b>를
              구현했습니다. (댓글 DB 연동X)
            </li>
            <li>
              스팩로그 프로젝트 <b className="text-white">글 수정 및 삭제</b>를
              구현했습니다.
            </li>
            <li>
              모든 데이터 송수신은 <b className="text-white">React-Query</b>를
              사용하여 <b className="text-white">불필요한 상태를 최소화</b>{" "}
              하였고 데이터 캐싱을 통한{" "}
              <b className="text-white">반복적인 비동기 데이터 호출을 방지</b>
              했습니다.
            </li>
            <li>
              <b className="text-white">포켓베이스로 백엔드 설정</b>
              <ul className=" ml-8">
                <li>- ERD 작성 및 포켓베이스 DB 설정</li>
              </ul>
            </li>
            <li>
              스토리북을 통한 <b className="text-white">디자인 시스템 구축</b>
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">주요 기능</h2>
          <ul>
            <li className="mt-5">
              <h3 className="font-bold text-lg mb-3">
                기술적인 지식 공유 및 개발 커뮤니티 형성
              </h3>
              <ul className="list-disc list-inside text-white/85">
                <li>
                  다양한 주제와 기술에 대한 글쓰기 및 댓글 기능을 제공하여
                  사용자들이 지식을 공유하고 토론할 수 있습니다.
                </li>
                <li>
                  게시글에는 사진, 글, 태그, 댓글, 좋아요 등이 포함됩니다.
                </li>
                <li>
                  다른 사용자의 피드를 탐색하고 좋아요를 표시하거나 댓글을
                  작성할 수 있습니다.
                </li>
              </ul>
            </li>
            <li className="mt-5">
              <h3 className="font-bold text-lg mb-3">
                개인블로그 운영 및 개인 포트폴리오 한 곳에 구축 가능
              </h3>
              <ul className="list-disc list-inside text-white/85">
                <li>
                  포트폴리오 관리 기능을 제공하여 사용자들이 자신의 프로젝트 및
                  경력을 체계적으로 관리할 수 있습니다.
                </li>
                <li>
                  사용자들은 간편한 방식으로 자신의 블로그를 운영하고 다양한
                  주제에 대해 글을 작성할 수 있습니다.
                </li>
              </ul>
            </li>
          </ul>
        </section>

        <div className="relative mt-5">
          <button
            onClick={handleGoBack}
            className="btn rounded-full border border-white/50 w-[170px] px-8 transition-all duration-300 flex items-center justify-center overflow-hidden hover:border-accent group"
          >
            <span className="group-hover:-translate-y-[120%] group-hover:opacity-0 transition-all duration-500">
              돌아가기
            </span>
            <BsArrowLeft className="-translate-y-[120%] opacity-0 group-hover:flex  group-hover:-translate-y-0  group-hover:opacity-100 transition-all duration-300 absolute text-[22px]" />
          </button>
        </div>
      </article>
    </main>
  );
};

export default Project2;

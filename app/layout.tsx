import { Sora } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Header from "./components/Header";
import PageTransition from "./components/PageTransition";
import Favicon from "../public/favicon.ico";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "태영이 포트폴리오",
  description: "프론트엔드 개발자 박태영의 프로젝트와 활동",
  icons: {
    icon: [{ rel: "icon", url: Favicon.src }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`page bg-mainbg text-white ${sora.variable} font-sora relative`}
      >
        <Nav />
        <Header />
        <noscript>
          <style>{"#page-content { visibility: visible; } .page-transition-overlay { display: none; }"}</style>
        </noscript>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}

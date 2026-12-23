import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./work-landing.css";
import "./work-shelf.css";
import "./cutaway.css";
import "./identity.css";
import "./guide.css";
import "./cover.css";

const title = "김태곤 포트폴리오 | VitAlGuard 현장 안전관리";
const description =
  "공공조달데이터·AI 활용 창업경진대회 대상 수상작 VitAlGuard에서 김태곤이 맡은 데이터베이스 설계, 현장 장치 제작, 담당관 태블릿 앱 검수, 워치 낙상 판정과 현장 챗봇 개발을 소개합니다.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kimtaegon.kr"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "VitAlGuard 팀 시연 영상 속 안전모와 조끼를 착용한 작업자",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

// Run before the browser can scroll to a saved offset or fragment and
// before WorkShowcase reads the URL to open a bookmarked case.
const startAtTopOnReload = `
  if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);

    // Some browsers queue the previous scroll offset before this script runs.
    // Keep the document one viewport tall until that restoration pass finishes.
    const guard = document.createElement("style");
    guard.textContent = "html, body { height: 100%; overflow: clip; scroll-behavior: auto; }";
    document.head.append(guard);
    const release = () => {
      guard.remove();
      history.scrollRestoration = previous;
    };
    window.addEventListener("pageshow", () => requestAnimationFrame(release), { once: true });
  }
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: startAtTopOnReload }} />
        <link rel="preload" href="/field-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}

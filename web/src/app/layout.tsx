import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "알고 마시자",
  description: "카페 음료 한 잔의 총당류를 각설탕 개수로 바로 확인해요",
  manifest: "manifest.webmanifest",
  authors: [{ name: "강종호" }],
  creator: "강종호",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1319" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 첫 방문 히어로: 주소에 상태(?b=&c=&s=&q=)가 없고 아직 본 적이 없을 때만 켠다. ?hero=1로 강제로 볼 수 있다. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var q=location.search;var has=/[?&](b|c|s|q)=/.test(q);var force=/[?&]hero=1/.test(q);var seen=localStorage.getItem('algo-hero-seen')==='1';if(force||(!has&&!seen))document.documentElement.setAttribute('data-hero','on');}catch(e){}})();",
          }}
        />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

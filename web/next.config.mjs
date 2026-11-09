// PREVIEW=1 로 빌드하면 상대 경로 정적 파일(out/)을 만든다 — 미리보기 배포용
const preview = process.env.PREVIEW === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(preview ? { assetPrefix: "." } : {}),
};

export default nextConfig;

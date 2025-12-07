// src/app/about/page.tsx

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">About 페이지</h1>
      <p>이 페이지는 폴더 기반 라우팅 연습용입니다. (경로: /about)</p>
      <div className="flex gap-4">
        <a href="/" className="underline">
          메인페이지
        </a>
      </div>
    </main>
  );
}

// src/app/page.tsx

import Link from "next/link";

export default function HomePage() {
  // 함수하나가 페이지
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Next.js 연습 홈 🧑‍💻</h1>
      <p>아래 링크를 눌러서 페이지/폴더 구조를 연습해봅시다.</p>

      <div className="flex gap-4">
        <a href="/about" className="underline">
          /about 페이지
        </a>
        <Link href="/practice/counter" className="underline">
          /practice/counter 페이지
        </Link>
      </div>
    </main>
  );
}

// src/app/search/page.tsx

import Link from "next/link";
import SearchForm from "@/components/SearchForm";
import PageNation from "@/components/PageNation";

type Props = {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
};

export default async function SearchPage({ searchParams }: Props) {
  // q 기본값은 "", page 기본값은 "1"
  const { q = "", page = "1" } = await searchParams;
  const resultArray = [
    "1. 번글 ...",
    "2. 번글 ...",
    "3. 번글 ...",
    "4. 번글 ...",
    "5. 번글 ...",
    "6. 번글 ...",
    "7. 번글 ...",
    "8. 번글 ...",
    "9. 번글 ...",
    "10. 번글 ...",
    "11. 번글 ...",
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">검색 페이지</h1>

      <SearchForm initKeyword={q} />
      <p>현재 검색어: {q || "(없음)"}</p>
      <PageNation resultArray={resultArray} />
      {/* 클라이언트 컴포넌트에 초기 검색어를 props로 넘겨줌 */}
      <Link href="/" className="underline">
        홈으로 가기
      </Link>
    </main>
  );
}

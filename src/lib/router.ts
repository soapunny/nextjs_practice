"use client";
import { log } from "console";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

export function useSearchUpdate() {
  //React hook을 사용하여 만든 custom hook
  const router = useRouter(); //URL을 바꿀수 있는 Next.js hook
  const pathname = usePathname(); //현재 경로를 알려줌(? 이전)
  const searchParams = useSearchParams(); //현재쿼리(? 이후 q=".."&page="1")를 읽어옴

  return (question: string, page: string = "1") => {
    const params = new URLSearchParams(searchParams.toString()); //현재 쿼리를 수정가능하게 불러와서

    question = question.trim();
    if (question) params.set("q", question); //검색할때마다 페이지를 설정
    else params.delete("q");

    params.set("page", page); //검색할때마다 페이지를 설정

    router.push(`${pathname}?${params.toString()}`); //주소창 업데이트(브라우저 앞으로가기/뒤로가기 기록에 남김
    //router.replace(`${pathname}?${params.toString()}`); //이전 검색어를 보지 않고 이전 페이지로 이동
  };
}

export function useParamsSearch() {
  //React hook을 사용하여 만든 custom hook
  const router = useRouter(); //URL을 바꿀수 있는 Next.js hook
  const pathname = usePathname(); //현재 경로를 알려줌(? 이전)
  const searchParams = useSearchParams(); //현재쿼리(? 이후 q=".."&page="1")를 읽어옴

  return () => {
    return searchParams;
  };
}

// src/app/practice/counter/page.tsx
"use client";
import Link from "next/link";
/*
"use client";
서버 컴포넌트인 Next.js의 컴포넌트를 클라이언트 컴포넌트로 바꿔줌
이렇게 선언해서 'useState'나 'useEffect'같은 리엑트 훅을 사용 가능하다.
여기선 click event, input event 전부 사용가능
*/

import { useState } from "react";

export default function CounterPage() {
  const [count, setCount] = useState(0);
  /* 
  const [count, setCount] = useState(0);
  count: 현재값, setCount: 값 변경하는 함수, useState(0): 초기값을 0으로 설정
  count가 바뀌면 서버가 자동으로 다시 그려줌
   */

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Counter 연습 페이지</h1>
      <p>현재 값: {count}</p>
      <div className="flex gap-2">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="px-3 py-1 border rounded"
        >
          -1
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="px-3 py-1 border rounded"
        >
          +1
        </button>
      </div>
      <Link href="/" className="underline">
        홈으로 가기
      </Link>
    </main>
  );
}

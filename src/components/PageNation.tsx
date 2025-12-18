"use client";

import { useParamsSearch, useSearchUpdate } from "@/lib/router";
import { useState } from "react";

type PageNationProps = {
  resultArray: Array<string>;
  //resultArray: db에서 받아온 결과들의 array
};

export default function PageNation({ resultArray }: PageNationProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [maxPage, setMaxPage] = useState(5);
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(startIdx + maxPage - 1);
  const updateSearch = useSearchUpdate();
  const searchParams = useParamsSearch();

  const UpdatePage = (page: number) => {
    const params = searchParams();
    const question = params.get("q");
    console.log("question : " + question + ", page : " + page);
    if (question) updateSearch(question, page.toString());
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    result: string,
    page: number
  ) => {
    e.preventDefault();

    const nextCurrentPage = currentPage !== page ? page : currentPage;
    setCurrentPage(nextCurrentPage); //바로 변경사항이 적용되지 않음
    UpdatePage(nextCurrentPage); //그래서 변수에 저장해 놓은 값을 currentPage 대신 넘긴다.
  };

  const handlePrevious = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (startIdx <= 0) return;

    const nextCurrentPage = currentPage > endIdx ? endIdx : currentPage;
    setCurrentPage(nextCurrentPage);
    setStartIdx(startIdx - 1);
    setEndIdx(endIdx - 1);
    UpdatePage(nextCurrentPage);
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (endIdx >= resultArray.length - 1) return;

    const nextCurrentPage =
      currentPage < startIdx + 2 ? startIdx + 2 : currentPage;
    setCurrentPage(nextCurrentPage);
    setStartIdx(startIdx + 1);
    setEndIdx(endIdx + 1);
    UpdatePage(nextCurrentPage);
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <button key="previous" type="button" onClick={(e) => handlePrevious(e)}>
        이전
      </button>
      {resultArray.slice(startIdx, endIdx + 1).map((result, index) => (
        <button
          key={startIdx + index + 1}
          type="button"
          onClick={(e) => handleClick(e, result, startIdx + index + 1)}
          className={`border px-3 py-1 rounded ${
            startIdx + index + 1 === currentPage ? "font-bold underline" : ""
          }`}
        >
          {startIdx + index + 1}
        </button>
      ))}

      <button key="next" type="button" onClick={(e) => handleNext(e)}>
        다음
      </button>
    </div>
  );
}

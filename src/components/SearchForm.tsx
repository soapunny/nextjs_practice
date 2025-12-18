"use client";

import { useSearchUpdate } from "@/lib/router";
import { useState, type FormEvent } from "react";

type SearchFormProps = {
  initKeyword: string;
};

export default function SearchForm({ initKeyword }: SearchFormProps) {
  const [keyword, setKeyword] = useState(initKeyword);
  const updateSearch = useSearchUpdate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    updateSearch(keyword);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-row gap-2 items-center mt-4"
      >
        <input
          type="text"
          className="border rounded px-2 py-1"
          placeholder="검색어를 입력하세요"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="border rounded px-3 py-1">
          검색
        </button>
      </form>
    </div>
  );
}

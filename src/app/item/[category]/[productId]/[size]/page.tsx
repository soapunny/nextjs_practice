// src/app/item/[category]/[productId]/[size]

import Link from "next/link";

type ItemPostPageProps = {
  params: Promise<{
    category: string;
    productId: string;
    size: string;
  }>;
  searchParams: Promise<{
    stock?: string;
  }>;
};

export default async function ItemPostPage({
  params,
  searchParams,
}: ItemPostPageProps) {
  const { category, productId, size } = await params;
  const { stock = "false" } = await searchParams;
  const stockOrNot = stock.toLowerCase() === "true" ? "있습니다." : "없습니다";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">
        {category.toUpperCase()} {">"} {productId}, size:{size.toUpperCase()}를
        선택하셨습니다.
      </h1>
      <p>해당 상품은 현재 재고가 {stockOrNot}</p>
      <Link href="/" className="underline">
        홈으로 가기
      </Link>
    </main>
  );
}

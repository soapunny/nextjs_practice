//src/app/blog/[id]/page.tsx

type BlogPostPageProps = {
  params: Promise<{
    id: string;
  }>;
};
/*
params: Promise<{}> -> params를 Promise로 받는다.
*/

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">{id}의 블로그에 오신걸 환영합니다</h1>
      <a href="/" className="underline">
        홈으로 가기
      </a>
    </main>
  );
}

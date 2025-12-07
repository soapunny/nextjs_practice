// src/app/api/hello/route.ts
// /api/.../route.ts backend 코드가 들어가는 곳

export async function GET() {
  /* 
  누가 /api/hello로 GET 요청을 보내면 해당 json으로 데이터를 보내줌
  export async function GET(): http.get()에 대응하는 함수
  export async function POST(): http.post()에 대응하는 함수
  */
  return Response.json({
    message: "Hello from Next.js API Route!",
    time: new Date().toISOString(),
  });
  /*
  Response.json({}): JSON 응답을 만드는 도우미 함수
  front에서 fetch로 읽어서 데이터를 화면에 뿌림
  */
}

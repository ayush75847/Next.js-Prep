import { headers, cookies } from "next/headers";

export async function GET(request) {
  // const reqHeaders= new Headers(request.headers);

  const reqHeaders = await headers();

  //   const cookies = request.cookies;

  const cookiesStore = await cookies();
  cookiesStore.set("theme", "dark");
  console.log(cookiesStore.get("theme"));

  console.log(reqHeaders.get("Authorization"));
  return new Response("<h1>Api response data</h1>", {
    headers: { "Content-Type": "text/html", "Set-Cookie": "" },
  });
}

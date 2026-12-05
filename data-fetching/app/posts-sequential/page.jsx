import { Suspense } from "react";
import Posts from "./posts";

async function PostPage() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Posts</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Posts />
      </Suspense>
    </>
  );
}

export default PostPage;

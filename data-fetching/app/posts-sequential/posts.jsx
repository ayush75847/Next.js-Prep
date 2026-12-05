import React, { Suspense } from "react";
import Author from "./author";

async function Posts() {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const res = await data.json();

  if (res.length === 0) return <h1>No posts to display</h1>;

  const posts = res.filter((post) => parseInt(post.id) % 10 === 0);

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            padding: "16px",
            margin: "12px 0",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ margin: "0 0 10px" }}>Title: {post.title}</h3>

          <p style={{ margin: "5px 0" }}>
            <strong>Content:</strong> {post.body}
          </p>
          <Suspense fallback={<p>Loading author</p>}>
            <Author userId={post.userId} />
          </Suspense>
        </div>
      ))}
    </div>
  );
}

export default Posts;

import React from "react";

async function Author({ userId }) {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const user = await res.json();
  return <h3 style={{ margin: "0 0 10px" }}>Author: {user.name}</h3>;
}

export default Author;

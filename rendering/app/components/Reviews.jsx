import React from "react";

async function Reviews() {
  await new Promise((res) => setTimeout(res, 2000));
  return <div>Reviews</div>;
}

export default Reviews;

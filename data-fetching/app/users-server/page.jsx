import React from "react";
import { Suspense } from "react";
import FetchUsers from "./FetchUsers";

async function ServerUsers() {
  return (
    <>
      <h1 className="text-center mt-2">Server Data Fetching</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <FetchUsers />
      </Suspense>
    </>
  );
}

export default ServerUsers;

"use client"

import React from "react";
import { clientFunction } from "../utils/client-utils";
// import { serverFunction } from "../utils/server-utils";

function ClientRoute() {
  const result = clientFunction();
  // const res= serverFunction();
  return (
    <>
      <h1>Client Route</h1>
      <p>{result}</p>
    </>
  );
}

export default ClientRoute;

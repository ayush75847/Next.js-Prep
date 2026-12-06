import React from "react";
import Products from "./Products";
import { Suspense } from "react";

async function ProductsDBPage() {
  return (
    <>
      <div
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          fontFamily: "Arial",
        }}
      >
        <h1 style={{ textAlign: "center" }}>Products</h1>

        <Suspense fallback={<p>Loading...</p>}>
          <Products />
        </Suspense>
      </div>
    </>
  );
}

export default ProductsDBPage;

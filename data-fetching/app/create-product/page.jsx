import React from "react";
import { Suspense } from "react";
import CreateProduct from "./CreateProduct";

function CreateProductPage() {
  return (
    <>
      <h2 style={{ textAlign: "center" }}>Add Product</h2>
      <Suspense fallback={<p>Loading...</p>}>
        <CreateProduct />
      </Suspense>
    </>
  );
}

export default CreateProductPage;

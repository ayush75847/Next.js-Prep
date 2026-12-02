import React from "react";

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

async function ProductDetail({ params }) {
  const { id } = await params;
  return (
    <div>
      Detail of Product {id} rendered at {new Date().toLocaleTimeString()}
    </div>
  );
}

export default ProductDetail;

import React from 'react'
import { getProducts } from "../prisma-db";

async function Products() {
  const products = await getProducts();
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
     

      <div style={{ display: "grid", gap: "16px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ margin: "0 0 10px" }}>{product.title}</h2>

            <p>
              <strong>Price:</strong> ₹{product.price}
            </p>

            <p>{product.description || "No description available"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products
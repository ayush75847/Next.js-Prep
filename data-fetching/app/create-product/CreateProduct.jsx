import React from "react";
import { addProduct } from "../prisma-db";
import { redirect } from "next/navigation";

function CreateProduct() {
  async function createProduct(formData) {
    "use server";
    const title = formData.get("title");
    const price = Number(formData.get("price"));
    const description = formData.get("description");

    await addProduct(title, price, description);
    redirect("/products-db");
  }
  return (
    <form
      action={createProduct}
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      <input
        type="text"
        name="title"
        placeholder="Product title"
        required
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      />

      <input
        type="number"
        name="price"
        placeholder="Product price"
        required
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      />

      <textarea
        name="description"
        placeholder="Product description"
        rows={4}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          resize: "vertical",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "10px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Add Product
      </button>
    </form>
  );
}

export default CreateProduct;

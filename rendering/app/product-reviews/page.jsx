import React, { Suspense } from "react";
import Products from "../components/Products";
import Reviews from "../components/Reviews";

function ProductReviewsPage() {
  return (
    <div>
      <h1> Products Reviews Page</h1>
      <Suspense fallback={<p>Loading Products...</p>}>
        <Products />
      </Suspense>

      <Suspense fallback={<p>Loading Reviews...</p>}>
        <Reviews />
      </Suspense>
    </div>
  );
}

export default ProductReviewsPage;

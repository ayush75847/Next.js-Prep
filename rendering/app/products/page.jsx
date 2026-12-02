import React from 'react'
import Link from 'next/link'

function ProductsPage() {
  return (
    <div>
        <h1>ProductsPage</h1>
        <Link href={"/products/1"}>Product 1</Link>
        <Link href={"/products/2"}>Product 2</Link>
        <Link href={"/products/3"}>Product 3</Link>
        </div>
  )
}

export default ProductsPage
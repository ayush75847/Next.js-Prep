import React from 'react'

async function Products() {
    await new Promise((res)=> setTimeout(res,4000));
  return (
    <div>Products</div>
  )
}

export default Products
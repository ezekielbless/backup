import React from "react";

const ProductList = ({ products }) => {
  if (!products || products.length === 0) return <div>No products found.</div>;
  return (
    <div style={{ margin: "2rem 0" }}>
      <h2>Products from Backend</h2>
      <ul>
        {products.map((product) => (
          <li key={product._id} style={{ marginBottom: "1rem" }}>
            <strong>{product.title}</strong> - ${product.price}
            <br />
            <span>{product.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;

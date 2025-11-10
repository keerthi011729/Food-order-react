import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Product Details - {id}</h1>
      <p>More info about the product here.</p>
    </div>
  );
};

export default ProductDetails;

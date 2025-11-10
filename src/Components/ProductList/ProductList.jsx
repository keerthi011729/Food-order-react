import React, { useContext } from 'react';
import { ShopContext } from '../ShopContext/ShopContext'; 
import './ProductList.css';

const ProductList = () => {
  const { products} = useContext(ShopContext);
  return (
    <div>
      <div className="product-list">
        <h2>OUR AWESOME DISH</h2>
        <div className="product_display">
          {
            products.map((product)=>{
              return(
                <div className="product_card" key={product.id}>
                  <img src={-products.image} alt="" />
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <p>${product.price}</p>
                  </div>
                  <button className="cta">Add to Cart</button>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
};

export default ProductList;

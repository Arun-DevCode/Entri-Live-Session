import React, { useEffect, useState } from "react";
import { getAllProducts } from "../api/products";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  // After Render : Get products
  //   useEffect(() => {
  //     getProducts();
  //   }, []);

  async function getProducts() {
    try {
      const productData = await getAllProducts();
      //   setProducts(products);
      console.log(productData);
    } catch (error) {
      console.log(error);
    }
  }

  getProducts();

  return <div></div>;
}

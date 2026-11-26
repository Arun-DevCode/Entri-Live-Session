import React, { useState, useEffect } from "react";

const product = [{ name: "iphone 17", price: 12 }];

export default function Product() {
  const [user, setUser] = useState([]);
  const [count, setCount] = useState(0);

  // Declare
  useEffect(() => {
    console.log("Side Effect Ran..");

    async function getProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const users = await res.json();
        //   setUser(users);
        console.table(users);
      } catch (error) {
        console.error(error);
      }
    }

    // function call
    getProducts();
  }, [count]);

  //   getProducts();
  console.log("Component Rendered!");
  return (
    <div>
      <h1>Welcome to Use Effect {count}</h1>

      {/* {product.map((data) => (
        <div key={data.name}>
          <p>{data.name}</p>
          <p>{data.price}</p>
        </div>
      ))} */}

      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

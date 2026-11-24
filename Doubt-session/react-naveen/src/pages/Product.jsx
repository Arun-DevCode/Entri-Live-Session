import React, { useState } from "react";

export default function Product() {
  // Js body - logic
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Welcome to Products</h1>
      <span>{count}</span>
      <button onClick={(e) => setCount(e.target.value)}>increment</button>
    </div>
  );
}

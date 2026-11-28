import React, { use } from "react";
import useFetch from "../../../hooks/useFetch";

export default function ProductGrid() {
  const { isError, isLoading, data } = useFetch(
    "https://fakestoreapi.com/products",
  );
    console.log("loading:", isLoading);
  // Loading
  if (isLoading) {
    return <h1>loading..</h1>;
  }

  // Error
  if (isError) {
    return <h1>Something went to wrong!</h1>;
  }
  return (
    <div>
      <h1>Welcome to Product Grid</h1>
    </div>
  );
}

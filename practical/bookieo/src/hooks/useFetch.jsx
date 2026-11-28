import React, { useEffect, useState } from "react";

export default function useFetch(url) {
  const [isError, setError] = useState(false);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // API : Fetch products
  useEffect(() => {
    async function getProducts() {
      setIsLoading(!isLoading);
      try {
        const res = await fetch(url);
        const product = await res.json();
        // Error
        if (!res.ok) {
          setIsLoading(!isLoading);
          setError(!err);
        }
        setIsLoading(false); // false
        setData(product);
      } catch (error) {
        console.error("Failed to fetch products!");
      }
    }

    // call
    getProducts();
  }, []);
  return { isLoading, data, isError };
}

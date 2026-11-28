import React, { useEffect, useState } from "react";

const API_URL = "https://fakestoreapi.com/products";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        // Ignore the abort that happens when the component unmounts
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <p className="px-4 py-12 text-center text-gray-500">
        Loading products...
      </p>
    );
  }

  if (error) {
    return <p className="px-4 py-12 text-center text-red-600">{error}</p>;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 text-gray-800">
      <h1 className="mb-6 text-3xl font-bold">Products</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex h-56 items-center justify-center bg-white p-4">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2 border-t border-gray-100 p-4">
              <span className="text-xs capitalize text-gray-500">
                {product.category}
              </span>

              <h2
                title={product.title}
                className="line-clamp-2 text-[0.95rem] font-semibold leading-snug"
              >
                {product.title}
              </h2>

              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-lg font-bold text-gray-900">
                  ${product.price}
                </span>
                <span className="text-sm text-amber-700">
                  ★ {product.rating?.rate} ({product.rating?.count})
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { Suspense } from "react";
import ProductGrid from "./components/ProductGrid";
import { ErrorBoundary } from "react-error-boundary";

export default function ProductPage() {
  return (
    <div>
      <h1>Welcome to Product Page</h1>

      {/* Product Rendering */}
      <ErrorBoundary fallback={<h1>Something Went to wrong!</h1>}>
        <Suspense fallback={<h1>Loading..</h1>}>
          <ProductGrid />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

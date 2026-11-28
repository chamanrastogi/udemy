
"use client";

import { useEffect, useState } from "react";

import { getProducts } from "../services/productService";
import Card from "../components/layouts/ui/Card";
import type { Product } from "../types/product";

export default function Page() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getProducts();

        setData(result.products);

      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="bg-light min-vh-100 py-5">
      <div className="container">

        {/* Page Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <span className="badge bg-primary mb-2">API Integration</span>
            <h1 className="fw-bold mb-1">Our Products</h1>
            <p className="text-muted mb-0">
              Explore our latest products and collections.
            </p>
          </div>

          <span className="badge bg-dark fs-6 mt-3 mt-md-0">
            {data.length} Products
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading products...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && data.length === 0 && (
          <div className="alert alert-info">
            No products found.
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && data.length > 0 && (
          <div className="row g-4">
            {data.map((product) => (
              <div
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                key={product.id}
              >
                <Card product={product} />
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}

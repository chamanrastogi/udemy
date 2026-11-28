
"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";

import type { Product } from "../../types/product";
import { getProduct } from "../../services/productService";

// Product details component
function ProductDetails() {
  const params = useParams<{ id: string }>();


  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setData(null);

        const result = await getProduct(params.id);

        setData(result);

      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading product...</p>
      </div>
    );
  }

  // Error
  if (error || !data) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          {error || "Product not found"}
        </div>

        <Link href="/api" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  // Product Details
  return (
    <div className="container py-5">

      <Link href="/api" className="btn btn-outline-secondary mb-4">
        ← Back to Products
      </Link>

      
      <div className="row g-4 align-items-center">

        <div className="col-md-5">
          <div className="card border-0 shadow-sm p-3"   style={{ height: "350px" }}>
             <Image
      src={data.thumbnail}
      alt={data.title}
      fill
      sizes="(max-width: 768px) 100vw, 40vw"
      style={{ objectFit: "contain" }}
      priority
    />
            
          </div>
        </div>

        <div className="col-md-7">

          <span className="badge bg-primary mb-3 text-capitalize">
            {data.category}
          </span>

          <h1 className="fw-bold">{data.title}</h1>

          <p className="text-muted">{data.description}</p>

          <h3 className="text-primary fw-bold">
            ${data.price.toFixed(2)}
          </h3>

          <div className="d-flex gap-4 my-3">
            <span>⭐ {data.rating}</span>
            <span>Stock: {data.stock}</span>
            <span>Product ID: {data.id}</span>
          </div>

          <button className="btn btn-primary px-4">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

// Main Page with Suspense
export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" />
          <p className="mt-2">Loading product page...</p>
        </div>
      }
    >
      <ProductDetails />
    </Suspense>
  );
}

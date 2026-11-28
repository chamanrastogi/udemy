import Link from "next/link";
import Image from "next/image";
interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  rating: number;
}

interface CardProps {
  product: Product;
}

export default function Card({ product }: CardProps) {
  return (
    <div className="card h-100 border-0 shadow-sm product-card">
      {/* Product Image */}
      <div
  className="position-relative bg-white p-3 text-center"
  style={{ height: "220px" }}
>
  <Image
    src={product.thumbnail}
    alt={product.title}
    fill
    sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 25vw"
     loading="eager"
    style={{ objectFit: "contain" }}
  />
</div>

      {/* Product Details */}
      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-light text-primary text-capitalize">
            {product.category}
          </span>
        </div>

        <h5 className="card-title fw-semibold">{product.title}</h5>

        <p className="card-text text-muted small flex-grow-1">
          {product.description}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5 className="text-primary fw-bold mb-0">
            ${product.price.toFixed(2)}
          </h5>

          <span className="text-warning">★ {product.rating}</span>
        </div>
      </div>

      {/* Card Footer */}
      <div className="card-footer bg-white border-0 p-3 pt-0">
        <Link href={`/api/${product.id}`} className="btn btn-primary w-100">
          View Details
        </Link>
      </div>
    </div>
  );
}

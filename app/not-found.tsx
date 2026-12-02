"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default async function NotFound() {
  const pathName = usePathname();
  return (
    <div className="container py-5">
      <div className="not-found-content">
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>Sorry, the page you are looking for not found. {pathName}</p>

        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

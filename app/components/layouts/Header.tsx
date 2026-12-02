"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" href="/">
         MY Website
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/" ? "active" : ""}`}
                href="/"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/about" ? "active" : ""}`}
                href={{
                  pathname: "/about",
                  query: { name: "computer" ,price :15},
                }}
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/posts" ? "active" : ""}`}
                href="/posts"
              >
                Posts
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/admin" ? "active" : ""}`}
                href="/admin"
              >
                Admin
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/api" ? "active" : ""}`}
                href="/api"
              >
                Api
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/contact" ? "active" : ""}`}
                href="/contact"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;



import Link from "next/link";

export default function NotFound() {
    return (
        <div className="container">
            <div className="not-found-content">
                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                    Sorry, the page you are looking for not found.
                </p>

                <Link href="/" className="btn btn-primary">
                    Back to Home
                </Link>
            </div>
        </div>
    );

  }

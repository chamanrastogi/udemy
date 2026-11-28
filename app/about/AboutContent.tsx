"use client";

import { useSearchParams, useRouter } from "next/navigation";

export default function AboutContent() {
  const router = useRouter();
  const doSomething = () => {
    router.refresh("/about");
  };
  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const price = searchParams.get("price");
  return (
    <div className="container mt-5">
      <h1 className="heading">About Us</h1>
      <h2>{name}</h2>
      <h2>{price}</h2>

      <button onClick={doSomething} className="btn btn-danger">
        {" "}
        Click{" "}
      </button>
    </div>
  );
}

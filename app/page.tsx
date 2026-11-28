"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import logo from "../public/assets/images/about-pg-img.jpg";

const Main = () => {
  const router = useRouter();
  const doSomething = () => {
    router.replace("/about");
  };
  return (
    <div className="container py-5">
      <div className="row">
        <Image
          src={logo}
          alt="Logo"
          style={{
            width: "200px",
            height: "200px",
          }}
        />
        <div className="row">
          <div className="col-4">
            <button onClick={doSomething} className="btn btn-danger">
              {" "}
              Click{" "}
            </button>
          </div>
        
        </div>
      </div>
    </div>
  );
};

export default Main;

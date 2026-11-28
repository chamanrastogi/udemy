import type { Metadata } from "next";
import styles from "./contactstyle.module.css";
export const metadata: Metadata = {
  title: "Contact Us",
  description: "Learn more contact our company.",
};

export default function Contact() {
  return (
    <div className="container mt-5">
       <h1 className="heading">Contact Us</h1>
    </div>
  );
}
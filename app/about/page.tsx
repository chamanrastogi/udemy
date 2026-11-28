import type { Metadata } from "next";
import { Suspense } from "react";
import "./about.css";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our company.",
};

export default function About() {
  return (
    <Suspense fallback={<div className="container mt-5">Loading...</div>}>
      <AboutContent />
    </Suspense>
  );
}
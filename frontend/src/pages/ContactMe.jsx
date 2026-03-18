import { lazy, Suspense } from "react";
import * as Icons from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CustomOrderForm from "../components/CustomOrderForm";

const Header = lazy(() => import("../components/Header"));
const Footer = lazy(() => import("../components/Footer"));

export default function ContactMe() {
  const navLinks = [
    { route: "/", label: "Home" },
    { route: "/portfolio", label: "Portfolio" },
    { route: "/shop", label: "Shop" },
    { route: "/about", label: "About Me" }
  ];

  const footerLinks = [
    { route: "/", label: "Home" },
    { route: "/portfolio", label: "Portfolio" },
    { route: "/shop", label: "Shop" },
    { route: "/about", label: "About" }
  ];

  const handleSubmit = (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] font-['Nunito']">
      <Suspense fallback={<div className="h-20" />}>
        <Header navLinks={navLinks} brandName="pixel-pulse-engine" />
      </Suspense>

      <main className="container mx-auto px-4 md:px-6 pt-32 pb-16">
        <div className="text-center mb-12">
          <SectionTitle text="Contact Me" />
          <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            Request a custom design — I'll reply within 24 hours!
          </p>
        </div>

        <CustomOrderForm onSubmit={handleSubmit} />
      </main>

      <Suspense fallback={<div className="h-64 bg-[#FFFDF5]" />}>
        <Footer footerLinks={footerLinks} />
      </Suspense>
    </div>
  );
}